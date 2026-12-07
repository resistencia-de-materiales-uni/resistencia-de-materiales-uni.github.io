/* MC325: catálogo Firestore adicional, separado de los borradores Git. */
(function(){
  const url=new URL('publicaciones-firebase.js?v=20261206-6d2',document.currentScript.src).href;
  const api=()=>import(url);
  const editorial=()=>import(new URL('editorial-github.js?v=20261207-gestion1',url).href);
  let retirados={},ordenGit={};
  const vigente=item=>!Object.prototype.hasOwnProperty.call(retirados,String(item.id));
  const ordenEnGit=(s,g)=>Array.isArray(ordenGit[s]?.[g])||ordenGit[s]?.[g]===true;
  const meta=editorial().then(async a=>{const [r,e]=await Promise.all([a.retiros(),a.estado()]);retirados=r;ordenGit=e.orden;return true;}).catch(e=>{console.warn('Control de retiros no disponible',e);return false;});
  function informar(error){console.warn('MC325 publicaciones:',error);let el=document.getElementById('mc325-publicaciones-aviso');if(!el){el=document.createElement('p');el.id='mc325-publicaciones-aviso';el.setAttribute('role','status');el.style.cssText='padding:10px;border:1px solid currentColor;border-radius:6px;margin:8px 0;';document.querySelector('.page-header')?.after(el);}el.textContent='No se pudo sincronizar los aportes publicados. El material de GitHub sigue disponible. Recarga para reintentar.';}
  const unidades=['unidad1','unidad8','unidad3','unidad4','unidad5','unidad6','unidad9','unidad7'];
  const nombres=['Esfuerzos','Falla en elementos mecánicos','Criterios de Fatiga','Elementos Curvos','Placas Planas','Cilindros de Pared Gruesa','Discos Rotativos','Vigas de Sección Variable'];
  const esAdmin=()=>document.documentElement.dataset.mc325Role==='admin';
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const modoDocente=()=>esAdmin()&&document.documentElement.dataset.mc325Docente==='true';
  // El orden en edición existe solo en esta pestaña y solo se muestra en modo de edición.
  const ordenes=new Map(), listos=new Set(), bases=new Map(), renders=new Map();
  let borrador=null;
  const cambios=d=>d?.changes||new Map();
  const baseGrupo=(s,g)=>({...bases.get(s),order:ordenGit[s]?.[g]??null});
  const nuevoBorrador=(seccion,grupo,ids)=>({seccion,grupo,original:[...ids],ids:[...ids],changes:new Map(),ocupado:false,enviado:null,mensaje:''});
  function previsualizarArticulos(items){
    if(!modoDocente()||borrador?.seccion!=='articulos')return items;
    return items.filter(x=>cambios(borrador).get(String(x.id))?.action!=='delete').map(x=>{const c=cambios(borrador).get(String(x.id));return c?.action==='edit'?{...x,titulo:c.title}:x;});
  }
  const mismaLista=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
  function establecerModo(activo){
    document.documentElement.dataset.mc325Docente=String(!!activo&&esAdmin());
    if(!modoDocente()){document.getElementById('mc325-publicacion-modal')?.remove();document.getElementById('mc325-contrib-modal')?.remove();}
    pintarBarraOrden();
  }
  function prioridad(seccion,grupo,a,b){
    const git=ordenGit[seccion]?.[grupo];
    const ids=modoDocente()&&borrador?.seccion===seccion&&borrador.grupo===grupo?borrador.ids:Array.isArray(git)?git:git===true?[]:ordenes.get(seccion)?.[grupo]||[];
    const ia=ids.indexOf(String(a)),ib=ids.indexOf(String(b));return (ia<0?Number.MAX_SAFE_INTEGER:ia)-(ib<0?Number.MAX_SAFE_INTEGER:ib);
  }
  function ordenListo(seccion){return listos.has(seccion)&&!(borrador?.seccion===seccion&&(borrador.ocupado||borrador.enviado));}
  function observarOrden(seccion,callback,base){
    bases.set(seccion,base?JSON.parse(JSON.stringify(base)):null);renders.set(seccion,callback);
    meta.then(ok=>{if(ok){listos.add(seccion);callback();}});
    api().then(a=>a.observarOrden(seccion,grupos=>{ordenes.set(seccion,grupos);callback();},err=>{console.warn('Orden editorial:',err);callback();})).then(stop=>window.addEventListener('pagehide',e=>{if(!e.persisted)stop?.();})).catch(err=>{console.warn(err);});
  }
  function repintarOrden(seccion){renders.get(seccion)?.();pintarBarraOrden();}
  function grupoNombre(d){if(d.seccion==='examenes')return ({pc:'Prácticas calificadas',parcial:'Parciales',final:'Finales',sustitutorio:'Sustitutorios'})[d.grupo]||d.grupo;const i=unidades.indexOf(d.grupo);return i<0?d.grupo:'Unidad '+(i+1)+' · '+nombres[i];}
  function botonOrden(label,action,secondary=false){const b=document.createElement('button');b.type='button';b.className='mc325-context-action'+(secondary?' secondary':'');b.textContent=label;b.addEventListener('click',action);return b;}
  function pintarBarraOrden(){
    let el=document.getElementById('mc325-orden-borrador');
    if(!borrador||!modoDocente()){el?.remove();return;}
    if(!el){el=document.createElement('aside');el.id='mc325-orden-borrador';el.className='mc325-review-item';el.setAttribute('aria-label','Cambios editoriales pendientes');el.style.cssText='position:fixed;bottom:16px;right:16px;z-index:900;width:min(560px,calc(100% - 32px));box-sizing:border-box;padding:14px;box-shadow:0 6px 24px #0004;max-height:45vh;overflow:auto;';document.body.append(el);}
    const d=borrador;el.replaceChildren();
    const h=document.createElement('strong');h.textContent=(d.enviado?'Cambios enviados a GitHub':'Cambios sin publicar')+' · '+grupoNombre(d);
    const info=document.createElement('p');info.setAttribute('role','status');info.style.margin='8px 0';info.textContent=d.mensaje||(d.ocupado?'Guardando el lote completo…':d.seccion==='articulos'?'Puedes seguir editando, retirando o moviendo elementos de esta unidad. El catálogo público y el texto del lector no cambian hasta desplegar.':'Puedes seguir moviendo elementos del grupo. El catálogo público no cambia hasta desplegar.');
    const actions=document.createElement('div');actions.style.cssText='display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end';
    const backup=botonOrden('Descargar ZIP de respaldo',async()=>{backup.disabled=true;try{await (await editorial()).descargarRespaldo({section:d.seccion,group:d.grupo,action:cambios(d).size?'batch':'order',ids:[...d.ids],original:[...d.original],changes:[...cambios(d).values()]});}catch(e){d.mensaje='No se pudo generar el ZIP: '+e.message;pintarBarraOrden();}finally{backup.disabled=false;}},true);actions.append(backup);
    if(d.enviado){const check=botonOrden('Comprobar publicación',async()=>{check.disabled=true;try{const r=(await (await editorial()).estado()).operaciones[d.enviado];if(r){if(r.estado!=='aplicada'){d.enviado=null;d.mensaje='Operación rechazada: '+(r.motivo||'Recarga y vuelve a preparar los cambios.')+' Se conserva el borrador de esta pestaña. Corrige el lote o descártalo y recarga si cambió el catálogo.';repintarOrden(d.seccion);}else location.reload();}else{d.mensaje='Todavía no se confirman los cambios en la web. Consulta Revisar aportes.';pintarBarraOrden();}}catch(e){d.mensaje='No se pudo comprobar: '+e.message;pintarBarraOrden();}finally{check.disabled=false;}});const a=document.createElement('a');a.href='revision.html';a.className='mc325-context-action secondary';a.textContent='Revisar aportes';actions.append(a,check);}
    else{const cancelar=botonOrden('Descartar cambios',()=>{if(d.ocupado||borrador!==d)return;borrador=null;repintarOrden(d.seccion);},true);const guardar=botonOrden(cambios(d).size?'Guardar y publicar cambios':'Guardar orden',()=>guardarBorrador(d));guardar.disabled=cancelar.disabled=!!d.ocupado;actions.append(cancelar,guardar);}
    const resumen=document.createElement('div');
    if(cambios(d).size){
      const ul=document.createElement('ul');ul.style.margin='6px 0';
      for(const [id,c] of cambios(d)){const li=document.createElement('li');const item=bases.get(d.seccion)?.rows?.find(x=>String(x.id)===id);li.textContent=(c.action==='delete'?'Retirar: ':'Editar: ')+(c.title||item?.titulo||d.labels?.get(id)||id);ul.append(li);}
      resumen.append(ul);
    }
    const deleted=new Set([...cambios(d).values()].filter(c=>c.action==='delete').map(c=>(d.seccion==='articulos'?'articulo:':'')+c.id));
    if(!mismaLista(d.original.filter(i=>!deleted.has(i)),d.ids)){const p=document.createElement('p');p.textContent='También se guardará el nuevo orden del grupo.';resumen.append(p);}
    el.append(h,info,resumen,actions);
  }
  async function guardarBorrador(d){
    if(borrador!==d||d.ocupado||d.enviado||!modoDocente())return;
    if(cambios(d).size&&!confirm('¿Autorizas publicar todas las ediciones y retiradas de este lote en GitHub?'))return;
    d.ocupado=true;d.mensaje='Guardando el lote completo…';repintarOrden(d.seccion);
    try{const a=await editorial();const r=cambios(d).size?await a.guardarLote(d.seccion,d.grupo,d.ids,baseGrupo(d.seccion,d.grupo),[...cambios(d).values()]):await a.guardarOrden(d.seccion,d.grupo,d.ids,baseGrupo(d.seccion,d.grupo));d.enviado=r.id;d.mensaje=r.msg+' La lista es una vista previa hasta confirmar el despliegue.';}
    catch(e){d.mensaje='No se pudo guardar: '+e.message;}
    finally{d.ocupado=false;repintarOrden(d.seccion);}
  }
  function mover(seccion,grupo,ids,id,vecino){
    if(!modoDocente()||!ordenListo(seccion))return;
    if(location.origin!=='https://resistencia-de-materiales-uni.github.io'){alert('Reordena desde la página oficial publicada.');return;}
    if(borrador&&(borrador.seccion!==seccion||borrador.grupo!==grupo)){alert('Guarda o descarta primero el orden de '+grupoNombre(borrador)+'.');return;}
    const actuales=ids.map(String),i=actuales.indexOf(String(id)),j=actuales.indexOf(String(vecino));if(i<0||j<0||i===j)return;
    if(borrador&&!mismaLista(actuales,borrador.ids)){alert('La lista cambió durante la edición. Descarta el orden y vuelve a empezar.');return;}
    if(!borrador)borrador=nuevoBorrador(seccion,grupo,actuales);
    [borrador.ids[i],borrador.ids[j]]=[borrador.ids[j],borrador.ids[i]];borrador.mensaje='';
    if(!cambios(borrador).size&&mismaLista(borrador.original,borrador.ids))borrador=null;
    repintarOrden(seccion);
  }
  window.addEventListener('beforeunload',e=>{if(borrador&&!borrador.enviado){e.preventDefault();e.returnValue='';}});
  new MutationObserver(()=>{if(!esAdmin()&&borrador){const s=borrador.seccion;borrador=null;repintarOrden(s);}else pintarBarraOrden();}).observe(document.documentElement,{attributes:true,attributeFilter:['data-mc325-role','data-mc325-docente']});
  async function gestionarGit(seccion,item,borrar=false,ids=null){
    if(!modoDocente())return;
    if(seccion!=='articulos'||!Array.isArray(ids)){
      if(borrador){alert('Guarda o descarta primero los cambios pendientes.');return;}
      try{await (await editorial()).gestionar(seccion,item,borrar);}catch(err){alert(err.message);}return;
    }
    if(!ordenListo(seccion)){alert('Espera la confirmación del lote anterior o recarga el catálogo.');return;}
    if(location.origin!=='https://resistencia-de-materiales-uni.github.io'){alert('Edita desde la página oficial publicada.');return;}
    const grupo=item.unidad,key='articulo:'+item.id,actuales=ids.map(String),base=bases.get(seccion);
    if(borrador&&(borrador.seccion!==seccion||borrador.grupo!==grupo)){alert('Guarda o descarta primero los cambios de '+grupoNombre(borrador)+'.');return;}
    const legacy=!!item.publicacionId && borrar && String(item.id)==='firebase-'+item.publicacionId;
    if(!actuales.includes(key)||(!legacy&&!base?.rows?.some(x=>String(x.id)===String(item.id)))){alert('El artículo no está en el catálogo de GitHub.');return;}
    const previous=cambios(borrador).get(String(item.id));
    try{await (await editorial()).gestionar(seccion,item,borrar,{base,previous,legacy,canFigure:()=>!borrador&&ordenListo(seccion),add(op){
      if(!modoDocente()||!ordenListo(seccion))throw new Error('modo de edición desactivado o lote enviado.');
      if(borrador&&(borrador.seccion!==seccion||borrador.grupo!==grupo||!mismaLista(borrador.ids,actuales)))throw new Error('La lista cambió. Vuelve a abrir el editor.');
      if(!borrador)borrador=nuevoBorrador(seccion,grupo,actuales);
      if(cambios(borrador).size>=12&&!cambios(borrador).has(String(item.id)))throw new Error('Máximo 12 ediciones o retiradas por lote.');
      borrador.changes.set(String(item.id),op);
      (borrador.labels??=new Map()).set(String(item.id),item.titulo);
      if(op.action==='delete')borrador.ids=borrador.ids.filter(x=>x!==key);
      borrador.mensaje='';repintarOrden(seccion);
    }});}catch(err){alert(err.message);}
  }
  async function gestionar(item,borrar=false){
    if(!modoDocente())return;if(borrador){alert('Guarda o descarta el orden pendiente y confirma su publicación antes de editar o retirar material.');return;}document.getElementById('mc325-publicacion-modal')?.remove();
    const modal=document.createElement('div');modal.id='mc325-publicacion-modal';modal.className='mc325-contrib-modal';
    modal.innerHTML=`<div class="mc325-contrib-card" role="dialog" aria-modal="true" aria-labelledby="mc325-pub-title" style="max-width:850px"><h2 id="mc325-pub-title">${borrar?'Eliminar publicación':'Editar publicación'}</h2><p data-status role="status">Cargando contenido…</p><div data-editor></div><button type="button" class="mc325-context-action secondary" data-cancel>Cancelar</button></div>`;
    document.body.append(modal);const status=modal.querySelector('[data-status]'),editor=modal.querySelector('[data-editor]'),cancel=modal.querySelector('[data-cancel]');cancel.onclick=()=>modal.remove();
    try{const a=await api(),d=await a.cargarGestion(item.publicacionId);if(!modal.isConnected||!modoDocente())return;status.textContent=borrar?'Se retirará el material del catálogo para todos los usuarios. Esta operación es definitiva.':'Los cambios se publicarán directamente en Firebase. El autor original se conserva.';
      if(borrar){const b=document.createElement('button');b.className='mc325-context-action';b.textContent='Eliminar definitivamente';editor.append(b);b.onclick=async()=>{if(!modoDocente())return;b.disabled=cancel.disabled=true;try{await a.eliminarPublicacion(item.publicacionId,d.version);modal.remove();}catch(e){status.textContent=e.message;b.disabled=cancel.disabled=false;}};return;}
      editor.innerHTML=`<form><label>Título<input name="title" required minlength="3" maxlength="100" value="${esc(d.title)}"></label><label>Unidad<select name="unit">${unidades.map((id,i)=>`<option value="${id}" ${id===d.unit?'selected':''}>Unidad ${i+1} · ${nombres[i]}</option>`).join('')}</select></label>${d.section==='examenes'?`<label>Tipo<select name="examType">${[['pc','Práctica calificada'],['parcial','Parcial'],['final','Final'],['sustitutorio','Sustitutorio']].map(([v,t])=>`<option value="${v}" ${d.examType===v?'selected':''}>${t}</option>`).join('')}</select></label><label>Número de PC<select name="examPc">${[1,2,3,4].map(n=>`<option ${d.examPc===n?'selected':''}>${n}</option>`).join('')}</select></label><label>Ciclo<input name="examCycle" required pattern="[0-9]{4}-[12]" value="${esc(d.examCycle)}"></label>`:''}<label>Contenido Markdown / LaTeX / TikZ<textarea name="markdown" rows="16" required maxlength="60000" spellcheck="false" style="min-height:300px"></textarea></label><label>Reemplazar contenido desde archivo (opcional)<input type="file" accept=".md,.txt" name="file"></label><button type="submit" class="mc325-context-action">Guardar y publicar cambios</button></form>`;
      const form=editor.querySelector('form');form.elements.markdown.value=d.markdown;
      form.elements.file.onchange=async()=>{const f=form.elements.file.files[0];if(!f)return;try{if(!/\.(md|txt)$/i.test(f.name)||f.size>60000)throw new Error('Selecciona un .md o .txt de hasta 60 KB.');const md=await f.text();a.validarMarkdown(md);form.elements.markdown.value=md;status.textContent='Archivo cargado en el editor.';}catch(e){status.textContent=e.message;}finally{form.elements.file.value='';}};
      form.onsubmit=async ev=>{ev.preventDefault();if(!modoDocente())return;const x=new FormData(form),btn=form.querySelector('[type=submit]');btn.disabled=cancel.disabled=true;try{const title=String(x.get('title')).trim();if(title.length<3)throw new Error('Título demasiado corto.');await a.editarPublicacion(item.publicacionId,d.version,{title,unit:x.get('unit'),markdown:x.get('markdown'),examType:x.get('examType'),examPc:Number(x.get('examPc')),examCycle:x.get('examCycle')});modal.remove();}catch(e){status.textContent=e.message;btn.disabled=cancel.disabled=false;}};
    }catch(e){status.textContent='No se pudo abrir: '+e.message;}
  }
  // TikZ de terceros se procesa dentro de un iframe de origen opaco, sin acceso
  // a Firebase, cookies ni DOM de la página. Nunca se importa su SVG al padre.
  function tikz(contenedor,codigo){
    if(typeof codigo!=='string'||!codigo.trim()||codigo.length>20000)return;
    const nonce=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
    const fuente=JSON.stringify(codigo).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
    const frame=document.createElement('iframe');frame.title='Figura TikZ';frame.setAttribute('sandbox','allow-scripts');frame.referrerPolicy='no-referrer';frame.style.cssText='display:block;width:100%;height:220px;border:0;margin:0 auto;background:white;border-radius:4px;';
    const aviso=document.createElement('small');aviso.textContent='Generando figura TikZ…';contenedor.replaceChildren(aviso,frame);
    const recibir=e=>{if(e.source!==frame.contentWindow||e.data?.mc325Tikz!==nonce)return;if(e.data.error){aviso.textContent='No se pudo renderizar esta figura TikZ.';return;}if(Number.isFinite(e.data.height)){frame.style.height=Math.max(40,Math.min(1600,Math.ceil(e.data.height)+12))+'px';aviso.remove();}};
    window.addEventListener('message',recibir);const watcher=new MutationObserver(()=>{if(!frame.isConnected){window.removeEventListener('message',recibir);watcher.disconnect();clearTimeout(timer);}});watcher.observe(document.body,{childList:true,subtree:true});
    const timer=setTimeout(()=>{if(aviso.isConnected){aviso.textContent='La figura no terminó de renderizarse. Comprueba la sintaxis TikZ y la conexión.';frame.remove();}},90000);
    frame.srcdoc=`<!doctype html><html><head><meta charset="utf-8"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-${nonce}' https://tikzjax.com 'unsafe-eval' 'wasm-unsafe-eval'; connect-src https://tikzjax.com; style-src 'unsafe-inline' https://tikzjax.com; font-src https://tikzjax.com data:; img-src data: blob:; worker-src blob: https://tikzjax.com; base-uri 'none'; form-action 'none'"><link rel="stylesheet" href="https://tikzjax.com/v1/fonts.css"><style>html,body{margin:0;padding:0;background:white}body{text-align:center}svg{max-width:100%;height:auto;display:block;margin:auto}body>div{max-width:100%;height:auto!important;margin:auto}</style></head><body><script nonce="${nonce}">const s=document.createElement('script');s.type='text/tikz';s.textContent=${fuente};document.body.append(s);const token=${JSON.stringify(nonce)};function size(){const svg=document.querySelector('svg');if(svg){parent.postMessage({mc325Tikz:token,height:Math.max(svg.getBoundingClientRect().bottom,document.body.getBoundingClientRect().height)},'*');}}new MutationObserver(size).observe(document.body,{childList:true,subtree:true,attributes:true});new ResizeObserver(size).observe(document.body);const engine=document.createElement('script');engine.src='https://tikzjax.com/v1/tikzjax.js';window.addEventListener('unhandledrejection',()=>parent.postMessage({mc325Tikz:token,error:true},'*'));engine.onerror=()=>parent.postMessage({mc325Tikz:token,error:true},'*');document.head.append(engine);</script></body></html>`;
  }
  window.MC325Publicaciones={modoDocente,establecerModo,prioridad,ordenListo,observarOrden,mover,gestionar,gestionarGit,tikz,vigente,ordenEnGit,previsualizarArticulos,
    observar(seccion,callback){return new Promise(resolve=>{let stop=null,finished=false;const terminar=()=>{if(!finished){finished=true;clearTimeout(timer);resolve();}};const timer=setTimeout(()=>{informar(new Error('Tiempo de conexión agotado'));terminar();},4500);api().then(a=>a.observarPublicaciones(seccion,items=>{document.getElementById('mc325-publicaciones-aviso')?.remove();meta.then(ok=>{try{callback(ok?items.filter(vigente):[]);}finally{terminar();}});},err=>{informar(err);terminar();})).then(fn=>{stop=fn;window.addEventListener('pagehide',e=>{if(!e.persisted)stop?.();});}).catch(err=>{informar(err);terminar();});});},
    async leer(item){const a=await api();return a.prepararMarkdownCloud(await a.leerPublicacion(item));}
  };
})();
