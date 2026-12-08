/* MC325 · Recursos Adicionales: catálogo público y publicación editorial autorizada. */
(() => {
  'use strict';
  const DRAFT_KEY = 'mc325_recursos_borrador_v1';
  const CATEGORIES = Object.freeze({
    bibliografia: { title: 'Bibliografía Recomendada', icon: 'fa-solid fa-book-open', singular: 'referencia', action: 'Consultar', types: ['Libro','Referencia','Artículo','Manual'] },
    enlaces: { title: 'Enlaces de Interés', icon: 'fa-solid fa-link', singular: 'enlace', action: 'Abrir', types: ['Web','Video','Herramienta'] },
    software: { title: 'Software Útil', icon: 'fa-solid fa-gear', singular: 'programa', action: 'Sitio oficial', types: ['Software','Herramienta','Guía'] }
  });
  const CATEGORY_IDS = Object.keys(CATEGORIES);
  const INITIAL_VISIBLE = 3;
  // Estado visual de cada sección. No se almacena en los JSON ni altera el orden.
  const expandedSections = Object.fromEntries(CATEGORY_IDS.map(id => [id, false]));
  const $ = id => document.getElementById(id);
  const clone = x => JSON.parse(JSON.stringify(x));
  let published = [], items = [], baseHash = '', conflict = false, loadError = '', admin = false, editingId = null;
  let baseSHA='', queuedId='', busy=false;
  let bibPublished=[], bibItems=[], bibRevision=0, bibReady=false, bibBusy=false, bibEpoch=0, bibRole='';
  const member=()=>['student','admin'].includes(document.documentElement.dataset.mc325Role);
  const bibPending=()=>JSON.stringify(bibItems)!==JSON.stringify(bibPublished);
  const bibEditable=()=>admin&&esAdmin()&&bibReady&&!bibBusy;
  const canEdit=id=>id==='bibliografia'?bibEditable():editable();
  const listFor=id=>id==='bibliografia'?bibItems:items;
  const bibStatus=t=>{if($('bibliografia-estado'))$('bibliografia-estado').textContent=t;};
  const bibApi=()=>import('./bibliografia-firebase.js?v=1');
  const publicRows=rows=>rows.map(a=>a.categoria==='bibliografia'?{...a,url:''}:a);
  // Preserve public catalog order and keep private entries out of all legacy exports.
  function sanitizeDraft(rows){const refs=new Map(published.filter(a=>a.categoria==='bibliografia').map(a=>[a.id,a]));const out=[];for(const a of rows){if(a.categoria!=='bibliografia'&&!refs.has(a.id))out.push(a);else if(refs.has(a.id)){out.push(refs.get(a.id));refs.delete(a.id);}}return [...out,...refs.values()];}
  async function loadBib(){
    const role=document.documentElement.dataset.mc325Role||'public';
    if(role===bibRole)return;
    bibRole=role;const epoch=++bibEpoch;
    bibReady=false;bibBusy=false;bibRevision=0;
    bibPublished=publicRows(published).filter(a=>a.categoria==='bibliografia');bibItems=clone(bibPublished);
    if($('form-recurso'))resetForm();
    render();
    try{
      const api=await bibApi();const result=await api.leerBibliografia(member());
      if(epoch!==bibEpoch)return;
      if(result){const rows=normalize(result.recursos);if(rows.some(a=>a.categoria!=='bibliografia'))throw new Error('Bibliografía inválida.');bibPublished=member()?rows:publicRows(rows);bibRevision=result.revision;}
      bibItems=clone(bibPublished);bibReady=true;
      bibStatus(bibRevision?'Bibliografía UNI cargada.':'Bibliografía sin inicializar. Importa la copia original antes de guardar.');
    }catch(e){if(epoch!==bibEpoch)return;bibStatus('No se pudo cargar la bibliografía. Recarga la página.');}
    if(epoch===bibEpoch)render();
  }
  async function saveBib(){
    if(!bibEditable()||!bibPending()||!confirm('¿Guardar la bibliografía UNI en Firebase?'))return;
    const epoch=bibEpoch,rows=clone(bibItems),base=bibRevision;bibBusy=true;render();bibStatus('Guardando bibliografía…');
    try{const api=await bibApi();if(epoch!==bibEpoch||!esAdmin())return;const revision=await api.guardarBibliografia(rows,base);if(epoch!==bibEpoch)return;bibRevision=revision;bibPublished=rows;bibStatus('Bibliografía guardada. Los enlaces son exclusivos del acceso UNI.');}
    catch(e){if(epoch===bibEpoch)bibStatus('No se pudo guardar: '+e.message);}
    finally{if(epoch===bibEpoch){bibBusy=false;render();}}
  }
  async function importBib(e){
    const file=e.target.files?.[0];e.target.value='';if(!file||!bibEditable()||bibRevision!==0)return;
    const epoch=bibEpoch;
    try{if(file.size>1000000)throw new Error('JSON demasiado grande.');const rows=normalize(JSON.parse(await file.text())).filter(a=>a.categoria==='bibliografia');if(epoch!==bibEpoch||!bibEditable()||bibRevision!==0)return;if(!rows.length||!rows.some(a=>a.url))throw new Error('La copia debe contener los enlaces bibliográficos originales.');bibItems=rows;bibStatus('Bibliografía importada. Presiona Guardar bibliografía UNI.');render();}catch(e){bibStatus(e.message);}
  }
  const esAdmin=()=>document.documentElement.dataset.mc325Role==='admin';
  const editable=()=>admin&&esAdmin()&&!busy&&!queuedId;
  let resolveReady;
  const ready = new Promise(resolve => { resolveReady = resolve; });

  function safeUrl(value) {
    const s = String(value || '').trim();
    if (!s) return '';
    try {
      const u = new URL(s);
      return ['http:', 'https:'].includes(u.protocol)&&!u.username&&!u.password&&s.length<=2048 ? s : '';
    } catch { return ''; }
  }
  function normalize(data) {
    const list = Array.isArray(data) ? data : data && Array.isArray(data.recursos) ? data.recursos : null;
    if (!list) throw new Error('data/recursos.json no contiene la lista "recursos".');
    const ids = new Set();
    return list.map((a, index) => {
      if (!a || !CATEGORIES[a.categoria]) throw new Error('Categoría inválida en el recurso ' + (index + 1));
      const id = String(a.id || '').trim();
      if (!id || ids.has(id)) throw new Error('ID vacío o duplicado en el recurso ' + (index + 1));
      ids.add(id);
      return {
        id,
        categoria: a.categoria,
        tipo: String(a.tipo || CATEGORIES[a.categoria].types[0]).trim().slice(0,40),
        titulo: String(a.titulo || '').trim().slice(0,180),
        descripcion: String(a.descripcion || '').trim().slice(0,350),
        url: safeUrl(a.url)
      };
    });
  }
  // La comparación conserva el orden de los registros, incluso si solo se cambian las flechas.
  const serialize = x => JSON.stringify(x);
  function hash(text) {
    let h = 2166136261;
    for (let i=0; i<text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h,16777619); }
    return (h>>>0).toString(16);
  }
  const hashItems = list => hash(serialize(list));
  const pending = () => serialize(items) !== serialize(published);
  function message(text, kind='info') {
    const e = $('recursos-estado');
    if (!e) return;
    e.textContent = text;
    e.className = 'recursos-estado ' + kind;
    e.hidden = !text;
  }
  function persist() {
    if (!pending()) {
      localStorage.removeItem(DRAFT_KEY);
      conflict = false;
      message('Los recursos coinciden con la versión publicada.', 'info');
    } else {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({baseHash, recursos: items}));
      message(conflict ? 'Tus borradores están guardados, pero el catálogo publicado cambió. Descarta el borrador desactualizado antes de publicar.' : 'Borrador guardado solo en este navegador. Para publicarlo para todos, utiliza «Publicar cambios en GitHub».', conflict ? 'error' : 'ok');
    }
    render();
  }
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  function smallButton(label, icon, click, disable=false) {
    const b = el('button','recursos-icon-action');
    b.type='button'; b.title = label; b.setAttribute('aria-label',label); b.disabled=disable;
    const i=el('i',icon); i.setAttribute('aria-hidden','true'); b.appendChild(i);
    b.addEventListener('click',click);
    return b;
  }
  function iconClass(a) {
    if (a.categoria === 'bibliografia') return a.tipo==='Referencia' || a.tipo==='Artículo' ? 'fa-solid fa-book-bookmark' : 'fa-solid fa-book';
    if (a.categoria === 'enlaces') return a.tipo==='Video' ? 'fa-solid fa-play' : a.tipo==='Herramienta' ? 'fa-solid fa-calculator' : 'fa-solid fa-link';
    return a.titulo.toLowerCase().includes('ansys') ? 'fa-solid fa-cubes' : 'fa-solid fa-laptop-code';
  }
  function render() {
    for (const id of CATEGORY_IDS) {
      const box = $('lista-recursos-' + id);
      if (!box) continue;
      box.replaceChildren();
      const group = (id==='bibliografia'?(admin&&esAdmin()?bibItems:bibPublished):(admin&&esAdmin()?items:published)).filter(x=>x.categoria===id);
      $('contador-recursos-' + id).textContent = group.length + ' ' + (group.length===1 ? CATEGORIES[id].singular : CATEGORIES[id].singular + 's');
      if (!group.length) { box.appendChild(el('p','recursos-vacio','Todavía no hay recursos en esta sección.')); continue; }
      group.forEach((a,i) => {
        const row = el('div','exam-row recursos-fila'); row.dataset.busquedaRecurso=String(a.id); if(new URLSearchParams(location.search).get('recurso')===String(a.id))row.style.outline='2px solid #b15a4c';
        row.hidden = i >= INITIAL_VISIBLE && !expandedSections[id];
        const labelWrap = el('div','col-examen');
        const iconAndText = el('div','file-icon-text');
        const iconBox = el('div','icon-box-resource border-red');
        const icon = el('i',iconClass(a)); icon.setAttribute('aria-hidden','true'); iconBox.appendChild(icon);
        const detail = el('div','file-details');
        detail.appendChild(el('h4','',a.titulo));
        detail.appendChild(el('p','',a.descripcion));
        iconAndText.append(iconBox,detail); labelWrap.appendChild(iconAndText);
        const type = el('div','col-tipo'); type.appendChild(el('span','tag tag-resource',a.tipo));
        // La bibliografía pública es una lista de referencias, sin acciones de consulta.
        if (id === 'bibliografia' && !member()) {
          row.classList.add('recursos-bibliografia-publica');
          row.append(labelWrap,type); box.appendChild(row);
          return;
        }
        const actions = el('div','col-archivos recursos-acciones');
        if (admin&&esAdmin()) {
          const adminActions = el('div','recursos-gestion-fila');
          adminActions.append(
            smallButton('Subir «'+a.titulo+'»', 'fa-solid fa-arrow-up',()=>move(a.id,-1,id), i===0||!canEdit(id)),
            smallButton('Bajar «'+a.titulo+'»', 'fa-solid fa-arrow-down',()=>move(a.id,1,id), i===group.length-1||!canEdit(id)),
            smallButton('Editar «'+a.titulo+'»', 'fa-solid fa-pen',()=>edit(a.id,id),!canEdit(id)),
            smallButton('Eliminar «'+a.titulo+'»', 'fa-solid fa-trash',()=>remove(a.id,id),!canEdit(id))
          );
          actions.appendChild(adminActions);
        }
        if (a.url) {
          const link = el('a','btn-solid recursos-abrir',CATEGORIES[id].action);
          link.href=a.url; link.target='_blank'; link.rel='noopener noreferrer';
          link.title='Abrir recurso externo en otra pestaña';
          actions.appendChild(link);
        } else {
          const pending = el('span','recursos-sin-enlace',id==='bibliografia'&&!bibReady?'Acceso UNI no disponible':'Enlace pendiente');
          pending.title='El docente todavía no ha agregado la dirección del recurso';
          actions.appendChild(pending);
        }
        row.append(labelWrap,type,actions); box.appendChild(row);
      });
      if (group.length > INITIAL_VISIBLE) {
        const footer = el('div','recursos-expandir-contenedor');
        const toggle = el('button','recursos-expandir-boton');
        toggle.type = 'button';
        toggle.setAttribute('aria-controls',box.id);
        const icon = el('i');
        icon.setAttribute('aria-hidden','true');
        const label = el('span');
        function updateExpanded() {
          const expanded = expandedSections[id];
          box.querySelectorAll('.recursos-fila').forEach((row, index) => {
            row.hidden = index >= INITIAL_VISIBLE && !expanded;
          });
          toggle.setAttribute('aria-expanded',String(expanded));
          toggle.setAttribute('aria-label',expanded
            ? 'Mostrar solo los primeros tres recursos de '+CATEGORIES[id].title
            : 'Ver todos los '+group.length+' recursos de '+CATEGORIES[id].title);
          icon.className = expanded ? 'fa-solid fa-chevron-up' : 'fa-solid fa-chevron-down';
          label.textContent = expanded ? 'Mostrar menos' : 'Ver todos ('+group.length+')';
        }
        toggle.append(label,icon);
        toggle.addEventListener('click',() => {
          expandedSections[id] = !expandedSections[id];
          updateExpanded();
        });
        footer.appendChild(toggle);
        box.appendChild(footer);
        updateExpanded();
      }
    }
    const panel = $('recursos-admin');
    if (panel) panel.hidden = !admin;
    const adminButton = $('btn-modo-docente-recursos');
    if (adminButton) {
      adminButton.innerHTML = '<i class="fa-solid fa-' + (admin?'unlock':'lock') + '"></i> ' + (admin?'Cerrar gestión':'Gestionar recursos');
      adminButton.setAttribute('aria-pressed',String(admin));
    }
    const publish = $('recursos-publicacion');
    if (publish) publish.hidden = !admin;
    const discard = $('recursos-descartar');
    if (discard) discard.disabled = !pending()||busy||!!queuedId;
    if($('recursos-publicar')) $('recursos-publicar').disabled=!editable()||!pending()||conflict;
    if($('recursos-submit')) $('recursos-submit').disabled=!canEdit($('recurso-categoria').value);
    if($('bibliografia-publicacion'))$('bibliografia-publicacion').hidden=!admin||!esAdmin();
    if($('bibliografia-importar-label'))$('bibliografia-importar-label').hidden=!bibEditable()||bibRevision!==0;
    if($('bibliografia-publicar'))$('bibliografia-publicar').disabled=!bibEditable()||!bibPending();
    if($('bibliografia-descartar'))$('bibliografia-descartar').disabled=!bibEditable()||!bibPending();
  }
  function move(id,delta,category) {
    if (!canEdit(category)) return;
    const list=listFor(category);
    const record = list.find(x=>x.id===id);
    if (!record) return;
    const same = list.filter(x=>x.categoria===record.categoria);
    const at = same.findIndex(x=>x.id===id), swap=same[at+delta];
    if (!swap) return;
    const i = list.findIndex(x=>x.id===id), j=list.findIndex(x=>x.id===swap.id);
    [list[i],list[j]] = [list[j],list[i]];
    if(category==='bibliografia'){bibStatus('Cambios sin guardar.');render();}else persist();
  }
  function resetForm() {
    editingId=null;
    $('form-recurso').reset();
    for(const o of $('recurso-categoria').options)o.disabled=false;
    $('recurso-categoria').value='bibliografia';
    typesForCategory();
    $('recursos-form-title').textContent='Añadir recurso';
    $('recursos-submit').textContent='Guardar recurso (borrador)';
    $('recursos-cancelar').hidden=true;
  }
  function typesForCategory(preferred) {
    const id = $('recurso-categoria').value;
    const select = $('recurso-tipo'); select.replaceChildren();
    (CATEGORIES[id] || CATEGORIES.bibliografia).types.forEach(t=> {
      const o=el('option','',t); o.value=t; select.appendChild(o);
    });
    if (preferred && [...select.options].some(o=>o.value===preferred)) select.value=preferred;
  }
  function edit(id,category) {
    if (!canEdit(category)) return;
    const r=listFor(category).find(x=>x.id===id); if(!r)return;
    resetForm(); editingId=r.id;
    $('recurso-categoria').value=r.categoria; typesForCategory(r.tipo);
    for(const o of $('recurso-categoria').options)o.disabled=(o.value==='bibliografia')!==(category==='bibliografia');render();
    $('recurso-titulo').value=r.titulo;
    $('recurso-descripcion').value=r.descripcion;
    $('recurso-url').value=r.url;
    $('recursos-form-title').textContent='Editar recurso existente';
    $('recursos-submit').textContent='Guardar cambios';
    $('recursos-cancelar').hidden=false;
    $('recursos-editor').open=true;
    $('recursos-editor').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function remove(id,category) {
    if (!canEdit(category)) return;
    const r=listFor(category).find(x=>x.id===id);
    if (!r || !confirm('¿Eliminar «'+r.titulo+'» de la página? El cambio quedará pendiente de publicación.')) return;
    if(category==='bibliografia')bibItems=bibItems.filter(x=>x.id!==id);else items=items.filter(x=>x.id!==id);
    if (editingId===id) resetForm();
    if(category==='bibliografia'){bibStatus('Cambios sin guardar.');render();}else persist();
  }
  function submit(e) {
    e.preventDefault();
    const category=$('recurso-categoria').value, type=$('recurso-tipo').value;
    if(!canEdit(category))return;const list=listFor(category);
    if(editingId&&!list.some(x=>x.id===editingId)){alert('Para cambiar entre bibliografía privada y recursos públicos, crea un registro nuevo.');return;}
    const title=$('recurso-titulo').value.trim(), description=$('recurso-descripcion').value.trim();
    const rawUrl=$('recurso-url').value.trim(), url=safeUrl(rawUrl);
    if (!CATEGORIES[category] || !title || !type || (rawUrl && !url) || /[\x00-\x1f]/.test(title+description)) {
      alert('Revisa los datos. La dirección debe empezar por https:// o http://.'); return;
    }
    if (!rawUrl && (!editingId||list.find(x=>x.id===editingId)?.url)) {
      alert('Para añadir un recurso nuevo debes proporcionar su enlace. Los ejemplos antiguos sin enlace se pueden completar desde Editar.'); return;
    }
    if (editingId) {
      const index=list.findIndex(x=>x.id===editingId); if (index<0)return;
      const existing=list[index];
      const updated={...existing,categoria:category,tipo:type,titulo:title,descripcion:description,url};
      if (existing.categoria!==category) { list.splice(index,1);list.push(updated); }
      else list[index]=updated;
    } else {
      let id;
      do { id='recurso-'+(typeof crypto!=='undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now()+'-'+Math.random().toString(36).slice(2)); }
      while(list.some(x=>x.id===id));
      list.push({id,categoria:category,tipo:type,titulo:title,descripcion:description,url});
    }
    expandedSections[category] = true;
    resetForm();$('recursos-editor').open=false;
    if(category==='bibliografia'){bibStatus('Cambios sin guardar.');render();}else persist();
  }
  function discard() {
    if (!editable() || !pending()) return;
    if (!confirm('¿Descartar todos los cambios locales de Recursos y recuperar la versión publicada en este navegador?'))return;
    localStorage.removeItem(DRAFT_KEY);
    conflict=false;items=clone(published);resetForm();render();
    message('Se restauró la versión publicada de Recursos.', 'info');
  }
  function exportState() {
    return {
      current: {version:1,recursos:clone(items)},
      published: {version:1,recursos:clone(published)},
      pending: pending(), conflict, error: loadError, baseHash,
      publishedHash:hashItems(published)
    };
  }
  async function verifyLatest() {
    if(queuedId)throw new Error('Existe una publicación automática pendiente. Espera su resolución antes de exportar.');
    const response=await fetch('data/recursos.json?revision='+Date.now(),{cache:'no-store'});
    if(!response.ok)throw new Error('No se pudo comprobar data/recursos.json (HTTP '+response.status+').');
    const now=publicRows(normalize(await response.json()));
    if (hashItems(now)!==baseHash) throw new Error('El catálogo del repositorio cambió desde que creaste el borrador. Actualiza y concilia los cambios antes de publicar.');
    if (conflict) throw new Error('El borrador se generó a partir de una versión anterior del catálogo. Debes conciliarlo antes de exportar.');
    if (!pending()) throw new Error('No hay cambios pendientes.');
    return {version:1,recursos:clone(items)};
  }
  async function publicar(){
    if(!editable()||conflict||!pending())return;
    if(!confirm('¿Publicar los cambios de Recursos Adicionales para todos los usuarios?'))return;
    busy=true;render();message('Enviando cambios a GitHub…');
    try{
      const data=await verifyLatest();
      const api=await import('./editorial-github.js?v=20261207-gestion1');
      const result=await api.publicarRecursos(data.recursos,baseSHA);
      queuedId=result.id;
      localStorage.setItem(DRAFT_KEY,JSON.stringify({baseHash,recursos:items,queuedId}));
      message(result.msg+' Recarga después del despliegue.','ok');
    }catch(e){message('No se pudo completar la solicitud: '+e.message+' Consulta Revisar aportes antes de reintentar.','error');}
    finally{busy=false;render();}
  }
  window.MC325Recursos = {ready,getState:exportState,verifyLatest};
  async function boot() {
    try {
      const response=await fetch('data/recursos.json',{cache:'no-store'});
      if(!response.ok)throw new Error('No se pudo cargar data/recursos.json (HTTP '+response.status+').');
      const raw=await response.arrayBuffer();
      published=publicRows(normalize(JSON.parse(new TextDecoder().decode(raw))));
      if(globalThis.crypto?.subtle)baseSHA=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',raw)),v=>v.toString(16).padStart(2,'0')).join('');
      items=clone(published);baseHash=hashItems(published);bibPublished=published.filter(a=>a.categoria==='bibliografia');bibItems=clone(bibPublished);
      try {
        const draft=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null');
        if(draft && Array.isArray(draft.recursos)) {
          items=sanitizeDraft(publicRows(normalize(draft.recursos)));
          localStorage.setItem(DRAFT_KEY,JSON.stringify({...draft,recursos:items}));
          conflict=draft.baseHash!==baseHash;queuedId=typeof draft.queuedId==='string'?draft.queuedId:'';
          if(!pending()){queuedId='';conflict=false;}
          if(queuedId){try{const rr=await fetch('data/gestion-github.json',{cache:'no-store'});if(rr.ok){const receipt=(await rr.json()).operaciones?.[queuedId];if(receipt?.estado==='rechazada'){queuedId='';localStorage.setItem(DRAFT_KEY,JSON.stringify({baseHash:draft.baseHash,recursos:items}));}else if(receipt?.estado==='aplicada'){queuedId='';items=clone(published);conflict=false;localStorage.removeItem(DRAFT_KEY);}}}catch(_){}}
          if (pending()&&queuedId) message('Publicación en cola. Consulta Revisar aportes y recarga después del despliegue.','info');
          else if (pending()) message(conflict?'Se detectó un borrador creado sobre una versión anterior. Conserva una copia y concilia los datos antes de publicar.':'Hay cambios guardados como borrador local en este navegador.',conflict?'error':'ok');
          else localStorage.removeItem(DRAFT_KEY);
        }
      } catch(e) { message('No se pudo recuperar el borrador local: '+e.message,'error'); }
      if ($('btn-modo-docente-recursos')) {
        $('btn-modo-docente-recursos').addEventListener('click',()=>{ if(!esAdmin()&&!admin)return;admin=!admin&&esAdmin();document.documentElement.dataset.mc325Docente=String(admin);if(!admin){resetForm();$('recursos-editor').open=false;message('');}else if(queuedId)message('Publicación en cola. Consulta Revisar aportes.','info');else if(pending())message(conflict?'Borrador desactualizado: descártalo antes de publicar.':'Hay cambios locales pendientes de publicación.',conflict?'error':'info');render(); });
        new MutationObserver(()=>{if(!esAdmin()&&admin){admin=false;document.documentElement.dataset.mc325Docente='false';resetForm();message('');}loadBib();}).observe(document.documentElement,{attributes:true,attributeFilter:['data-mc325-role']});
        $('recursos-publicar').addEventListener('click',publicar);
        if(!esAdmin())message('');
        $('recurso-categoria').addEventListener('change',()=>{typesForCategory();render();});
        $('bibliografia-publicar')?.addEventListener('click',saveBib);
        $('bibliografia-importar')?.addEventListener('change',importBib);
        $('bibliografia-descartar')?.addEventListener('click',()=>{if(!bibEditable()||!confirm('¿Descartar cambios de bibliografía?'))return;bibItems=clone(bibPublished);resetForm();bibStatus('Cambios descartados.');render();});
        $('form-recurso').addEventListener('submit',submit);
        $('recursos-cancelar').addEventListener('click',()=>{resetForm();render();});
        $('recursos-descartar').addEventListener('click',discard);
        const buscado=new URLSearchParams(location.search).get('recurso');
        const encontrado=published.find(a=>String(a.id)===buscado&&a.categoria!=='bibliografia');
        if(encontrado)expandedSections[encontrado.categoria]=true;
        resetForm(); render();loadBib();
        if(encontrado)requestAnimationFrame(()=>{const fila=[...document.querySelectorAll('[data-busqueda-recurso]')].find(x=>x.dataset.busquedaRecurso===buscado);if(fila){fila.style.outline='2px solid #b15a4c';fila.scrollIntoView({block:'center'});}});
      }
    } catch(e) {
      loadError=e.message;
      message('No se pudieron cargar los recursos: '+e.message+' Abre el proyecto desde Live Server y comprueba que existe data/recursos.json.','error');
      if ($('btn-modo-docente-recursos')) $('btn-modo-docente-recursos').disabled=true;
    } finally { resolveReady(); }
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot,{once:true});
  else boot();
})();
