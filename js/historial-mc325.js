/* C.5: un solo diálogo de historial para los tres catálogos. */
(function(){
  'use strict';
  if(window.MC325Historial)return;
  const repo='https://github.com/resistencia-de-materiales-uni/resistencia-de-materiales-uni.github.io';
  const validId=/^[A-Za-z0-9_-]{1,100}$/,validCommit=/^[0-9a-f]{40}$/,validHash=/^[0-9a-f]{64}$/;
  const ok=()=>document.documentElement.dataset.mc325Role==='admin'&&document.documentElement.dataset.mc325Docente==='true';
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;};
  const button=(text,fn,secondary=false)=>{const b=el('button',text,'mc325-context-action'+(secondary?' secondary':''));b.type='button';b.onclick=fn;return b;};
  let dialog=null,busy=false,request=0;
  function markup(section,id,title,type){
    if(!['articulos','ejercicios','examenes'].includes(section)||!validId.test(String(id)))return '';
    const kind=section==='articulos'&&type==='documento'?'documentos':section;
    return `<button type="button" class="mc325-historial-btn" data-historial-kind="${kind}" data-historial-id="${esc(id)}" data-historial-title="${esc(title||'')}"><i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i> Historial</button>`;
  }
  function link(text,url){const a=el('a',text,'mc325-context-action secondary');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
  function fileUrl(commit,path){if(!validCommit.test(commit)||typeof path!=='string'||path.split('/').some(p=>!p||p==='.'||p==='..')||/[\\\x00-\x1f]/.test(path))return null;return repo+'/blob/'+commit+'/'+path.split('/').map(encodeURIComponent).join('/');}
  function open(kind,id,title){
    if(!ok()||busy||!['articulos','documentos','ejercicios','examenes'].includes(kind)||!validId.test(id))return;
    if(!dialog){dialog=el('dialog',null,'mc325-correccion-dialog mc325-historial-dialog');dialog.setAttribute('aria-labelledby','mc325-historial-titulo');document.body.append(dialog);dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault();});dialog.addEventListener('close',()=>{request++;dialog.replaceChildren();});}
    const gen=++request,head=el('header',null,'mc325-correccion-head'),h=el('h2','Historial de versiones');h.id='mc325-historial-titulo';const close=button('Cerrar',()=>{if(!busy)dialog.close();},true);head.append(h,close);const body=el('div',null,'mc325-correccion-body');dialog.replaceChildren(head,body);if(!dialog.open)dialog.showModal();
    body.append(el('h3',title),el('p','Consulta las versiones registradas en GitHub. Una restauración crea una nueva publicación del material; no deshace otros cambios ni borra el historial.'),el('p','Cargando historial…'));
    (async()=>{try{
      const resp=await fetch(new URL('data/historial-materiales.json',document.baseURI),{cache:'no-store'});if(!resp.ok)throw Error('El índice se genera durante el despliegue de GitHub Pages. Comprueba que terminó la publicación.');const data=await resp.json();if(gen!==request||!dialog.open||!ok())return;
      body.lastElementChild.remove();const item=data.schema===1&&data.materials?.[kind]&&Object.hasOwn(data.materials[kind],id)?data.materials[kind][id]:null;
      if(!item||!Array.isArray(item.versions)||!validHash.test(item.base)){body.append(el('p','No hay historial para este material. Solo se incluyen registros publicados en GitHub y formatos compatibles.'));return;}
      const list=el('div',null,'mc325-historial-list');const status=el('p');status.setAttribute('role','status');body.append(list,status);const labels={ruta:'Archivo principal',enunciadoRuta:'Imagen del enunciado',enunciadoPdfRuta:'PDF del enunciado',solucionPdfRuta:'PDF de solución'};
      item.versions.slice(0,20).forEach((v,i)=>{if(!validCommit.test(v.commit))return;const card=el('article',null,'mc325-historial-version');card.append(el('h4',i===0?'Versión vigente':'Versión anterior '+i),el('p',String(v.title||title)));const date=new Date(v.date);card.append(el('p',(Number.isNaN(date.getTime())?'Fecha no disponible':date.toLocaleString('es-PE',{timeZone:'America/Lima',dateStyle:'medium',timeStyle:'short'}))+' · '+v.commit.slice(0,8),'mc325-historial-meta'));const links=el('div',null,'mc325-historial-actions');for(const [k,f] of Object.entries(v.files||{})){const url=fileUrl(v.commit,f?.path);if(url)links.append(link(labels[k]||'Consultar archivo',url));}links.append(link('Ver registro en GitHub',fileUrl(v.commit,'data/'+kind+'.json')));card.append(links);
        if(i>0)card.append(button('Restaurar esta versión',async()=>{if(busy||!ok())return;if(!confirm('¿Restaurar esta versión de «'+title+'»? Se recuperarán el contenido y los enunciados de esta versión, manteniendo el orden, autor y clasificación actuales. Guarda o descarta antes tus borradores pendientes.'))return;busy=true;close.disabled=true;list.querySelectorAll('button').forEach(x=>x.disabled=true);status.textContent='Enviando referencia de restauración…';try{const api=await import('./editorial-github.js?v=20261208-c5');const r=await api.restaurarVersion(kind,id,item.base,v.commit);status.textContent=r.msg+' ID de operación: '+r.id+'. Comprueba el resultado en Revisar aportes.';body.append(link('Revisar aportes',new URL('revision.html',document.baseURI).href));}catch(e){status.textContent='No se pudo enviar: '+e.message;list.querySelectorAll('button').forEach(x=>x.disabled=false);}finally{busy=false;close.disabled=false;}}));list.append(card);});
      if(item.versions.length===1)body.append(el('p','Este material solo tiene una versión registrada.'));
    }catch(e){if(gen===request&&dialog.open)body.lastElementChild.textContent='No se pudo consultar el historial: '+e.message;}})();
  }
  document.addEventListener('click',e=>{const b=e.target.closest('[data-historial-kind]');if(!b)return;e.preventDefault();e.stopPropagation();open(b.dataset.historialKind,b.dataset.historialId,b.dataset.historialTitle);});
  new MutationObserver(()=>{if(dialog?.open&&!busy&&!ok())dialog.close();}).observe(document.documentElement,{attributes:true,attributeFilter:['data-mc325-role','data-mc325-docente']});
  window.MC325Historial={markup};
})();
