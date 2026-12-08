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
// Editor independiente: solo se envían el código de la figura y sus versiones.
const patronFiguras=/<script\s+type=["']text\/tikz["']([^>]*)>([\s\S]*?)<\/script\s*>/gi;
const normTikz=c=>c.replace(/\r\n?/g,'\n').replace(/^[ \t\n]+|[ \t\n]+$/g,'');
const codificador=new TextEncoder();
function limpiarTikz(c,articulo){
  c=c.replace(/^[ \t]*%.*$/gm,'').replace(/([^\\])%.*$/gm,'$1').replace(/\\boldsymbol\s*\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g,'$1');
  if(!articulo)c=c.replace(/\\dfrac\s*\{/g,'\\frac{');
  return c.replace(/\\text\s*\{/g,'\\mathrm{').replace(/\$\\val\$/g,'\\val').replace(/\$([^$]+)\$/g,(_,f)=>'$'+f.replace(/(\d)\.(\d)/g,'$1\\mbox{.}$2').replace(/\//g,'\\mbox{/}')+'$').trim();
}
function panelFiguras(md,card,cancel,status,base,item,staging,body,title){
  const refs=[...md.matchAll(patronFiguras)];if(!refs.length)return;
  const details=node('details');details.append(node('summary','Gestionar figuras TikZ ('+refs.length+')'));
  details.append(node('p','Edita una figura publicada sin reenviar el artículo. Guarda o descarta primero cualquier edición de texto u orden pendiente.'));
  const select=node('select');refs.forEach((m,i)=>{const o=node('option','Figura TikZ '+(i+1)+(/\bdata-mc325-fuente=/.test(m[1])?' · fuente externa':''));o.value=String(i);select.append(o);});
  const abrir=button('Abrir figura',true), zona=node('div');details.append(field('Bloque en orden de aparición',select),abrir,zona);card.insertBefore(details,cancel);
  let token=0;
  const libre=()=>okMode()&&(!staging||staging.canFigure?.())&&title.value===item.titulo&&body.value===md.replace(/\r\n?/g,'\n');
  select.onchange=()=>{token++;zona.replaceChildren();abrir.disabled=false;};
  abrir.onclick=async()=>{
    if(!libre()){status.textContent='Guarda o descarta los cambios de texto y del lote antes de editar una figura.';return;}
    const t=++token,idx=Number(select.value),m=refs[idx];abrir.disabled=true;zona.textContent='Cargando código de la figura…';
    try{
      const ext=/ data-mc325-fuente="([0-9a-f]{64})" data-mc325-svg="([0-9a-f]{64})"$/.exec(m[1]);
      const raw=ext?new Uint8Array(await fuenteTikz(ext[1])):codificador.encode(m[2]);
      const original=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(raw),figureSource=await hash(raw);
      if(t!==token||!zona.isConnected)return;
      const editor=node('textarea');editor.rows=12;editor.spellcheck=false;editor.wrap='off';editor.value=original;
      const file=node('input');file.type='file';file.accept='.tikz,.tex,.txt';file.onchange=async()=>{try{const f=file.files[0];if(f){if(f.size>1572864)throw new Error('Máximo 1,5 MiB por figura.');editor.value=await f.text();}}catch(e){status.textContent=e.message;}finally{file.value='';}};
      const descargar=button('Descargar código',true);descargar.onclick=()=>{const u=URL.createObjectURL(new Blob([original],{type:'text/plain'})),a=node('a');a.href=u;a.download='figura-'+(idx+1)+'.tikz';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);};
      const preview=node('img');preview.alt='Figura publicada';preview.style.maxWidth='100%';preview.style.maxHeight='220px';preview.style.width='auto';preview.style.height='auto';preview.style.background='#fff';preview.onerror=()=>preview.remove();
      const art=base.section==='articulos',v2=item.tikzEditorial===true||String(item.id).startsWith('firebase-')||(base.section!=='examenes'&&/(?:^|\s)data-precompilado\s*=\s*(["'])true\1/i.test(m[1]));
      const ver=ext?'v1':v2?'v2':art&&codificador.encode(normTikz(original)).length>65536?'v1':'v3';
      const id=ext?ext[2]:await hash(codificador.encode(ver==='v3'?normTikz(limpiarTikz(normTikz(original),art)):normTikz(original)));
      if(t!==token||!zona.isConnected)return;
      preview.src='assets/tikz-precompilado/'+ver+'/'+id+'.svg';
      const guardar=button('Publicar únicamente esta figura');
      zona.replaceChildren(preview,field('Código TikZ original',editor),field('Sustituir desde archivo (opcional)',file),botonVista(()=>({...opcionesVista(base,item,'<script type="text/tikz"'+m[1].replace(/ data-mc325-fuente="[0-9a-f]{64}" data-mc325-svg="[0-9a-f]{64}"$/,'')+'>'+editor.value+'</script>',ext?'':m[0],'Vista previa de figura '+(idx+1)),svgOriginal:ext&&editor.value===original.replace(/\r\n?/g,'\n')?ext[2]:null}),'Vista previa del código TikZ'),descargar,guardar);
      guardar.onclick=async()=>{
        if(!libre()){status.textContent='Guarda o descarta los cambios de texto y del lote antes de publicar una figura.';return;}
        try{
          let code=editor.value;if(original.includes('\r\n')&&!/(^|[^\r])\n/.test(original))code=code.replace(/\n/g,'\r\n');
          if(editor.value===original.replace(/\r\n?/g,'\n'))throw new Error('La figura no cambió.');
          if(!code.trim()||codificador.encode(code).length>1572864||code.includes('\0')||/<\s*\/?\s*script\b/i.test(code))throw new Error('Código TikZ inválido (máximo 1,5 MiB, sin etiquetas script).');
          if(!confirm('¿Publicar la nueva figura TikZ? Si falla la compilación, se conservará la anterior.'))return;
          const controles=[...card.querySelectorAll('button,input,textarea,select')];controles.forEach(x=>x.disabled=true);status.textContent='Enviando únicamente la figura…';
          try{const res=await encolar({...base,action:'figure',title:item.titulo,figure:idx,figureSource,code});status.textContent=res.msg+' ID de operación: '+res.id;cancel.disabled=false;}
          catch(e){controles.forEach(x=>x.disabled=false);status.textContent='No se pudo guardar: '+e.message;}
        }catch(e){status.textContent=e.message;}
      };
    }catch(e){if(t===token)zona.textContent=e.message;}finally{if(t===token)abrir.disabled=false;}
  };
}
// Imágenes estáticas: editar la referencia, no sobrescribir archivos compartidos.
function referenciasImagen(md){
  const tokens=/<(?:script|style|picture)\b[^>]*>[\s\S]*?<\/(?:script|style|picture)\s*>|<!--[\s\S]*?-->|^[ \t]*```[^\n]*\n[\s\S]*?^[ \t]*```[^\n]*$|^[ \t]*~~~[^\n]*\n[\s\S]*?^[ \t]*~~~[^\n]*$|`[^`\n]*`|!\[(?:\\.|[^\]\n])*\]\(\s*(<[^>\n]+>|[^\s)]+)(?:[ \t]+["'][^\n]*?["'])?\s*\)|<img\b[^>]*>/gim;
  const out=[];for(const m of md.matchAll(tokens)){
    let src;if(m[0].startsWith('![')&&m[1])src=m[1].replace(/^<|>$/g,'');
    else if(/^<img\b/i.test(m[0])&&!/\s(?:on\w+|srcset)\s*=/i.test(m[0]))src=/\s+src\s*=\s*(["'])(.*?)\1/is.exec(m[0])?.[2];
    if(src&&/^(?!\/\/|[a-z][a-z0-9+.-]*:|#)[^\x00-\x20<>"'\\?#]+\.(?:png|jpe?g|webp|svg)$/i.test(src)){const end=m.index+m[0].length,pie=/^(?:\r?\n){2}\*([^*\r\n]+)\*<!-- mc325-pie-imagen -->/.exec(md.slice(end,end+300));const standalone=m[0].startsWith('![')&&!md.slice(md.lastIndexOf('\n',m.index-1)+1,m.index).trim()&&!md.slice(end,md.indexOf('\n',end)<0?md.length:md.indexOf('\n',end)).trim();out.push({token:m[0],src,caption:pie?.[1]||'',editable:!!pie||(standalone&&src.startsWith('/assets/imagenes-editoriales/'))});}
  }return out;
}
function panelImagenes(md,card,cancel,status,base,item,staging,body,title){
  const refs=referenciasImagen(md),details=node('details');details.append(node('summary','Gestionar imágenes ('+refs.length+')'));
  details.append(node('p','Añade una imagen al final o en una línea vacía del Markdown; asigna un nombre visible o sustituye/retira una imagen. No se cambian las figuras TikZ ni se borran los archivos originales. Guarda o descarta antes otros cambios.'));
  const select=node('select'),add=node('option','Añadir imagen');add.value='-1';select.append(add);
  refs.forEach((r,i)=>{const o=node('option','Imagen '+(i+1)+' · '+(r.caption||r.src.split('/').pop()));o.value=String(i);select.append(o);});
  const preview=node('img');preview.style.cssText='max-width:100%;max-height:240px;width:auto;height:auto;display:none';preview.alt='Imagen publicada';
  const file=node('input');file.type='file';file.accept='.png,.jpg,.jpeg,.webp,.svg';
  const alt=node('input');alt.maxLength=180;alt.placeholder='Ej. Sección transversal de una viga';const altField=field('Descripción de la nueva imagen',alt);
  const caption=node('input');caption.maxLength=180;caption.placeholder='Ej. Figura 3. Sección transversal';const captionField=field('Nombre visible de la figura (opcional)',caption);
  const ubicar=button('Usar posición del cursor',true),final=button('Colocar al final',true),posInfo=node('p','Ubicación: al final del material.'),posPanel=node('div');posPanel.append(node('p','Para insertar en otro lugar, haz clic en una línea vacía del Markdown (fuera del código de las figuras o ecuaciones) y luego pulsa Usar posición del cursor.'),ubicar,final,posInfo);
  let line=-1;
  function dentroBloque(v,pos){
    const blocks=/<!--[\s\S]*?(?:-->|(?![\s\S]))|<(script|style|picture|pre|textarea|div|figure|table|details|section|center|p)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|(?![\s\S]))|^[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:^[ \t]*\2[ \t]*$|(?![\s\S]))|\$\$[\s\S]*?(?:\$\$|(?![\s\S]))|\\\[[\s\S]*?(?:\\\]|(?![\s\S]))/gim;
    for(const m of v.matchAll(blocks))if(m.index<=pos&&pos<m.index+m[0].length)return true;
    const stack=[];for(const m of v.slice(0,pos).matchAll(/<(\/?)(div|figure|table|details|section|center|p)\b[^>]*>/gi)){const tag=m[2].toLowerCase();if(m[1]){const j=stack.lastIndexOf(tag);if(j>=0)stack.length=j;}else if(!m[0].endsWith('/>'))stack.push(tag);}return stack.length>0;
  }
  ubicar.onclick=()=>{if(!libre()){posInfo.textContent='Guarda o descarta los cambios pendientes antes de seleccionar la ubicación.';return;}const v=body.value,i=body.selectionStart,l=v.slice(0,i).split('\n').length-1;if(v.split('\n')[l].trim()){posInfo.textContent='Selecciona una línea vacía entre bloques del Markdown.';return;}if(dentroBloque(v,i===0?0:v.lastIndexOf('\n',i-1)+1)){posInfo.textContent='Selecciona una línea fuera del código, HTML y las ecuaciones.';return;}line=l;posInfo.textContent='Ubicación: línea '+(l+1)+' del Markdown.';};
  final.onclick=()=>{line=-1;posInfo.textContent='Ubicación: al final del material.';};
  const rename=button('Guardar solo el nombre',true);
  const label=node('p','PNG, JPEG o WebP: máximo 2 MiB; SVG estático: máximo 300 KB. No subas archivos privados.');
  const save=button('Publicar imagen'),remove=button('Retirar imagen',true);details.append(field('Imagen',select),preview,posPanel,altField,captionField,field('Archivo de imagen',file),label,save,rename,remove);card.insertBefore(details,cancel);
  let urls=[],n=0;
  function actualizar(){const idx=Number(select.value),r=refs[idx];n=0;urls=[];preview.style.display='none';preview.removeAttribute('src');file.value='';alt.value='';caption.value=r?.caption||'';captionField.style.display=r&&!r.editable?'none':'';rename.style.display=r?.editable?'':'none';posPanel.style.display=r?'none':'';final.onclick();altField.style.display=r?'none':'';remove.style.display=r?'':'none';save.textContent=r?'Sustituir esta imagen':'Añadir y publicar imagen';
    if(r){try{const site=new URL('.',location.href),root=new URL(r.src,site),relative=new URL(r.src,new URL(item.ruta,site));urls=(base.section==='articulos'?[relative,root]:[root,relative]).filter(u=>u.origin===location.origin).map(u=>u.href);urls=[...new Set(urls)];if(urls.length){preview.src=urls[n++];preview.style.display='block';}}catch(_){}}
  }
  preview.onerror=()=>{if(n<urls.length)preview.src=urls[n++];else preview.style.display='none';};select.onchange=actualizar;actualizar();
  const libre=()=>okMode()&&(!staging||staging.canFigure?.())&&title.value===item.titulo&&body.value===md.replace(/\r\n?/g,'\n');
  async function publicar(retirar,soloNombre=false){
    if(!libre()){status.textContent='Guarda o descarta los cambios de texto y del lote antes de gestionar imágenes.';return;}
    try{
      const idx=Number(select.value),r=refs[idx],mode=retirar?'remove':soloNombre?'rename':r?'replace':'add';if(retirar&&!r)throw new Error('Selecciona una imagen existente.');
      let data='',format='',nombre=(!r||r.editable)&&!retirar?caption.value.trim():null,descripcion=r?'':alt.value.trim()||nombre||'',ubicacion=r?-1:line;
      if(nombre!==null&&/[\[\]\\<>$*_`&\x00-\x1f]/.test(nombre))throw new Error('Escribe el nombre sin símbolos de Markdown.');
      if(soloNombre&&(!r?.editable||nombre===r.caption))throw new Error('Cambia el nombre de una imagen editorial.');
      if(!r&&(!descripcion||/[\[\]\\<>$\x00-\x1f]/.test(descripcion)))throw new Error('Escribe una descripción sin símbolos de Markdown.');
      if(!retirar&&!soloNombre){const f=file.files[0];if(!f)throw new Error('Selecciona un archivo.');format=f.name.split('.').pop().toLowerCase().replace(/^jpeg$/,'jpg');if(!['png','jpg','webp','svg'].includes(format)||f.size<1||f.size>(format==='svg'?300000:2097152))throw new Error('Formato o tamaño no admitido.');const raw=new Uint8Array(await f.arrayBuffer());let str='';for(let i=0;i<raw.length;i+=8192)str+=String.fromCharCode(...raw.subarray(i,i+8192));data=btoa(str);}
      if(!libre()||idx!==Number(select.value)||(!r&&ubicacion!==line))throw new Error('La selección cambió.');
      if(!confirm(retirar?'¿Retirar esta imagen del material? El archivo original permanecerá en GitHub.':soloNombre?'¿Publicar el nuevo nombre de la figura?':'¿Publicar esta imagen en el repositorio público de GitHub?'))return;
      const controles=[...card.querySelectorAll('button,input,textarea,select')];controles.forEach(x=>x.disabled=true);status.textContent='Enviando únicamente la operación de imagen…';
      try{const res=await encolar({...base,action:'image',title:item.titulo,imageMode:mode,image:idx,imageSource:r?await hash(codificador.encode(r.token)):'',alt:descripcion,format,data,line:ubicacion,caption:nombre});status.textContent=res.msg+' ID de operación: '+res.id;cancel.disabled=false;}
      catch(e){controles.forEach(x=>x.disabled=false);status.textContent='No se pudo guardar: '+e.message;}
    }catch(e){status.textContent=e.message;}
  }
  save.onclick=()=>publicar(false);rename.onclick=()=>publicar(false,true);remove.onclick=()=>publicar(true);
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
  if(op.action==='image'&&op.data&&['png','jpg','webp','svg'].includes(op.format))zip.file('imagen.'+op.format,op.data,{base64:true});
  if(op.action==='statement'&&typeof op.data==='string'){if(op.format==='markdown')zip.file('enunciado.md',op.data);else if(['pdf','png','jpg','webp'].includes(op.format))zip.file('enunciado.'+op.format,op.data,{base64:true});}
  if(op.action==='create_pdf'){for(const k of ['enunciado','solucion'])if(op[k])zip.file(k+'.pdf',op[k],{base64:true});}
  const fuentes=new Set(changes.flatMap(c=>referenciasTikz(c.markdown||'').map(r=>r[1])));
  for(const id of fuentes)zip.file('assets/tikz-fuentes/'+id+'.tikz',await fuenteTikz(id));
  zip.file('LEEME.txt','MC325 - Respaldo de cambios editoriales\n\nEste ZIP no publica ni modifica el repositorio. Contiene los cambios y, cuando corresponda, el Markdown editado. Conserva las versiones originales en el JSON. Si existe un conflicto, vuelve a abrir el material vigente, compara y recupera manualmente tus cambios antes de enviar. No extraigas este ZIP sobre el repositorio. Incluye las fuentes TikZ externas referenciadas; no incluye las demás imágenes ni archivos existentes no editados.\n');
  const blob=await zip.generateAsync({type:'blob',compression:'DEFLATE'}),url=URL.createObjectURL(blob),a=node('a');a.href=url;a.download='MC325-respaldo-editorial-'+new Date().toISOString().replace(/[:.]/g,'-')+'.zip';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
async function admin(){await auth.authStateReady();const u=auth.currentUser;if(!u||await obtenerRol(u)!=='admin'||auth.currentUser?.uid!==u.uid)throw new Error('Se requiere una cuenta administrativa.');return u;}
async function encolar(op){
  if(!okMode()||location.origin!==origin)throw new Error('Realiza la operación en modo de edición desde la página oficial publicada.');
  const u=await admin();const {cabecera,fragmentos}=await empaquetar(op);
  if(!okMode()||auth.currentUser?.uid!==u.uid)throw new Error('modo de edición desactivado.');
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
export async function restaurarVersion(kind,id,base,commit){
  if(!['articulos','documentos','ejercicios','examenes'].includes(kind)||!/^[A-Za-z0-9_-]{1,100}$/.test(id)||!/^[0-9a-f]{64}$/.test(base)||!/^[0-9a-f]{40}$/.test(commit))throw new Error('Identidad de versión inválida.');
  return encolar({action:'restore',section:kind==='documentos'?'articulos':kind,kind,id,base,commit});
}
export async function publicarRecursos(recursos,catalog){
  if(!Array.isArray(recursos)||recursos.length>500||!/^[0-9a-f]{64}$/.test(catalog))throw new Error('Catálogo de recursos inválido.');
  if(await hash(await bytes('data/recursos.json'))!==catalog)throw new Error('Cambió el catálogo publicado. Recarga antes de continuar.');
  return encolar({section:'recursos',action:'resources',catalog,title:'Recursos Adicionales',recursos});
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
function botonVista(get, label='Vista previa'){
  const b=button(label,true);b.onclick=async()=>{b.disabled=true;try{const mod=await import('./vista-previa-mc325.js?v=b5');if(b.isConnected&&okMode())await mod.abrirVista(await get());}catch(e){alert('No se pudo abrir la vista previa: '+e.message);}finally{b.disabled=false;}};return b;
}
function opcionesVista(base,item,markdown,original,titulo){return {section:base.section,ruta:item.ruta,markdown,original,titulo,editorial:item.tikzEditorial===true||String(item.id).startsWith('firebase-')};}

function panelEnunciado(card,cancel,status,base,item,md,body,title){
  const section=base.section;
  if(!['ejercicios','examenes'].includes(section))return false;
  const original=section==='ejercicios'&&typeof item.enunciadoMarkdown==='string'&&item.enunciadoMarkdown.trim()?item.enunciadoMarkdown:null;
  const pdf=section==='examenes'&&item.enunciadoPdfRuta;
  const route=original===null?(pdf||item.enunciadoRuta):null;
  const details=node('details');details.append(node('summary','Editar enunciado independiente'));
  card.insertBefore(details,cancel);
  if(original===null&&!route){details.append(node('p','Este material no tiene un enunciado separado. Si el enunciado está integrado en la solución, edítalo en el Markdown principal; no se generará un duplicado.'));return false;}
  details.append(node('p','Publica solamente el enunciado. La solución, el título, el orden y las demás figuras se conservan. Guarda o descarta antes otros cambios.'));
  let editor,file,sourcePromise=null;
  const libre=()=>okMode()&&(!title||title.value===item.titulo)&&(!body||body.value===md.replace(/\r\n?/g,'\n'));
  if(original!==null){
    editor=node('textarea');editor.rows=12;editor.spellcheck=false;editor.value=original;details.append(field('Enunciado Markdown / LaTeX / TikZ',editor));
    file=node('input');file.type='file';file.accept='.md,.txt';details.append(field('Importar enunciado (opcional)',file));
    file.onchange=async()=>{try{const f=file.files[0];if(f){if(f.size>100000)throw new Error('Máximo 100 KB de Markdown.');editor.value=validarMarkdownEditorial(await f.text());}}catch(e){status.textContent=e.message;}finally{file.value='';}};
  }else{
    const pattern=pdf?/^examenes\/pdfs\/[A-Za-z0-9_.-]+\.pdf$/i:new RegExp('^'+section+'/enunciados/[A-Za-z0-9_.-]+\\.(png|jpe?g|webp)$','i');
    if(!pattern.test(route)){details.append(node('p','Ruta del enunciado no admitida.'));return false;}
    const link=node('a','Ver enunciado actual');link.href=route;link.target='_blank';link.rel='noopener noreferrer';details.append(link);
    file=node('input');file.type='file';file.accept=pdf?'.pdf':'.png,.jpg,.jpeg,.webp';details.append(field(pdf?'Nuevo PDF del enunciado':'Nueva imagen del enunciado',file),node('p','Máximo 2 MiB. Solo documentos públicos, estáticos y sin datos privados.'));
  }
  const save=button('Publicar únicamente el enunciado');details.append(botonVista(()=>original!==null?opcionesVista(base,item,editor.value,original,'Enunciado · '+item.titulo):{titulo:'Enunciado · '+item.titulo,archivo:file.files[0],rutaArchivo:route},'Vista previa del enunciado'),save);
  function prepararFuente(){if(!sourcePromise){sourcePromise=(original!==null?hash(codificador.encode(original)):bytes(route).then(hash)).catch(e=>{sourcePromise=null;throw e;});}return sourcePromise;}
  details.addEventListener('toggle',()=>{if(details.open)prepararFuente().catch(e=>{status.textContent='No se pudo verificar el enunciado: '+e.message;});});
  save.onclick=async()=>{
    if(!libre()){status.textContent='Guarda o descarta antes los cambios de la solución.';return;}
    let controles=[];
    try{
      let format,data;
      if(original!==null){format='markdown';data=editor.value===original.replace(/\r\n?/g,'\n')?original:editor.value;if(data===original)throw new Error('El enunciado no cambió.');validarMarkdownEditorial(data);if(codificador.encode(data).length>100000)throw new Error('Máximo 100 KB de Markdown.');}
      else{const f=file.files[0];if(!f)throw new Error('Selecciona un archivo.');format=f.name.split('.').pop().toLowerCase().replace(/^jpeg$/,'jpg');if(!(pdf?format==='pdf':['png','jpg','webp'].includes(format))||f.size<1||f.size>2097152)throw new Error('Formato inválido o archivo mayor a 2 MiB.');const raw=new Uint8Array(await f.arrayBuffer());let str='';for(let i=0;i<raw.length;i+=8192)str+=String.fromCharCode(...raw.subarray(i,i+8192));data=btoa(str);}
      const statementSource=await prepararFuente();if(!libre())throw new Error('El editor cambió.');
      if(!confirm('¿Publicar únicamente el nuevo enunciado en GitHub público? Comprueba que sigue correspondiendo a la solución.'))return;
      controles=[...card.querySelectorAll('button,input,textarea,select')];const anteriores=controles.map(x=>x.disabled);controles.forEach(x=>x.disabled=true);status.textContent='Enviando únicamente el enunciado…';
      try{const res=await encolar({...base,action:'statement',title:item.titulo,format,data,statementSource});status.textContent=res.msg+' ID de operación: '+res.id;cancel.disabled=false;}
      catch(e){controles.forEach((x,i)=>x.disabled=anteriores[i]);throw e;}
    }catch(e){status.textContent='No se pudo guardar: '+e.message;}
  };
  return true;
}
// C.1: publicación de PDF sin pasar por borradores locales ni convertir páginas.
export async function crearExamenPDF(){
  if(!okMode())return;
  if(location.origin!==origin){alert('Publica desde la página oficial, no Live Server.');return;}
  document.getElementById('mc325-publicacion-modal')?.remove();
  const modal=node('div');modal.id='mc325-publicacion-modal';modal.className='mc325-contrib-modal';
  const card=node('div');card.className='mc325-contrib-card';card.style.maxWidth='700px';card.setAttribute('role','dialog');card.setAttribute('aria-modal','true');
  const form=node('form'),status=node('p'),cancel=button('Cerrar',true),save=node('button','Publicar examen PDF');save.type='submit';save.className='mc325-context-action';status.setAttribute('role','status');
  const titulo=node('input');titulo.required=true;titulo.minLength=3;titulo.maxLength=100;titulo.placeholder='Examen Parcial 2026-2';
  const tipo=node('select');for(const [v,t] of [['pc','Práctica calificada'],['parcial','Examen parcial'],['final','Examen final'],['sustitutorio','Examen sustitutorio']]){const o=node('option',t);o.value=v;tipo.append(o);}tipo.value='parcial';
  const pc=node('select');for(let i=1;i<=4;i++){const o=node('option','PC'+i);o.value=String(i);pc.append(o);}const pcField=field('Número de práctica',pc);pcField.hidden=true;pcField.style.display='none';tipo.onchange=()=>{pcField.hidden=tipo.value!=='pc';pcField.style.display=pcField.hidden?'none':'';};
  const ciclo=node('input');ciclo.required=true;ciclo.pattern='[0-9]{4}-[12]';ciclo.placeholder='2026-2';ciclo.maxLength=6;
  const desc=node('textarea');desc.maxLength=500;desc.rows=2;
  const enunciado=node('input'),solucion=node('input');for(const f of [enunciado,solucion]){f.type='file';f.accept='.pdf,application/pdf';}
  form.append(field('Título',titulo),field('Tipo de evaluación',tipo),pcField,field('Ciclo académico (AAAA-1 o AAAA-2)',ciclo),field('Descripción (opcional)',desc),field('PDF del enunciado (opcional)',enunciado),field('PDF de la solución (opcional)',solucion),node('p','Adjunta al menos un PDF. Máximo 2 MiB por archivo y 3 MiB en total. Solo documentos estáticos, sin formularios, anotaciones ni datos privados. Se publicarán íntegros en GitHub público.'),status,save,cancel);
  card.append(node('h2','Subir examen PDF'),form);modal.append(card);document.body.append(modal);cancel.onclick=()=>modal.remove();window.MC325Curso?.rellenar(ciclo);titulo.focus();
  let busy=false,submitted=false;
  async function base64PDF(file){if(!file)return '';if(!/\.pdf$/i.test(file.name)||file.size<1||file.size>2097152)throw new Error('Selecciona un PDF de hasta 2 MiB.');const raw=new Uint8Array(await file.arrayBuffer());if(new TextDecoder().decode(raw.subarray(0,5))!=='%PDF-')throw new Error('El archivo no es un PDF válido.');let str='';for(let i=0;i<raw.length;i+=8192)str+=String.fromCharCode(...raw.subarray(i,i+8192));return btoa(str);}
  form.onsubmit=async ev=>{ev.preventDefault();if(busy||submitted||!okMode())return;try{
    const a=enunciado.files[0],b=solucion.files[0];if(!a&&!b)throw new Error('Adjunta el enunciado o la solución.');if((a?.size||0)+(b?.size||0)>3*1024*1024)throw new Error('Los PDF superan 3 MiB en conjunto.');
    const title=titulo.value.trim(),description=desc.value.trim(),grupo=tipo.value,periodo=ciclo.value.trim(),numero=grupo==='pc'?Number(pc.value):null;
    if(title.length<3||/[<>&\x00-\x1f]/.test(title)||/[<>&\x00-\x1f]/.test(description))throw new Error('Título o descripción inválidos.');
    if(!confirm('¿Autorizas publicar estos PDF completos en GitHub público?'))return;
    busy=true;save.disabled=cancel.disabled=true;status.textContent='Preparando documentos y enviando operación…';
    const op={section:'examenes',action:'create_pdf',format:'pdf',title,description,tipo:grupo,pc:numero,ciclo:periodo,catalog:(await catalog('examenes')).version,enunciado:await base64PDF(a),solucion:await base64PDF(b)};
    if(!modal.isConnected||!okMode())throw new Error('modo de edición desactivado.');
    const res=await encolar(op);submitted=true;status.textContent=res.msg+' ID de operación: '+res.id;save.remove();form.querySelectorAll('input,select,textarea').forEach(x=>x.disabled=true);
    const link=node('a','Revisar aportes');link.href='revision.html';link.className='mc325-context-action secondary';form.append(link);
  }catch(err){status.textContent='No se pudo publicar: '+err.message;}finally{busy=false;save.disabled=cancel.disabled=false;}};
}

// E.2: PDF de artículos y ejercicios. Se conserva la cola de exámenes.
export async function crearPDFMaterial(section){
  if(!okMode())return;
  if(location.origin!==origin){alert('Publica desde la página oficial, no Live Server.');return;}
  if(!['articulos','ejercicios'].includes(section))throw new Error('Sección inválida.');
  const art=section==='articulos',catalogPath=art?'data/documentos.json':'data/ejercicios.json';
  const unidades=JSON.parse(text(await bytes('data/unidades.json')));
  const base=await hash(await bytes(catalogPath));
  if(!okMode())return;
  document.getElementById('mc325-publicacion-modal')?.remove();
  const modal=node('div');modal.id='mc325-publicacion-modal';modal.className='mc325-contrib-modal';
  const card=node('div');card.className='mc325-contrib-card';card.style.maxWidth='700px';card.setAttribute('role','dialog');card.setAttribute('aria-modal','true');
  const form=node('form'),status=node('p'),cancel=button('Cerrar',true),save=node('button','Publicar PDF en GitHub');save.type='submit';save.className='mc325-context-action';status.setAttribute('role','status');
  const title=node('input');title.required=true;title.minLength=3;title.maxLength=160;
  const unit=node('select');for(const u of unidades){if(!art&&u.id==='silabo')continue;const o=node('option',u.nombre);o.value=u.id;unit.append(o);}
  const desc=node('textarea');desc.maxLength=art?220:280;desc.rows=2;
  const author=node('input');author.required=true;author.maxLength=90;author.value='Docente';
  const source=node('select');for(const [v,t] of [['clase','Hecho en clase'],['estudiante','Aporte estudiantil']]){const o=node('option',t);o.value=v;source.append(o);}
  const file=node('input');file.type='file';file.required=true;file.accept='.pdf,application/pdf';
  form.append(field('Título',title),field(art?'Ubicación':'Unidad del curso',unit),field('Descripción (opcional)',desc));
  if(!art)form.append(field('Autor',author),field('Origen',source));
  form.append(field('Archivo PDF',file),node('p','Máximo 2 MiB. PDF estático sin anotaciones, formularios ni datos privados. Para archivos mayores utiliza el método manual (ZIP). El archivo se publica íntegro en GitHub público.'),status,save,cancel);
  card.append(node('h2',art?'Subir documento PDF':'Subir ejercicio PDF'),form);modal.append(card);document.body.append(modal);cancel.onclick=()=>modal.remove();title.focus();
  let busy=false,submitted=false;
  form.onsubmit=async ev=>{ev.preventDefault();if(busy||submitted||!okMode())return;try{
    const f=file.files[0],titulo=title.value.trim(),description=desc.value.trim(),autor=author.value.trim();
    if(!f||!/\.pdf$/i.test(f.name)||f.size<1||f.size>2097152)throw new Error('Selecciona un PDF de hasta 2 MiB.');
    if(titulo.length<3||(!art&&!autor)||/[<>&\x00-\x1f]/.test(titulo+description+autor))throw new Error('Título, descripción o autor inválidos.');
    if(!confirm('¿Autorizas publicar este PDF completo en GitHub público?'))return;
    busy=true;save.disabled=cancel.disabled=true;status.textContent='Preparando documento…';
    const raw=new Uint8Array(await f.arrayBuffer());if(new TextDecoder().decode(raw.subarray(0,5))!=='%PDF-')throw new Error('El archivo no es un PDF válido.');
    let str='';for(let i=0;i<raw.length;i+=8192)str+=String.fromCharCode(...raw.subarray(i,i+8192));
    const op={section,action:'create_pdf',format:'pdf',catalog:base,title:titulo,description,unit:unit.value,solucion:btoa(str)};
    if(!art)Object.assign(op,{author:autor,origin:source.value});
    if(!modal.isConnected||!okMode())throw new Error('Modo de edición desactivado.');
    const res=await encolar(op);submitted=true;status.textContent=res.msg+' ID de operación: '+res.id;save.remove();form.querySelectorAll('input,select,textarea').forEach(x=>x.disabled=true);
    const link=node('a','Revisar aportes');link.href='revision.html';link.className='mc325-context-action secondary';form.append(link);
  }catch(err){status.textContent='No se pudo publicar: '+err.message;}finally{busy=false;save.disabled=cancel.disabled=false;}};
}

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
    if(!borrar&&section!=='articulos'&&['enunciadoMarkdown','enunciadoRuta','enunciadoPdfRuta'].some(k=>(e[k]??null)!==(item[k]??null)))throw new Error('El enunciado local difiere del publicado. Descarta o conserva tu borrador y recarga.');
    if(staging) {checkGroupRows(section,item.unidad,c.rows,staging.base);if(staging.previous&&staging.previous.source!==source)throw new Error('El archivo cambió. Conserva el borrador y recarga.');}
    if(!borrar&&!source){if(section==='examenes'&&e.enunciadoPdfRuta){h.textContent='Editar enunciado';status.textContent='El PDF de la solución se conserva. Selecciona el nuevo PDF del enunciado.';panelEnunciado(card,cancel,status,base,e,md,null,null);return;}throw new Error('El editor automático admite artículos y soluciones Markdown; los demás documentos conservan su editor anterior.');}
    status.textContent=(staging?'Este cambio será provisional hasta guardar y publicar el lote de la unidad. ':'')+(borrar?'Se retirará del catálogo y se impedirá su republicación. Los archivos compartidos, documentos binarios, fuentes originales e historial de Git se conservan.':'Modifica el título o el Markdown. Se conservan unidad, autor, enlaces y clasificación. Hasta 5 MiB de Markdown por archivo y 6 MiB por lote. Las figuras sin cambios se reutilizan. Se mantienen el HTML y los estilos históricos. Para cambiar una sola figura utiliza Gestionar figuras TikZ. Para imágenes utiliza Gestionar imágenes.');
    let title,body;if(!borrar){title=node('input');title.value=staging?.previous?.title||e.titulo;title.maxLength=250;body=node('textarea');body.rows=18;body.style.minHeight='300px';body.value=staging?.previous?.markdown??md;body.spellcheck=false;if(md.length>60000)body.wrap='off';card.insertBefore(field('Título',title),cancel);card.insertBefore(field('Markdown / LaTeX / TikZ',body),cancel);const file=node('input');file.type='file';file.accept='.md,.txt';file.onchange=async()=>{try{const f=file.files[0];if(f){const t=await f.text();validarMarkdownEditorial(t);body.value=t;}}catch(err){status.textContent=err.message;}finally{file.value='';}};card.insertBefore(field('Reemplazar desde archivo (opcional)',file),cancel);}
    if(!borrar){card.insertBefore(botonVista(()=>opcionesVista(base,e,body.value,md,title.value),'Vista previa del material'),cancel);panelFiguras(md,card,cancel,status,base,e,staging,body,title);panelImagenes(md,card,cancel,status,base,e,staging,body,title);if(!staging)panelEnunciado(card,cancel,status,base,e,md,body,title);}
    // El textarea normaliza CRLF. Si no se cambió el texto, conserva los bytes originales.
    const valorMarkdown=()=>body.value===md.replace(/\r\n?/g,'\n')?md:(md.includes('\r\n')&&!/(^|[^\r])\n/.test(md)?body.value.replace(/\n/g,'\r\n'):body.value);
    const backup=button('Descargar ZIP de respaldo',true);card.insertBefore(backup,cancel);backup.onclick=async()=>{backup.disabled=true;try{await descargarRespaldo({...base,action:borrar?'delete':'edit',...(!borrar?{title:title.value,markdown:valorMarkdown()}:{})});status.textContent='Respaldo ZIP descargado. No se ha publicado ningún cambio mediante la descarga.';}catch(err){status.textContent='No se pudo generar el ZIP: '+err.message;}finally{backup.disabled=false;}};
    const save=button(staging?(borrar?'Añadir retirada al lote':'Guardar en el lote'):(borrar?'Retirar de GitHub':'Guardar y publicar cambios'));card.insertBefore(save,cancel);save.onclick=async()=>{if(!okMode())return;let op={...base,action:borrar?'delete':'edit'};try{if(!borrar){op.title=title.value.trim();if(op.title.length<3||/[<>&\x00-\x1f]/.test(op.title))throw new Error('Título inválido.');op.markdown=validarMarkdownEditorial(valorMarkdown());if(!equal(referenciasTikz(md).map(x=>x[0]),referenciasTikz(op.markdown).map(x=>x[0])))throw new Error("Conserva las referencias de las figuras externas.");if(!staging&&!confirm('¿Autorizas la difusión pública de esta edición en GitHub?'))return;}else if(!confirm('¿Retirar «'+e.titulo+'» del catálogo público?'))return;if(staging){staging.add(op);modal.remove();return;}save.disabled=cancel.disabled=true;status.textContent='Guardando operación autorizada…';const r=await encolar(op);status.textContent=r.msg+' ID de operación: '+r.id;save.remove();cancel.disabled=false;card.querySelectorAll('input,textarea').forEach(x=>x.disabled=true);}catch(err){status.textContent='No se pudo guardar: '+err.message;save.disabled=cancel.disabled=false;}};
  }catch(err){status.textContent=err.message;}
}
// Una sola operación para la permutación completa de un grupo.
async function prepararOrden(section,group,ids,base){
  if(!okMode()||location.origin!==origin)throw new Error('Reordena desde la página oficial en modo de edición.');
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
// La confirmación procede exclusivamente del recibo servido por GitHub Pages.
// Un rechazo conserva el borrador y sus fragmentos hasta la limpieza manual.
function recibo(reg,id){return Object.hasOwn(reg.operaciones,id)?reg.operaciones[id]:null;}
function terminal(r){return r?.estado==='aplicada'||r?.estado==='rechazada';}
async function borrarRegistro(d){
  const meta=d.data();const n=Object.hasOwn(meta,'fragmentos')?validarCabecera(meta):0;
  const batch=writeBatch(db);
  for(let i=0;i<n;i++)batch.delete(doc(d.ref,'fragmentos',String(i)));
  batch.delete(d.ref);await batch.commit();
}
export async function mount(host){
  if(!host||host.dataset.editorial)return;host.dataset.editorial='1';
  const title=node('h3','Operaciones editoriales en GitHub'),refresh=button('Actualizar operaciones',true),clear=button('Eliminar registros resueltos',true),out=node('div'),notice=node('p'),info=node('p','La limpieza de operaciones publicadas se realiza automáticamente al consultar esta sección desde la web oficial. Los rechazos se conservan para recuperar el borrador.'),uso=node('p');
  host.append(title,info,refresh,clear,notice,uso,out);out.setAttribute('aria-live','polite');notice.setAttribute('role','status');clear.disabled=true;
  let busy=false,confirmed=[],docs=[],reg=null,total=0;
  const oficial=()=>location.origin===origin;
  function mostrar(){
    confirmed=[];out.replaceChildren();
    // Estimación de los datos transportados, sin leer las subcolecciones ni los índices.
    let usados=0,incompleto=false;
    for(const d of docs){const m=d.data();try{
      usados+=codificador.encode(m.payload).length;
      if(Object.hasOwn(m,'fragmentos')){const n=validarCabecera(m);for(let i=0;i<n;i++)usados+=4*Math.ceil(Math.min(700000,m.bytesTransporte-i*700000)/3);}
    }catch(_){incompleto=true;}}
    uso.textContent=`Cola consultada: ${docs.length} operación(es) · ${incompleto?'al menos ':''}${(usados/1024).toLocaleString('es-PE',{maximumFractionDigits:1})} KiB de datos aproximados (sin metadatos ni índices; máximo 100 registros por consulta).`;
    if(!docs.length)out.textContent='No hay operaciones editoriales temporales registradas.';
    for(const d of docs){
      const data=JSON.parse(d.data().payload),r=recibo(reg,d.id),row=node('div');row.className='mc325-review-item';
      row.append(node('strong',({edit:'Edición',delete:'Retirada',order:'Ordenamiento',batch:'Lote editorial',figure:'Edición de figura TikZ',image:'Gestión de imagen',statement:'Edición de enunciado',create_pdf:'Nuevo material PDF',resources:'Actualización de recursos',restore:'Restauración de versión'}[data.action]||'Operación')+' · '+data.section),node('p',data.action==='batch'?`${data.group} · ${data.changes.filter(c=>c.action==='edit').length} ediciones · ${data.changes.filter(c=>c.action==='delete').length} retiradas · orden final`:data.title||data.id||data.group||''),node('p',r?(r.estado==='aplicada'?(oficial()?'Cambio confirmado en el sitio publicado.':'Cambio presente en el catálogo local.'):'Operación rechazada: '+r.motivo):'Pendiente de confirmación en el sitio. Consulta sus etapas.'));
      const backup=button('Descargar ZIP de respaldo',true);backup.onclick=async()=>{backup.disabled=true;try{await descargarRespaldo(await leerOperacion(d));}catch(e){notice.textContent='No se pudo generar el ZIP: '+e.message;}finally{backup.disabled=false;}};row.append(backup);
      if(terminal(r)&&oficial()){confirmed.push(d);const del=button('Eliminar registro',true);del.onclick=()=>limpiar([d]);row.append(del);}
      else if(!r){const tracking=node('div');row.append(tracking);window.MC325Seguimiento?.aporte(tracking,{id:d.id,githubQueue:true});}
      out.append(row);
    }
    clear.disabled=!confirmed.length;
  }
  function validarRecibos(r){if(!r||!r.operaciones||typeof r.operaciones!=='object'||Array.isArray(r.operaciones))throw new Error('Registro publicado inválido.');return r;}
  async function limpiarPublicadas(){
    if(!oficial())return;
    const candidatas=docs.filter(d=>recibo(reg,d.id)?.estado==='aplicada');
    if(!candidatas.length)return;
    const u=await admin();let fallos=0;
    for(const d of candidatas){
      if(auth.currentUser?.uid!==u.uid||!host.isConnected)break;
      try{await borrarRegistro(d);docs=docs.filter(x=>x.id!==d.id);total++;}
      catch(e){fallos++;console.warn('MC325: registro confirmado conservado por error de limpieza',e);}
    }
    notice.textContent=`Limpieza automática: ${total} operación(es) confirmada(s) eliminada(s) de Firebase en esta consulta. El material y sus recibos en GitHub se conservan.`+(fallos?' '+fallos+' registro(s) no pudieron eliminarse; se conservan para reintentar.':'');
  }
  async function limpiar(ids){
    if(busy||!ids.length||!oficial())return;
    if(!confirm('¿Eliminar '+ids.length+' registro(s) resuelto(s) del historial de Firebase? Se perderán los borradores rechazados seleccionados; no se desharán las modificaciones publicadas.'))return;
    busy=true;refresh.disabled=clear.disabled=true;out.querySelectorAll('button').forEach(b=>b.disabled=true);
    try{
      await admin();reg=validarRecibos(await estado());
      if(ids.some(d=>!terminal(recibo(reg,d.id))))throw new Error('Hay operaciones sin confirmación. Actualiza la lista antes de limpiar.');
      for(const d of ids){await borrarRegistro(d);docs=docs.filter(x=>x.id!==d.id);}
      notice.textContent='Registros eliminados. Los cambios publicados y el registro permanente de retiradas se conservan.';
    }catch(e){notice.textContent='No se pudieron eliminar todos los registros: '+e.message;}
    finally{busy=false;refresh.disabled=false;mostrar();}
  }
  async function update(){
    if(busy)return;busy=true;refresh.disabled=clear.disabled=true;confirmed=[];out.textContent='Consultando operaciones…';
    try{
      await admin();const [snap,r]=await Promise.all([getDocsFromServer(query(collection(db,'gestion_github'),orderBy('creado','desc'),limit(100))),estado()]);
      reg=validarRecibos(r);docs=[...snap.docs];await limpiarPublicadas();mostrar();
    }catch(e){confirmed=[];docs=[];uso.textContent='';out.textContent='Estado no verificable: '+e.message;}
    finally{busy=false;refresh.disabled=false;clear.disabled=!confirmed.length;}
  }
  // Mientras la revisión esté abierta, solo consultar el recibo estático de GitHub.
  // No se vuelven a leer documentos Firestore para comprobar el despliegue.
  async function comprobarDespliegue(){
    if(busy||!oficial()||document.hidden||!auth.currentUser||!reg||!docs.some(d=>!terminal(recibo(reg,d.id))))return;
    busy=true;refresh.disabled=true;
    try{
      const nuevo=validarRecibos(await estado());
      if(!docs.some(d=>JSON.stringify(recibo(nuevo,d.id))!==JSON.stringify(recibo(reg,d.id))))return;
      reg=nuevo;await limpiarPublicadas();mostrar();
    }catch(e){notice.textContent='No se pudo verificar el despliegue. Los registros pendientes se conservan.';}
    finally{busy=false;refresh.disabled=false;clear.disabled=!confirmed.length;}
  }
  refresh.onclick=update;clear.onclick=()=>limpiar([...confirmed]);await update();
  if(oficial()){
    const timer=setInterval(()=>{if(!host.isConnected||!auth.currentUser){clearInterval(timer);return;}comprobarDespliegue();},60000);
  }
}
