// Operaciones editoriales autorizadas; no contiene credenciales GitHub.
import {auth,db,obtenerRol} from './firebase-mc325.js?v=20261202-auth2';
import {collection,doc,addDoc,serverTimestamp,query,orderBy,limit,getDocsFromServer,writeBatch} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import {cargarGestion} from './publicaciones-firebase.js?v=20261206-6d2';
import {validarMarkdownEditorial,empaquetar,reconstruir,validarCabecera} from './cola-editorial-extensa.js?v=b2-1';
const origin='https://resistencia-de-materiales-uni.github.io';
const sections=['articulos','ejercicios','examenes'];
const okMode=()=>document.documentElement.dataset.mc325Role==='admin'&&document.documentElement.dataset.mc325Docente==='true';
const hash=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),v=>v.toString(16).padStart(2,'0')).join('');
async function bytes(path){const url=new URL(path,location.href);if(url.origin!==location.origin)throw new Error('Ruta externa no admitida.');const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error('No se pudo consultar '+path+' (HTTP '+r.status+').');return r.arrayBuffer();}
const text=b=>new TextDecoder('utf-8',{fatal:true}).decode(b);
function referenciasTikz(md){return [...String(md).matchAll(/<script\s+type=["']text\/tikz["'][^>]* data-mc325-fuente="([0-9a-f]{64})" data-mc325-svg="([0-9a-f]{64})"><\/script\s*>/gi)];}
async function fuenteTikz(id){const raw=await bytes('assets/tikz-fuentes/'+id+'.tikz');if(await hash(raw)!==id)throw new Error('La huella de la fuente TikZ no coincide.');return raw;}
function panelFuentes(md,card,cancel,status){
  const refs=referenciasTikz(md);if(!refs.length)return;
  const details=node('details');details.append(node('summary',refs.length+' figuras históricas externas (descargar código TikZ)'));
  details.append(node('p','No modifiques las referencias data-mc325-fuente del Markdown. Las figuras mantienen su SVG.'));
  refs.forEach((r,i)=>{const b=button('Descargar fuente externa '+(i+1),true);details.append(b);b.onclick=async()=>{b.disabled=true;try{const raw=await fuenteTikz(r[1]);const u=URL.createObjectURL(new Blob([raw],{type:'text/plain'}));const a=node('a');a.href=u;a.download=r[1]+'.tikz';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);}catch(e){status.textContent=e.message;}finally{b.disabled=false;}};});
  card.insertBefore(details,cancel);
}
async function catalog(section){if(!sections.includes(section))throw new Error('Sección inválida.');const b=await bytes('data/'+section+'.json');return {rows:JSON.parse(text(b)),version:await hash(b)};}
export async function estado(){return JSON.parse(text(await bytes('data/gestion-github.json')));}
export async function retiros(){return JSON.parse(text(await bytes('data/retiros-github.json')));}
const groupRows=(section,group,rows)=>(rows||[]).filter(x=>x[section==='examenes'?'tipo':'unidad']===group);
const groupDocs=(section,group,rows)=>section==='articulos'?(rows||[]).filter(x=>x.ubicacion===group):[];
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function checkGroupRows(section,group,rows,base){if(!base||!Array.isArray(base.rows)||!equal(groupRows(section,group,rows),groupRows(section,group,base.rows)))throw new Error('Cambió la unidad o grupo seleccionado. Conserva el borrador y recarga.');}
// ZIP de recuperación: no contiene un catálogo completo para sobrescribir main.
let zipPromise;
async function zipLibrary(){if(window.JSZip)return window.JSZip;if(!zipPromise)zipPromise=new Promise((resolve,reject)=>{const s=node('script');s.src=new URL('../lib/jszip.min.js',import.meta.url).href;s.onload=()=>window.JSZip?resolve(window.JSZip):reject(new Error('Biblioteca ZIP no disponible.'));s.onerror=()=>reject(new Error('No se pudo cargar la biblioteca ZIP.'));document.head.append(s);}).catch(e=>{zipPromise=null;throw e;});return zipPromise;}
export async function descargarRespaldo(op){
  if(document.documentElement.dataset.mc325Role!=='admin')throw new Error('Se requiere una cuenta administrativa.');
  const Zip=await zipLibrary(),zip=new Zip();
  zip.file('operacion-editorial.json',JSON.stringify(op,null,2)+'\n');
  const changes=Array.isArray(op.changes)?op.changes:[op];
  changes.forEach((c,i)=>{if(c.action==='edit'&&typeof c.markdown==='string')zip.file('markdown/'+String(i+1).padStart(2,'0')+'-'+String(c.id||'borrador').replace(/[^A-Za-z0-9_-]/g,'_').slice(0,100)+'.md',c.markdown);});
  const fuentes=new Set(changes.flatMap(c=>referenciasTikz(c.markdown||'').map(r=>r[1])));
  for(const id of fuentes)zip.file('assets/tikz-fuentes/'+id+'.tikz',await fuenteTikz(id));
  zip.file('LEEME.txt','MC325 - Respaldo de cambios editoriales\n\nEste ZIP no publica ni modifica el repositorio. Contiene los cambios y, cuando corresponda, el Markdown editado. Conserva las versiones originales en el JSON. Si existe un conflicto, vuelve a abrir el material vigente, compara y recupera manualmente tus cambios antes de enviar. No extraigas este ZIP sobre el repositorio. Incluye las fuentes TikZ externas referenciadas; no incluye las demás imágenes ni archivos existentes no editados.\n');
  const blob=await zip.generateAsync({type:'blob',compression:'DEFLATE'}),url=URL.createObjectURL(blob),a=node('a');a.href=url;a.download='MC325-respaldo-editorial-'+new Date().toISOString().replace(/[:.]/g,'-')+'.zip';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
async function admin(){await auth.authStateReady();const u=auth.currentUser;if(!u||await obtenerRol(u)!=='admin'||auth.currentUser?.uid!==u.uid)throw new Error('Se requiere una cuenta administrativa.');return u;}
async function encolar(op){
  if(!okMode()||location.origin!==origin)throw new Error('Realiza la operación en Modo Docente desde la página oficial publicada.');
  const u=await admin();const {cabecera,fragmentos}=await empaquetar(op);
  if(!okMode()||auth.currentUser?.uid!==u.uid)throw new Error('Modo Docente desactivado.');
  const datos={...cabecera,publico:true,creado:serverTimestamp()};let ref;
  if(!fragmentos.length)ref=await addDoc(collection(db,'gestion_github'),datos);
  else{
    ref=doc(collection(db,'gestion_github'));const batch=writeBatch(db);
    batch.set(ref,datos);for(const p of fragmentos)batch.set(doc(ref,'fragmentos',String(p.indice)),p);
    // Una sola confirmación: la cola nunca recibe una operación a medio subir.
    await batch.commit();
  }
  let msg='Operación guardada en cola. Consulta Revisar aportes.';
  try{if(window.MC325SolicitarPublicacionGitHub)msg=await window.MC325SolicitarPublicacionGitHub();}catch(_){}
  return {id:ref.id,msg};
}
async function leerOperacion(d){
  const meta=d.data();if(!Object.hasOwn(meta,'fragmentos'))return JSON.parse(meta.payload);
  validarCabecera(meta);const snap=await getDocsFromServer(collection(d.ref,'fragmentos'));
  const partes=snap.docs.map(x=>{const p=x.data();if(x.id!==String(p.indice))throw new Error('Identificador de fragmento inválido.');return p;}).sort((a,b)=>a.indice-b.indice);
  return reconstruir(meta,partes);
}
function node(tag,value){const n=document.createElement(tag);if(value!==undefined)n.textContent=value;return n;}
function button(label,secondary=false){const b=node('button',label);b.type='button';b.className='mc325-context-action'+(secondary?' secondary':'');return b;}
function field(label,input){const l=node('label',label);l.append(input);return l;}
export async function gestionar(section,item,borrar=false,staging=null){
  if(!okMode())return;if(location.origin!==origin){alert('La gestión automática se realiza desde la página oficial, no Live Server.');return;}
  document.getElementById('mc325-publicacion-modal')?.remove();const modal=node('div');modal.id='mc325-publicacion-modal';modal.className='mc325-contrib-modal';const card=node('div');card.className='mc325-contrib-card';card.style.maxWidth='850px';card.setAttribute('role','dialog');card.setAttribute('aria-modal','true');const h=node('h2',borrar?'Eliminar material':'Editar material'),status=node('p','Consultando la versión publicada…'),cancel=button('Cerrar',true);status.setAttribute('role','status');card.append(h,status,cancel);modal.append(card);document.body.append(modal);cancel.onclick=()=>modal.remove();
  try{const c=await catalog(section);
    // Las retiradas de aportes antiguos se registran en GitHub, junto al orden y las ediciones.
    // No se borra Firebase en el cliente: la marca de retirada impide su aparición en el catálogo.
    if(staging?.legacy&&borrar&&section==='articulos'){
      checkGroupRows(section,item.unidad,c.rows,staging.base);
      if(c.rows.some(x=>String(x.id)===String(item.id)))throw new Error('El artículo ya migró a GitHub. Recarga antes de retirarlo.');
      const d=await cargarGestion(item.publicacionId);
      if(!modal.isConnected||!okMode())return;
      if(d.githubQueue===true||d.section!==section||d.unit!==item.unidad||d.title!==item.titulo||!Number.isFinite(d.version))throw new Error('El aporte cambió. Recarga antes de retirarlo.');
      status.textContent='La retirada de este aporte antiguo se guardará junto con los demás cambios de la unidad. No se modificará Firebase ni el sitio público hasta confirmar el despliegue.';
      const save=button('Añadir retirada al lote');card.insertBefore(save,cancel);
      save.onclick=()=>{if(!okMode())return;try{if(!confirm('¿Retirar «'+d.title+'» del catálogo público?'))return;staging.add({section,id:String(item.id),catalog:c.version,source:'firebase:'+Math.floor(d.version),action:'delete'});modal.remove();}catch(err){status.textContent=err.message;}};return;
    }
    const e=c.rows.find(x=>String(x.id)===String(item.id));if(!e)throw new Error('No existe en GitHub. No se modifican borradores ni copias exclusivas de Firebase mediante este editor.');if((staging?.previous?.title||e.titulo)!==item.titulo||e.ruta!==item.ruta)throw new Error('El catálogo cambió o hay un borrador local. Recarga antes de editar.');let source='',md='';if(typeof e.ruta==='string'&&e.ruta.endsWith('.md')){if(!/^(?:articulos\/unidad\d+|(?:ejercicios|examenes)\/articulos)\/[^/\\]+\.md$/.test(e.ruta))throw new Error('Ruta no admitida.');const b=await bytes(e.ruta);source=await hash(b);md=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(b);}if(!modal.isConnected||!okMode())return;
    const base={section,id:String(e.id),catalog:c.version,source,scope:{item:e}};
    if(staging) {checkGroupRows(section,item.unidad,c.rows,staging.base);if(staging.previous&&staging.previous.source!==source)throw new Error('El archivo cambió. Conserva el borrador y recarga.');}
    if(!borrar&&!source)throw new Error('El editor automático de esta fase admite artículos y soluciones Markdown; los documentos binarios conservan su editor anterior.');
    status.textContent=(staging?'Este cambio será provisional hasta guardar y publicar el lote de la unidad. ':'')+(borrar?'Se retirará del catálogo y se impedirá su republicación. Los archivos compartidos, documentos binarios, fuentes originales e historial de Git se conservan.':'Modifica el título o el Markdown. Se conservan unidad, autor, enlaces y clasificación. Hasta 5 MiB de Markdown por archivo y 6 MiB por lote. Las figuras sin cambios se reutilizan. Se mantienen el HTML y los estilos históricos. Los cambios en figuras históricas de gran tamaño y la gestión de HTML se habilitarán por separado.');
    let title,body;if(!borrar){title=node('input');title.value=staging?.previous?.title||e.titulo;title.maxLength=250;body=node('textarea');body.rows=18;body.style.minHeight='300px';body.value=staging?.previous?.markdown??md;body.spellcheck=false;if(md.length>60000)body.wrap='off';card.insertBefore(field('Título',title),cancel);card.insertBefore(field('Markdown / LaTeX / TikZ',body),cancel);const file=node('input');file.type='file';file.accept='.md,.txt';file.onchange=async()=>{try{const f=file.files[0];if(f){const t=await f.text();validarMarkdownEditorial(t);body.value=t;}}catch(err){status.textContent=err.message;}finally{file.value='';}};card.insertBefore(field('Reemplazar desde archivo (opcional)',file),cancel);}
    if(!borrar)panelFuentes(md,card,cancel,status);
    // El textarea normaliza CRLF. Si no se cambió el texto, conserva los bytes originales.
    const valorMarkdown=()=>body.value===md.replace(/\r\n?/g,'\n')?md:(md.includes('\r\n')&&!/(^|[^\r])\n/.test(md)?body.value.replace(/\n/g,'\r\n'):body.value);
    const backup=button('Descargar ZIP de respaldo',true);card.insertBefore(backup,cancel);backup.onclick=async()=>{backup.disabled=true;try{await descargarRespaldo({...base,action:borrar?'delete':'edit',...(!borrar?{title:title.value,markdown:valorMarkdown()}:{})});status.textContent='Respaldo ZIP descargado. No se ha publicado ningún cambio mediante la descarga.';}catch(err){status.textContent='No se pudo generar el ZIP: '+err.message;}finally{backup.disabled=false;}};
    const save=button(staging?(borrar?'Añadir retirada al lote':'Guardar en el lote'):(borrar?'Retirar de GitHub':'Guardar y publicar cambios'));card.insertBefore(save,cancel);save.onclick=async()=>{if(!okMode())return;let op={...base,action:borrar?'delete':'edit'};try{if(!borrar){op.title=title.value.trim();if(op.title.length<3||/[<>&\x00-\x1f]/.test(op.title))throw new Error('Título inválido.');op.markdown=validarMarkdownEditorial(valorMarkdown());if(!equal(referenciasTikz(md).map(x=>x[0]),referenciasTikz(op.markdown).map(x=>x[0])))throw new Error("Conserva las referencias de las figuras externas.");if(!staging&&!confirm('¿Autorizas la difusión pública de esta edición en GitHub?'))return;}else if(!confirm('¿Retirar «'+e.titulo+'» del catálogo público?'))return;if(staging){staging.add(op);modal.remove();return;}save.disabled=cancel.disabled=true;status.textContent='Guardando operación autorizada…';const r=await encolar(op);status.textContent=r.msg+' ID de operación: '+r.id;save.remove();cancel.disabled=false;card.querySelectorAll('input,textarea').forEach(x=>x.disabled=true);}catch(err){status.textContent='No se pudo guardar: '+err.message;save.disabled=cancel.disabled=false;}};
  }catch(err){status.textContent=err.message;}
}
// Una sola operación para la permutación completa de un grupo.
async function prepararOrden(section,group,ids,base){
  if(!okMode()||location.origin!==origin)throw new Error('Reordena desde la página oficial en Modo Docente.');
  const c=await catalog(section);
  checkGroupRows(section,group,c.rows,base);
  const k=section==='examenes'?'tipo':'unidad',pref=section==='articulos'?'articulo:':'';
  const members=c.rows.filter(x=>x[k]===group).map(x=>pref+x.id);
  let docs='',documents=[];
  if(section==='articulos'){
    const b=await bytes('data/documentos.json'),rows=JSON.parse(text(b));
    documents=groupDocs(section,group,rows);
    if(!Array.isArray(base.documents)||!equal(documents,groupDocs(section,group,base.documents)))throw new Error('Cambiaron los documentos de este grupo. Conserva el borrador y recarga.');
    docs=await hash(b);members.push(...documents.map(x=>'documento:'+x.id));
  }
  const actuales=ids.map(String),conocidos=new Set(c.rows.map(x=>pref+x.id));
  if(!members.length||actuales.length>1000||new Set(actuales).size!==actuales.length||members.some(x=>!actuales.includes(x))||actuales.some(x=>!members.includes(x)&&(conocidos.has(x)||!new RegExp('^'+pref+'firebase-[A-Za-z0-9_-]{1,100}$').test(x))))throw new Error('El grupo contiene borradores locales o cambió en GitHub. Recarga o reconcilia antes de reordenar.');
  const reg=await estado(),order=reg.orden?.[section]?.[group]??null;
  if(!Object.prototype.hasOwnProperty.call(base,'order')||!equal(order,base.order))throw new Error('Cambió el orden de este grupo. Conserva el borrador y recarga.');
  return {section,action:'order',group,ids:actuales,catalog:c.version,docs,scope:{rows:groupRows(section,group,c.rows),documents,order}};
}
export async function guardarOrden(section,group,ids,base){return encolar(await prepararOrden(section,group,ids,base));}
export async function guardarLote(section,group,ids,base,changes){
  if(!Array.isArray(changes)||!changes.length||changes.length>12)throw new Error('Máximo 12 ediciones o retiradas por lote.');
  const pref=section==='articulos'?'articulo:':'';
  const removed=changes.filter(c=>c.action==='delete').map(c=>pref+c.id);
  const o=await prepararOrden(section,group,[...ids,...removed],base);
  for(const c of changes){if(c.section!==section)throw new Error('Cambio fuera de la sección.');if(c.scope&&!equal(c.scope.item,o.scope.rows.find(x=>String(x.id)===String(c.id))))throw new Error('Cambió un elemento de este grupo. Conserva el borrador y recarga.');}
  const operations=changes.map(({section,catalog,scope,...c})=>c);
  return encolar({...o,action:'batch',ids:[...ids],changes:operations});
}
export async function mount(host){
  if(!host||host.dataset.editorial)return;host.dataset.editorial='1';
  const title=node('h3','Operaciones editoriales en GitHub'),refresh=button('Actualizar operaciones',true),clear=button('Eliminar registros resueltos',true),out=node('div'),notice=node('p');
  host.append(title,refresh,clear,notice,out);out.setAttribute('aria-live','polite');notice.setAttribute('role','status');clear.disabled=true;
  let busy=false,confirmed=[];
  const terminal=r=>r?.estado==='aplicada'||r?.estado==='rechazada';
  async function limpiar(ids){
    if(busy||!ids.length||location.origin!==origin)return;
    if(!confirm('¿Eliminar '+ids.length+' registro(s) resuelto(s) del historial de Firebase? No se desharán las modificaciones publicadas.'))return;
    busy=true;refresh.disabled=clear.disabled=true;out.querySelectorAll('button').forEach(b=>b.disabled=true);
    try{
      await admin();const reg=await estado();
      if(ids.some(d=>!terminal(reg.operaciones[d.id])))throw new Error('Hay operaciones sin confirmación. Actualiza la lista antes de limpiar.');
      // Eliminar cada operación y todos sus fragmentos en una escritura atómica.
      for(const d of ids){const batch=writeBatch(db);const meta=d.data();if(Object.hasOwn(meta,'fragmentos')){const n=validarCabecera(meta);for(let i=0;i<n;i++)batch.delete(doc(d.ref,'fragmentos',String(i)));}batch.delete(d.ref);await batch.commit();}
      notice.textContent='Registros eliminados. Los cambios publicados y el registro permanente de retiradas se conservan.';
    }catch(e){notice.textContent='No se pudieron eliminar los registros: '+e.message;}
    finally{busy=false;await update();}
  }
  async function update(){
    if(busy)return;busy=true;refresh.disabled=clear.disabled=true;confirmed=[];out.textContent='Consultando operaciones…';
    try{
      await admin();const [snap,reg]=await Promise.all([getDocsFromServer(query(collection(db,'gestion_github'),orderBy('creado','desc'),limit(100))),estado()]);
      out.replaceChildren();if(snap.empty)out.textContent='No hay operaciones editoriales registradas.';
      for(const d of snap.docs){
        const data=JSON.parse(d.data().payload),r=reg.operaciones[d.id],row=node('div');row.className='mc325-review-item';
        row.append(node('strong',({edit:'Edición',delete:'Retirada',order:'Ordenamiento',batch:'Lote editorial'}[data.action]||'Operación')+' · '+data.section),node('p',data.action==='batch'?`${data.group} · ${data.changes.filter(c=>c.action==='edit').length} ediciones · ${data.changes.filter(c=>c.action==='delete').length} retiradas · orden final`:data.title||data.id||data.group||''),node('p',r?(r.estado==='aplicada'?(location.origin===origin?'Cambio confirmado en el sitio publicado.':'Cambio presente en el catálogo local.'):'Operación rechazada: '+r.motivo):'Pendiente de confirmación en el sitio. Consulta sus etapas.'));
        const backup=button('Descargar ZIP de respaldo',true);backup.onclick=async()=>{backup.disabled=true;try{await descargarRespaldo(await leerOperacion(d));}catch(e){notice.textContent='No se pudo generar el ZIP: '+e.message;}finally{backup.disabled=false;}};row.append(backup);
        if(terminal(r)&&location.origin===origin){confirmed.push(d);const del=button('Eliminar registro',true);del.onclick=()=>limpiar([d]);row.append(del);}
        else if(!r){const tracking=node('div');row.append(tracking);window.MC325Seguimiento?.aporte(tracking,{id:d.id,githubQueue:true});}
        out.append(row);
      }
    }catch(e){confirmed=[];out.textContent='Estado no verificable: '+e.message;}
    finally{busy=false;refresh.disabled=false;clear.disabled=!confirmed.length;}
  }
  refresh.onclick=update;clear.onclick=()=>limpiar([...confirmed]);await update();
}
