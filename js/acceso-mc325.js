/* MC325: acceso real con Firebase. Las operaciones académicas locales se mantienen hasta su migración. */
(function(){
  const firebaseURL=new URL('firebase-mc325.js?v=20261202-auth2',document.currentScript.src).href;
  (async function(){
  'use strict';
  const QUEUE_KEY='mc325-integracion-demo-propuestas';
  const file=(location.pathname.split('/').pop()||'index.html');
  const baseURL=new URL('.',location.href);
  const allowedReturn=new Set(['index.html','acerca.html','materiales.html','ejercicios.html','examenes.html','recursos.html','calendario.html','contacto.html','foro.html','revision.html','publicar-cambios.html','publicar-contacto.html','publicar-ejercicios.html','publicar-examenes.html','publicar-recursos.html']);
  const restricted=new Set(['examenes.html','calendario.html','contacto.html']);
  const adminOnly=new Set(['revision.html','publicar-cambios.html','publicar-contacto.html','publicar-ejercicios.html','publicar-examenes.html','publicar-recursos.html']);
  // La navegación pública se conserva incluso si Firebase no está disponible.
  let f=null, user=null, role='public', authError='';
  let ready=false, pendingAccess=false, dialog=null, previousFocus=null, scrollSnapshot=null;
  // Captura también los enlaces de acceso del inicio y del menú lateral, antes de cargar Firebase.
  document.addEventListener('click',e=>{
    const a=e.target.closest?.('a[href]');
    if(!a||file==='acceso.html'||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target==='_blank')return;
    const target=new URL(a.href,location.href);
    if(target.origin!==baseURL.origin||target.pathname!==new URL('acceso.html',baseURL).pathname)return;
    e.preventDefault();
    if(!ready){pendingAccess=true;return;}
    openAccess();
  },true);
  document.documentElement.setAttribute('data-mc325-role','public');
  // El menú no depende de la disponibilidad de Firebase.
  mountMobileMenu();
  const limite = (promise, ms=8000) => new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('Tiempo de conexión agotado.')),ms);Promise.resolve(promise).then(v=>{clearTimeout(timer);resolve(v);},e=>{clearTimeout(timer);reject(e);});});
  try {
    f=await limite(import(firebaseURL));
    await limite(f.auth.authStateReady());
    user=f.auth.currentUser;
    if(user?.emailVerified){
      try { role=await limite(f.obtenerRol(user)); }
      catch(e){ authError='No se pudieron comprobar los permisos. Vuelve a cargar para reintentar.'; role=f.correoUNI(user)?'student':'public'; }
    }
  } catch(e) { authError='No se pudo conectar con Firebase. Reintenta con una conexión a Internet.'; }
  document.documentElement.setAttribute('data-mc325-role',role);
  // Solo controla la interfaz de un sitio estático; los datos públicos no son privados.
  if((restricted.has(file)&&role==='public') || (adminOnly.has(file)&&role!=='admin')){
    location.replace('acceso.html?volver='+encodeURIComponent(file+location.search+location.hash));return;
  }
  let isStudent=role==='student',isAdmin=role==='admin',member=role!=='public';
  let localAuthAction=false, observedUID=user?.uid||null;
  if(f)f.observarSesion(next=>{if(!localAuthAction&&(next?.uid||null)!==observedUID)location.reload();});
  function esc(t){return String(t??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
  function toast(t){let node=document.getElementById('mc325-flash');if(!node){node=document.createElement('div');node.id='mc325-flash';node.className='mc325-flash';node.setAttribute('role','status');document.body.appendChild(node);}node.textContent=t;node.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>{node.hidden=true;},4100);}
  function readQueue(){try{const q=JSON.parse(localStorage.getItem(QUEUE_KEY)||'[]');return Array.isArray(q)?q:[];}catch(_){return []}}
  function writeQueue(q){try{localStorage.setItem(QUEUE_KEY,JSON.stringify(q));return true;}catch(e){toast('No se pudo guardar en este navegador.');return false;}}
  // Solo se admiten páginas del propio sitio; se conserva consulta y fragmento completos.
  function urlFromReturn(){
    const q=new URLSearchParams(location.search).get('volver');if(!q)return null;
    try{const u=new URL(q,baseURL);const name=u.pathname.slice(baseURL.pathname.length);
      if(u.origin!==baseURL.origin||!u.pathname.startsWith(baseURL.pathname)||!allowedReturn.has(name)||u.username||u.password)return null;
      return {url:u.href,name};
    }catch(_){return null;}
  }
  function canVisit(name,r){return (!adminOnly.has(name)||r==='admin')&&(!restricted.has(name)||r!=='public');}
  function destination(r){const desired=urlFromReturn();return desired&&canVisit(desired.name,r)?desired.url:new URL('index.html',baseURL).href;}
  function setStatus(node,message){if(!node)return;node.textContent=message||'';node.hidden=!message;}
  function showAuthError(message){const n=(dialog?.open?dialog:document).querySelector('[data-mc325-auth-status]');if(n)setStatus(n,message);else toast(message);}
  function captureScroll(){
    const nodes=[...document.querySelectorAll('.content-area,.sidebar,.reading-toc,.toc-top,.toc-side')];
    return {x:window.scrollX,y:window.scrollY,nodes:nodes.map(el=>({el,x:el.scrollLeft,y:el.scrollTop}))};
  }
  function restoreScroll(snapshot){if(!snapshot)return;
    for(const {el,x,y} of snapshot.nodes)if(el.isConnected){el.scrollLeft=x;el.scrollTop=y;}
    window.scrollTo({left:snapshot.x,top:snapshot.y,behavior:'instant'});
  }
  function updateRoleUI(){
    document.documentElement.setAttribute('data-mc325-role',role);
    isStudent=role==='student';isAdmin=role==='admin';member=role!=='public';
    // Se actualizan los controles, no el lector, ni el catálogo, ni el historial.
    if(member)document.querySelector('.mc325-group-uni')?.setAttribute('open','');
    document.querySelectorAll('.mc325-page-actions').forEach(el=>el.remove());
    mountAccount();setupContextActions();
  }
  async function login(button){
    if(!f||authError.startsWith('No se pudo conectar'))return showAuthError('Firebase no disponible. Recarga la página.');
    localAuthAction=true;button.disabled=true;showAuthError('Comprobando acceso…');
    try {
      const result=await f.iniciarSesion();user=result.user;observedUID=user?.uid||null;
      role='public';authError='';
      if(user?.emailVerified){try{role=await limite(f.obtenerRol(user));}catch(_){authError='No se pudieron comprobar los permisos. Reintenta.';role=f.correoUNI(user)?'student':'public';}}
      updateRoleUI();
      if(file==='acceso.html'){mountAuthPage();}
      else if(member){
        // El documento original sigue montado: incluso los lectores sin URL conservan su estado.
        closeAccess();
      }else{renderAccessForm(dialog);}
    }catch(e){showAuthError('No se pudo iniciar sesión: '+(e.code||e.message));}
    finally{localAuthAction=false;button.disabled=false;}
  }
  async function logout(button){
    if(localAuthAction)return;
    if(!f)return showAuthError('Firebase no disponible. Recarga la página.');
    const saved=captureScroll(),wasAdmin=isAdmin;
    localAuthAction=true;button.disabled=true;
    try {
      await f.cerrarSesion();
      // Evita que el observador de Firebase recargue el lector por el cierre local.
      user=null;observedUID=null;role='public';authError='';
      if(!canVisit(file,role)){location.replace(new URL('index.html',baseURL).href);return;}
      if(file==='acceso.html'){location.replace(destination('public'));return;}
      // Desactiva las herramientas locales de edición si estaban abiertas.
      if(wasAdmin){
        const material=document.getElementById('admin-panel-materiales');
        if(material?.style.display==='block'&&typeof window.toggleAdminMateriales==='function')window.toggleAdminMateriales();
        const exercises=document.getElementById('ex-admin');
        if(exercises&&!exercises.hidden)document.getElementById('ex-btn-docente')?.click();
        const resources=document.getElementById('recursos-admin');
        if(resources&&!resources.hidden)document.getElementById('btn-modo-docente-recursos')?.click();
      }
      document.getElementById('mc325-contrib-modal')?.remove();
      const editor=document.getElementById('mc325-articulo-nuevo');if(editor){editor.replaceChildren();editor.textContent='Cargando editor de artículos…';}
      window.MC325Publicaciones?.establecerModo(false);
      document.getElementById('mc325-publicacion-modal')?.remove();
      document.querySelector('.mc325-group-uni')?.removeAttribute('open');
      updateRoleUI();
      const menu=document.getElementById('mc325-account-menu'),account=document.getElementById('mc325-account');
      if(menu)menu.hidden=true;
      account?.setAttribute('aria-expanded','false');
      account?.focus({preventScroll:true});
      closeAccess();
      restoreScroll(saved);requestAnimationFrame(()=>restoreScroll(saved));
    }catch(e){showAuthError('No se pudo cerrar sesión. Reintenta.');}
    finally{localAuthAction=false;button.disabled=false;}
  }
  function renderAccessForm(root){if(!root)return;
    const status=root.querySelector('[data-mc325-auth-status]'),loginBtn=root.querySelector('[data-mc325-auth="login"]'),exit=root.querySelector('[data-mc325-auth="logout"]');
    if(!status||!loginBtn)return;
    const desired=file==='acceso.html'?urlFromReturn():null;
    const forbidden=member&&desired&&!canVisit(desired.name,role);
    const message=forbidden?'Tu cuenta no tiene permiso para acceder a esa sección. Puedes elegir otra cuenta.':authError||(!user||member?'':!user.emailVerified?'Tu cuenta no tiene correo verificado por Firebase.':'Esta cuenta no tiene acceso al espacio UNI. Utiliza tu correo institucional @uni.pe.');
    setStatus(status,message);
    loginBtn.disabled=!f||authError.startsWith('No se pudo conectar');
    if(user)loginBtn.innerHTML='<i class="fa-brands fa-google"></i> Elegir otra cuenta de Google';
    if(exit)exit.hidden=!user;
  }
  function mountAuthPage(){if(file!=='acceso.html')return;
    const desired=urlFromReturn();
    if(member&&(!desired||canVisit(desired.name,role))){location.replace(destination(role));return;}
    renderAccessForm(document);
    const back=document.getElementById('mc325-auth-back');
    if(back)back.href=destination('public');
  }
  function closeAccess(){if(dialog?.open)dialog.close();}
  function openAccess(){
    if(file==='acceso.html')return;
    if(member){document.getElementById('mc325-account-menu')?.setAttribute('hidden','');document.getElementById('mc325-account')?.setAttribute('aria-expanded','false');return;}
    if(dialog?.open)return;
    previousFocus=document.activeElement;scrollSnapshot=captureScroll();
    const menu=document.getElementById('mc325-account-menu');if(menu)menu.hidden=true;
    document.getElementById('mc325-account')?.setAttribute('aria-expanded','false');
    if(!dialog){
      dialog=document.createElement('dialog');dialog.id='mc325-auth-dialog';dialog.className='mc325-auth-dialog';dialog.setAttribute('aria-labelledby','mc325-dialog-title');
      dialog.innerHTML=`<div class="mc325-auth-panel"><div class="mc325-auth-brand"><img src="assets/logo-uni-blanco.png" alt="UNI"><span>MC325 · FIM–UNI</span></div><div class="mc325-auth-content"><div class="mc325-auth-icon"><i class="fa-solid fa-graduation-cap"></i></div><h1 id="mc325-dialog-title">Acceso académico UNI</h1><p class="mc325-auth-intro">Inicia sesión con tu cuenta de Google institucional (@uni.pe).</p><div class="mc325-auth-warning" data-mc325-auth-status role="status" hidden></div><div class="mc325-role-choices"><button type="button" data-mc325-auth="login" class="mc325-cta"><i class="fa-brands fa-google"></i> Iniciar sesión con Google</button><button type="button" data-mc325-auth="cancel" class="mc325-cta mc325-cta-light"><i class="fa-solid fa-globe"></i> Volver a la consulta pública</button></div><p class="mc325-auth-foot">Tu contraseña se gestiona exclusivamente en Google. Los artículos y ejercicios públicos no requieren iniciar sesión.</p></div></div>`;
      dialog.addEventListener('cancel',e=>{if(localAuthAction)e.preventDefault();});
      dialog.addEventListener('close',()=>{
        if(previousFocus?.isConnected&&previousFocus.getClientRects().length)previousFocus.focus({preventScroll:true});
        else document.getElementById('mc325-account')?.focus({preventScroll:true});
        const saved=scrollSnapshot;restoreScroll(saved);requestAnimationFrame(()=>restoreScroll(saved));
        scrollSnapshot=null;
      });
      document.body.appendChild(dialog);
    }
    renderAccessForm(dialog);dialog.showModal();
  }
  function mountAccount(){const btn=document.getElementById('mc325-account'),menu=document.getElementById('mc325-account-menu');if(!btn||!menu)return;
    const label=btn.querySelector('.mc325-profile-label');if(label)label.textContent=role==='public'?'Acceso UNI':role==='student'?'Estudiante UNI':'Administrador';
    const notice=user?'<small>'+esc(user.email||'Cuenta Google')+'</small>':'<small>Visita pública · libre consulta</small>';
    menu.innerHTML=notice+'<a href="index.html"><i class="fa-solid fa-house"></i> Ir a la portada</a>'+(member?'<a href="examenes.html"><i class="fa-solid fa-graduation-cap"></i> Espacio académico MC325</a>':'<a href="acceso.html"><i class="fa-solid fa-arrow-right-to-bracket"></i> Iniciar sesión UNI</a>')+(member?'<button type="button" data-mc325-mis-aportes><i class="fa-solid fa-folder-open"></i> Mis aportes</button>':'')+(member?'<button type="button" data-mc325-mis-correcciones><i class="fa-solid fa-comment-dots"></i> Mis correcciones</button>':'')+(isAdmin?'<a href="revision.html"><i class="fa-solid fa-clipboard-check"></i> Revisar aportes</a>':'')+(user?'<button type="button" data-mc325-auth="logout"><i class="fa-solid fa-right-from-bracket"></i> Cerrar sesión</button>':'');
    if(btn.dataset.mc325Bound)return;btn.dataset.mc325Bound='1';
    btn.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;btn.setAttribute('aria-expanded',String(open));});
    document.addEventListener('click',(e)=>{if(!e.target.closest('.mc325-profile')){menu.hidden=true;btn.setAttribute('aria-expanded','false');}});
    document.addEventListener('keydown',(e)=>{if(e.key==='Escape'){menu.hidden=true;btn.setAttribute('aria-expanded','false');}});
  }
  function mountMobileMenu(){
    const b=document.getElementById('mc325-mobile-nav-toggle');
    if(!b||b.dataset.mc325MobileBound)return;
    const side=document.querySelector('.mc325-side'),nav=document.querySelector('.mc325-toplinks');
    const panel=side||nav;if(!panel)return;
    b.dataset.mc325MobileBound='1';
    const mq=matchMedia('(max-width:1050px)');
    if(!panel.id)panel.id='mc325-mobile-panel';b.setAttribute('aria-controls',panel.id);
    const backdrop=document.createElement('div');backdrop.className='mc325-mobile-backdrop';backdrop.hidden=true;backdrop.setAttribute('aria-hidden','true');document.body.append(backdrop);
    const search=document.getElementById('mc325-site-search')?.closest('.search-bar');
    const placeholder=document.createComment('MC325: posición original del buscador');
    const slot=document.createElement('div');slot.className='mc325-mobile-search';
    if(search){search.before(placeholder);panel.prepend(slot);}
    const zone=document.querySelector('.content-area');
    const main=zone||document.querySelector('main');
    let opened=false;
    function setOpen(value,focus=false){
      const was=opened;opened=Boolean(value&&mq.matches);
      if(!opened&&was&&panel.contains(document.activeElement))b.focus({preventScroll:true});
      panel.classList.toggle(side?'is-visible':'mc325-mobile-top-open',opened);
      document.body.classList.toggle('mc325-mobile-menu-open',opened);
      panel.inert=mq.matches&&!opened;
      if(main)main.inert=opened;
      backdrop.hidden=!opened;b.setAttribute('aria-expanded',String(opened));
      b.setAttribute('aria-label',opened?'Cerrar el menú':'Abrir el menú');
      const icon=b.querySelector('i');if(icon)icon.className=opened?'fa-solid fa-xmark':'fa-solid fa-bars';
      if(opened){
        const menu=document.getElementById('mc325-account-menu');if(menu)menu.hidden=true;
        document.getElementById('mc325-account')?.setAttribute('aria-expanded','false');
      }else if(focus&&was)b.focus({preventScroll:true});
    }
    function resize(){
      setOpen(false);
      if(search){if(mq.matches)slot.append(search);else placeholder.after(search);}
      slot.hidden=!mq.matches;
    }
    b.addEventListener('click',()=>setOpen(!opened));
    backdrop.addEventListener('click',()=>setOpen(false,true));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened){e.preventDefault();setOpen(false,true);}});
    document.getElementById('mc325-account')?.addEventListener('click',()=>setOpen(false));
    panel.addEventListener('click',e=>{if(opened&&e.target.closest('a[href],.mc325-hybrid-entry'))setOpen(false);});
    mq.addEventListener('change',resize);resize();
  }
  function mountSearch(){const input=document.getElementById('mc325-site-search');if(!input)return;const routes=[['artículo','materiales.html'],['teoría','materiales.html'],['fatiga','materiales.html?unidad=unidad3'],['placas','materiales.html?unidad=unidad5'],['curvas','materiales.html?unidad=unidad4'],['cilindros','materiales.html?unidad=unidad6'],['disco','materiales.html?unidad=unidad9'],['volante','materiales.html?unidad=unidad9'],['vigas','materiales.html?unidad=unidad7'],['ejercicio','ejercicios.html'],['recurso','recursos.html'],['libro','recursos.html'],['foro','foro.html'],['examen','examenes.html'],['calendario','calendario.html']]; input.addEventListener('keydown',(e)=>{if(e.key!=='Enter')return;const s=input.value.trim().toLowerCase();if(!s)return;const match=routes.find(r=>s.includes(r[0]));if(match)location.href=match[1];else toast('Prueba buscando un tema como placas, fatiga, ejercicios o recursos.');});}
  function fixMaterialUnit(){if(file!=='materiales.html')return; const target=new URLSearchParams(location.search).get('unidad');if(!/^unidad[0-9]+$/.test(target||''))return;
    // Esperar el renderizado original asíncrono de data/unidades.json.
    const attempt=()=>{const node=document.getElementById('grupo-'+target);if(!node)return false;const buttons=[...document.querySelectorAll('#botones-filtro-unidades button')];const pos=[...document.querySelectorAll('#grupos-unidades .file-group')].indexOf(node);
      if(typeof window.filtrarUnidades==='function'&&buttons[pos])window.filtrarUnidades(target,buttons[pos]);node.scrollIntoView({block:'start'});return true;};
    if(attempt())return;let count=0;const timer=setInterval(()=>{if(attempt()||++count>50)clearInterval(timer);},150);
  }
  function setupContextActions(){if(!document.querySelector('.content-area'))return;
    // Nunca se añade un botón general: cada acción se ubica en la página correspondiente.
    const h=document.querySelector('.page-header');
    function appendButtons(actions){if(!h||!actions.length)return;const box=document.createElement('div');box.className='mc325-context-wrap mc325-page-actions';box.innerHTML=actions.join('');
      // Materiales ya trae sus botones en el HTML de esta integración.
      if(file==='materiales.html')return;
      if(file==='recursos.html'){const header=document.querySelector('.recursos-cabecera');if(header)header.appendChild(box);else h.appendChild(box);}
      else h.appendChild(box);
    }
    const p=(what,title)=>`<button type="button" class="mc325-context-action" data-mc325-propose="${what}"><i class="fa-solid fa-plus"></i> ${title}</button>`;
    const a=(what,title)=>`<button type="button" class="mc325-context-action" data-mc325-native="${what}"><i class="fa-solid fa-plus"></i> ${title}</button>`;
    if(file==='recursos.html')appendButtons(isStudent?[p('recursos','Sugerir recurso')]:[]);
    // Ayuda para moderación local, no reemplaza las exportaciones ya existentes.
    if(isAdmin&&file==='ejercicios.html'){
      const b=document.getElementById('ex-btn-docente'); if(b)b.title='Activar las herramientas originales de edición de clase';
    }
  }
  function activateNative(which){
    if(!isAdmin){toast('Esta herramienta de edición es exclusiva de la vista de administración.');return;}
    if(which==='articulos'){
      const p=document.getElementById('admin-panel-materiales');if(p&&p.style.display==='none'&&typeof window.toggleAdminMateriales==='function')window.toggleAdminMateriales();
      const d=document.getElementById('mc325-formato-manual');if(d)d.value='web';document.getElementById('mc325-articulo-manual')?.click();return;
    }
    if(which==='recursos'){
      const p=document.getElementById('recursos-admin');if(p&&p.hidden)document.getElementById('btn-modo-docente-recursos')?.click();
      const d=document.getElementById('recursos-editor');if(d){d.open=true;d.scrollIntoView({block:'start',behavior:'smooth'});}return;
    }
    if(which==='calendario'){const p=document.getElementById('admin-panel');if(p&&p.style.display==='none'&&typeof window.toggleAdminPanel==='function')window.toggleAdminPanel();document.getElementById('event-title')?.focus();return;}
    if(which==='contacto'){const p=document.getElementById('contacto-admin-panel');if(p&&p.hidden)document.getElementById('contacto-toggle-admin')?.click();p?.scrollIntoView({block:'start',behavior:'smooth'});return;}
  }
  const sectionNames={articulos:'Artículo del Curso',apuntes:'Apunte o cuaderno (sección retirada)',recursos:'Recurso adicional',ejercicios:'Ejercicio resuelto',examenes:'Examen anterior'};
  let unitNames={"unidad1":"Unidad 1 · Esfuerzos","unidad8":"Unidad 2 · Falla en elementos mecánicos","unidad3":"Unidad 3 · Criterios de Fatiga","unidad4":"Unidad 4 · Elementos Curvos","unidad5":"Unidad 5 · Placas Planas","unidad6":"Unidad 6 · Cilindros de Pared Gruesa","unidad9":"Unidad 7 · Discos Rotativos","unidad7":"Unidad 8 · Vigas de Sección Variable"};
  // El catálogo publicado es la fuente de nombres y orden de las unidades.
  // Los IDs admitidos deben coincidir con las reglas de Firestore.
  const idsUnidades=new Set(Object.keys(unitNames));
  let cargaUnidades=null;
  function cargarUnidadesAportes(){
    if(!cargaUnidades)cargaUnidades=limite(fetch(new URL('data/unidades.json',baseURL),{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error('Catálogo no disponible');return r.json();})).then(items=>{
      if(!Array.isArray(items))throw new Error('Catálogo inválido');
      const lista=items.filter(u=>u&&idsUnidades.has(u.id)&&typeof u.nombre==='string'&&u.nombre.trim());
      if(lista.length!==idsUnidades.size||new Set(lista.map(u=>u.id)).size!==idsUnidades.size)throw new Error('Catálogo y reglas no coinciden');
      unitNames=Object.fromEntries(lista.map((u,i)=>[u.id,`Unidad ${i+1} · ${u.nombre.trim()}`]));
    }).catch(e=>{console.warn('MC325: se usa el catálogo de respaldo de unidades.',e);cargaUnidades=null;});
    return cargaUnidades;
  }
  const aportesURL=new URL('aportes-firebase.js?v=6f-adjuntos1',firebaseURL).href;
  const aportesAPI=()=>import(aportesURL);
  // La cola de Firestore se guarda ANTES de pedir el inicio a Cloudflare.
  // Nunca se envían credenciales de GitHub ni se reenvía el contenido del aporte.
  const sitioPublico='https://resistencia-de-materiales-uni.github.io';
  let disparoEnCurso=null;
  function solicitarPublicacionGitHub(uid){
    if(location.origin!==sitioPublico)return Promise.resolve('Material en cola. Para iniciar la publicación, abre la web publicada y pulsa Procesar cola en Revisar aportes.');
    if(!isAdmin||!uid||f?.auth.currentUser?.uid!==uid)return Promise.resolve('Material en cola. Inicia sesión como administrador para procesarlo.');
    if(disparoEnCurso)return disparoEnCurso;
    disparoEnCurso=(async()=>{
      const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),20000);
      try{
        const token=await f.auth.currentUser.getIdToken();
        const r=await fetch('https://mc325-publicador.jumarjosue21.workers.dev/publicar',{method:'POST',headers:{Authorization:'Bearer '+token},redirect:'error',cache:'no-store',signal:controller.signal});
        const d=await r.json();
        if(r.ok&&d.ok===true&&d.solicitud_aceptada===true)return 'Solicitud de publicación aceptada por GitHub. El material todavía está en cola hasta confirmar su despliegue. Consulta Revisar aportes.';
        if(r.status===409)return 'Material en cola. Ya existe una ejecución en curso. Consulta Revisar aportes y procesa la cola cuando termine si el material sigue pendiente.';
        if(r.status===503)return 'Material en cola. El disparador está desactivado o no disponible. Puedes procesar la cola después.';
        if(r.status===401||r.status===403)return 'Material en cola. No se pudo autorizar el inicio; verifica tu sesión de administrador.';
        return 'Material en cola. GitHub no confirmó el inicio. Consulta el seguimiento antes de reintentar.';
      }catch(_){return 'Material en cola. No se pudo confirmar el inicio de GitHub; consulta el seguimiento antes de reintentar.';}
      finally{clearTimeout(timer);}
    })().finally(()=>{disparoEnCurso=null;});
    return disparoEnCurso;
  }

  window.MC325SolicitarPublicacionGitHub=()=>solicitarPublicacionGitHub(user?.uid);
  function downloadText(name,text,type='text/plain;charset=utf-8'){const url=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  function modalAportes(title){document.getElementById('mc325-contrib-modal')?.remove();const modal=document.createElement('div');modal.className='mc325-contrib-modal';modal.id='mc325-contrib-modal';modal.innerHTML=`<div class="mc325-contrib-card" role="dialog" aria-modal="true" aria-labelledby="mc325-form-heading"><button type="button" class="mc325-close" data-mc325-close aria-label="Cerrar formulario"><i class="fa-solid fa-xmark"></i></button><h2 id="mc325-form-heading">${esc(title)}</h2><div data-aportes-body></div></div>`;modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('[data-mc325-close]')){if(modal.dataset.busy!=='1')modal.remove();}});document.body.append(modal);return modal;}
  const publicable=section=>['articulos','ejercicios','examenes'].includes(section);
  function camposExamen(item={}){return `<div data-exam-fields><label>Tipo de evaluación</label><select name="examType" required><option value="">Seleccionar tipo</option>${[['pc','Práctica calificada'],['parcial','Examen parcial'],['final','Examen final'],['sustitutorio','Examen sustitutorio']].map(([id,label])=>`<option value="${id}" ${item.examType===id?'selected':''}>${label}</option>`).join('')}</select><label>Número de práctica (solo PC)</label><select name="examPc">${[1,2,3,4].map(n=>`<option value="${n}" ${item.examPc===n?'selected':''}>PC${n}</option>`).join('')}</select><label>Ciclo académico (AAAA-1 o AAAA-2)</label><input name="examCycle" placeholder="2026-2" pattern="[0-9]{4}-[12]" value="${esc(item.examCycle||'')}" required></div>`;}
  function leerExamen(root){const tipo=root.querySelector('[name=examType]').value,pc=tipo==='pc'?Number(root.querySelector('[name=examPc]').value):null,ciclo=root.querySelector('[name=examCycle]').value.trim();if(!['pc','parcial','final','sustitutorio'].includes(tipo)||!/^\d{4}-[12]$/.test(ciclo)|| (tipo==='pc'&&![1,2,3,4].includes(pc)))throw new Error('Completa el tipo y ciclo de la evaluación (ejemplo: 2026-2).');return {tipo,pc,ciclo};}
  async function imagenEnunciado(file){
    if(!file?.name)return '';
    if(!/\.(png|jpe?g|webp)$/i.test(file.name)||file.size>8*1024*1024)throw new Error('Selecciona PNG, JPG o WebP de hasta 8 MB.');
    const bitmap=await createImageBitmap(file);
    try{
      if(!bitmap.width||!bitmap.height||bitmap.width*bitmap.height>40000000)throw new Error('La imagen tiene dimensiones demasiado grandes.');
      for(const max of [1800,1500,1200,1000,800]){
        const scale=Math.min(1,max/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');
        canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
        const ctx=canvas.getContext('2d',{alpha:false});ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
        const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
        if(blob&&blob.size<=300000){const bytes=new Uint8Array(await blob.arrayBuffer());let binary='';for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(binary);}
      }
      throw new Error('No se pudo comprimir el enunciado a 300 KB. Recorta o reduce la imagen.');
    }finally{bitmap.close();}
  }
  async function proposeForm(section,inlineHost=null){if(!member)return openAccess();if(section==='apuntes'||!sectionNames[section])return;if(isAdmin&&['articulos','ejercicios','examenes'].includes(section)&&!window.MC325Publicaciones?.modoDocente())return;const uid=user?.uid;if(!uid)return;await cargarUnidadesAportes();if(!member||user?.uid!==uid||(isAdmin&&['articulos','ejercicios','examenes'].includes(section)&&!window.MC325Publicaciones?.modoDocente()))return;
    let adjuntos=null;try{if(publicable(section))adjuntos=await import(new URL('adjuntos-mc325.js?v=6f-adjuntos1',firebaseURL).href);}catch{toast('No se pudo cargar el gestor de adjuntos. Recarga la página.');return;}
    if(user?.uid!==uid||!member)return;
    const directo=isAdmin&&publicable(section)&&window.MC325Publicaciones?.modoDocente();if(inlineHost&&!directo)return;const modal=inlineHost||modalAportes((directo?'Subir ':'Proponer ')+sectionNames[section].toLowerCase()),body=inlineHost||modal.querySelector('[data-aportes-body]');
    body.innerHTML=`<p>${directo?'Escribe o pega el contenido Markdown, LaTeX o TikZ, o adjunta un archivo de texto. Se enviará directamente a GitHub sin otra revisión.':'La propuesta se enviará al equipo docente y quedará pendiente de revisión. No modifica el contenido publicado.'}</p><form id="mc325-contrib-form"><label for="mc325-form-title">Título</label><input id="mc325-form-title" name="title" required minlength="3" maxlength="100" placeholder="Título descriptivo"><label for="mc325-form-unit">Unidad</label><select id="mc325-form-unit" name="unit" required><option value="" disabled selected>Selecciona una unidad</option>${Object.entries(unitNames).map(([id,label])=>`<option value="${id}">${esc(label)}</option>`).join('')}</select>${section==='examenes'?camposExamen():''}<label for="mc325-form-desc">${publicable(section)?'Contenido para publicar (Markdown / LaTeX) o descripción del adjunto':'Descripción o contenido (Markdown / LaTeX)'}</label><textarea id="mc325-form-desc" name="description" maxlength="20000" placeholder="Explica tu aporte, desarrolla el ejercicio o incluye el enlace al material."></textarea><label for="mc325-form-file">${adjuntos?'Adjuntar Markdown/TXT o paquete ZIP (opcional)':'Adjuntar texto (opcional: .md o .txt, máximo 60 KB)'}</label><input id="mc325-form-file" type="file" name="file" accept="${adjuntos?'.md,.txt,.zip':'.md,.txt'}">${adjuntos?`<label for="mc325-form-imagenes">Imágenes adjuntas (opcional)</label><input id="mc325-form-imagenes" type="file" name="imagenes" accept=".png,.jpg,.jpeg,.webp,.svg" multiple><p class="mc325-form-help">Hasta 12 imágenes. Selecciona un Markdown y sus imágenes, o un ZIP con un solo Markdown/TXT y las imágenes en sus carpetas originales (máx. 16 MB de ZIP; texto de hasta 60 KB). El presupuesto conjunto después de la conversión es aprox. 330 KB, o 180 KB si también adjuntas un enunciado como imagen. Se mantienen los SVG estáticos y se convierten las imágenes raster a PNG. Usa referencias Markdown, por ejemplo <code>![Figura](figura.png)</code>. Los SVG con código, recursos externos o formatos no admitidos se rechazan.</p><div data-drop-imagenes tabindex="0" style="border:1px dashed currentColor;border-radius:6px;padding:12px;margin:8px 0;text-align:center">Arrastra aquí tus imágenes o utiliza el selector de arriba.</div><div data-lista-imagenes aria-live="polite"></div>`:''}${section==='ejercicios'?'<label for="mc325-enunciado-tipo">Enunciado separado (opcional)</label><select id="mc325-enunciado-tipo" name="enunciadoTipo"><option value="ninguno">Sin enunciado separado</option><option value="imagen">Imagen (PNG, JPG o WebP)</option><option value="markdown">Markdown / LaTeX</option></select><div data-enunciado-imagen hidden><label for="mc325-form-enunciado">Imagen del enunciado</label><input id="mc325-form-enunciado" type="file" name="enunciado" accept=".png,.jpg,.jpeg,.webp"><p>Máximo 8 MB de origen; se convierte a PNG de hasta 300 KB. Comprueba que el texto siga siendo legible.</p></div><div data-enunciado-markdown hidden><label for="mc325-enunciado-md">Texto del enunciado</label><textarea id="mc325-enunciado-md" name="enunciadoMarkdown" maxlength="20000" placeholder="Escribe o pega el enunciado (Markdown / LaTeX)."></textarea><label for="mc325-enunciado-file">O adjunta el enunciado (.md o .txt, hasta 20 KB)</label><input id="mc325-enunciado-file" type="file" name="enunciadoFile" accept=".md,.txt"><p>Los bloques TikZ deben ir en el archivo de solución. Para figuras en el enunciado, selecciona la opción imagen.</p></div>':section==='examenes'?'<label for="mc325-form-enunciado">Enunciado separado (imagen opcional: PNG, JPG o WebP)</label><input id="mc325-form-enunciado" type="file" name="enunciado" accept=".png,.jpg,.jpeg,.webp"><p>Máximo 8 MB de origen; se convierte a PNG de hasta 300 KB. Comprueba que el texto siga siendo legible. Aparecerá en el botón Enunciado.</p>':''}<p class="mc325-form-help">${publicable(section)?(directo?'Se publicará el archivo adjunto o, si no adjuntas uno, el texto de arriba. GitHub compilará las figuras TikZ y desplegará el material automáticamente. El nombre del autor será público. No incluyas datos privados.':'Al aprobarse se publicará el archivo adjunto o, si no adjuntas uno, el texto de arriba. El nombre del autor será visible. Usa Markdown y LaTeX; adjunta imágenes o usa enlaces HTTPS autorizados. Para PDF incluye enlaces HTTPS autorizados. Al aprobarse para difusión pública, GitHub compilará las figuras TikZ y desplegará el material. No incluyas información privada.'):'El texto se enviará a revisión. Esta sección aún requiere incorporación manual.'}</p><p role="status" data-aportes-status></p><div class="mc325-form-actions"><button type="button" class="mc325-context-action secondary" data-mc325-close>${inlineHost?'Limpiar campos':'Cancelar'}</button><button type="submit" class="mc325-context-action">${directo?'Enviar a GitHub':'Enviar a revisión'}</button></div></form>`;
    const form=body.querySelector('form'),status=body.querySelector('[data-aportes-status]'),submit=form.querySelector('[type=submit]');if(!inlineHost)form.querySelector('input').focus();else{for(const el of form.querySelectorAll('[id]'))el.id+='-inline';for(const el of form.querySelectorAll('[for]'))el.htmlFor+='-inline';form.id+='-inline';}if(section==='examenes')window.MC325Curso?.rellenar(form.elements.examCycle);const desc=form.elements.description,adjunto=form.elements.file;const tipoEnunciado=form.elements.enunciadoTipo;const actualizarRequisito=()=>{desc.required=!adjunto.files.length;if(tipoEnunciado){form.querySelector('[data-enunciado-imagen]').hidden=tipoEnunciado.value!=='imagen';form.querySelector('[data-enunciado-markdown]').hidden=tipoEnunciado.value!=='markdown';}};adjunto.addEventListener('change',actualizarRequisito);tipoEnunciado?.addEventListener('change',actualizarRequisito);actualizarRequisito();adjuntos?.montar(form,actualizarRequisito);if(inlineHost)form.querySelector('[data-mc325-close]').addEventListener('click',()=>{if(modal.dataset.busy==='1')return;if(!confirm('¿Limpiar los campos sin enviar el artículo?'))return;form.reset();actualizarRequisito();status.textContent='';});
    if(directo){
      const ponerVista=(label,host,obtener)=>{
        const b=document.createElement('button');b.type='button';b.className='mc325-context-action secondary';b.textContent=label;host.append(b);
        b.onclick=async()=>{if(modal.dataset.busy==='1')return;b.disabled=true;try{const v=await import(new URL('vista-previa-mc325.js?v=b5',firebaseURL).href);const opciones=await obtener();if(b.isConnected&&isAdmin&&window.MC325Publicaciones?.modoDocente())await v.abrirVista(opciones);}catch(e){status.textContent='Vista previa: '+e.message;}finally{b.disabled=false;}};
      };
      const fila=document.createElement('div');fila.style.margin='10px 0';submit.before(fila);
      ponerVista('Vista previa del material',fila,async()=>{
        const f=adjunto.files[0];const hayEnunciado=!!form.elements.enunciado?.files[0]&&(section==='examenes'||tipoEnunciado?.value==='imagen');
        const a=adjuntos?await adjuntos.preparar(f,form.elements.imagenes.files,hayEnunciado):{attachmentText:f?await f.text():'',adjuntosJson:''};
        return {section,titulo:form.elements.title.value||'Material nuevo',markdown:a.attachmentText||desc.value,adjuntos:a.adjuntosJson?JSON.parse(a.adjuntosJson):null};
      });
      if(tipoEnunciado){const h=form.querySelector('[data-enunciado-markdown]');ponerVista('Vista previa del enunciado',h,async()=>{const f=form.elements.enunciadoFile.files[0];if(f&&f.size>20000)throw new Error('Máximo 20 KB de enunciado.');return {section,titulo:'Enunciado',markdown:f?await f.text():form.elements.enunciadoMarkdown.value};});}
    }
    form.addEventListener('submit',async e=>{e.preventDefault();if(modal.dataset.busy==='1')return;const data=new FormData(form),title=String(data.get('title')||'').trim(),description=String(data.get('description')||'').trim(),unit=String(data.get('unit')||'');if(title.length<3||!idsUnidades.has(unit)||(!description&&!data.get('file')?.name)){status.textContent='Completa el título y la unidad; adjunta un archivo o escribe el contenido.';return;}modal.dataset.busy='1';submit.disabled=true;status.textContent='Enviando…';try{let attachmentName='',attachmentText='',adjuntosJson='';const fileObj=data.get('file');if(adjuntos){status.textContent='Preparando texto e imágenes…';const hayEnunciado=!!data.get('enunciado')?.name&&(section==='examenes'||data.get('enunciadoTipo')==='imagen');({attachmentName,attachmentText,adjuntosJson}=await adjuntos.preparar(fileObj,form.elements.imagenes.files,hayEnunciado));}else if(fileObj?.name){if(!/\.(md|txt)$/i.test(fileObj.name)||fileObj.size>60000||fileObj.name.length>120)throw new Error('Adjunta un .md o .txt de hasta 60 KB.');attachmentText=await fileObj.text();if(!attachmentText.trim()||attachmentText.includes('\0')||attachmentText.length>60000)throw new Error('El archivo debe contener texto válido.');attachmentName=fileObj.name;}const ex=section==='examenes'?leerExamen(form):null;const api=await aportesAPI();const modoEnunciado=section==='ejercicios'?String(data.get('enunciadoTipo')||'ninguno'):section==='examenes'?'imagen':'ninguno';const enunciadoPng=modoEnunciado==='imagen'?await imagenEnunciado(data.get('enunciado')):'';if(section==='ejercicios'&&modoEnunciado==='imagen'&&!enunciadoPng)throw new Error('Selecciona la imagen del enunciado.');let enunciadoMarkdown='';if(modoEnunciado==='markdown'){enunciadoMarkdown=String(data.get('enunciadoMarkdown')||'').trim();const ef=data.get('enunciadoFile');if(ef?.name){if(!/\.(md|txt)$/i.test(ef.name)||ef.size>20000)throw new Error('Adjunta un enunciado .md o .txt de hasta 20 KB.');enunciadoMarkdown=(await ef.text()).trim();}if(!enunciadoMarkdown||enunciadoMarkdown.length>20000||enunciadoMarkdown.includes('\0')||/<\s*\/?\s*script\b/i.test(enunciadoMarkdown))throw new Error('Escribe un enunciado Markdown válido de hasta 20 000 caracteres. No admite bloques script; usa una imagen para las figuras.');}const datos={title,section,unit,description,attachmentName,attachmentText,...(adjuntosJson?{adjuntosJson}:{}),...(enunciadoPng?{enunciadoPng}:{}),...(enunciadoMarkdown?{enunciadoMarkdown}:{}),...(ex?{examType:ex.tipo,examPc:ex.pc,examCycle:ex.ciclo}:{}),authorName:(user?.displayName||'Estudiante UNI').slice(0,100)};if(directo){if(!isAdmin||user?.uid!==uid||!window.MC325Publicaciones?.modoDocente())throw new Error('modo de edición desactivado.');if(!confirm('¿Autorizas la difusión pública del material y nombre del autor en GitHub? Los exámenes serán públicos por enlace directo. Podrás editar o retirar el material una vez publicado.'))return;const r=await api.enviarDirecto(uid,datos,ex);if(r.enCola)status.textContent='Material registrado. Solicitando inicio a GitHub…';const msg=r.enCola?await solicitarPublicacionGitHub(uid):'Solicitud creada, pero no se confirmó la aprobación. Revisa el panel antes de reenviar.';if(inlineHost){form.reset();actualizarRequisito();status.textContent=msg;}else modal.remove();toast(msg);}else{await api.enviar(uid,datos);modal.remove();toast('Aporte enviado a revisión. Puedes consultarlo en Mis aportes.');}}catch(err){console.error(err);status.textContent='No se pudo enviar: '+(err.code||err.message); }finally{submit.disabled=false;modal.dataset.busy='0';}});
  }
  async function montarEditorArticulo(){
    const host=document.getElementById('mc325-articulo-nuevo');
    if(!host||host.hidden||host.querySelector('form')||host.dataset.loading==='1'||!isAdmin||!window.MC325Publicaciones?.modoDocente())return;
    host.dataset.loading='1';
    try{await proposeForm('articulos',host);}catch(e){host.textContent='No se pudo cargar el editor. Cambia de tipo de material o vuelve a abrir el apartado para reintentar.';console.error(e);}finally{delete host.dataset.loading;}
  }
  document.addEventListener('mc325:editor-articulo',montarEditorArticulo);
  function renderAporte(item,admin=false){const row=document.createElement('article');row.className='mc325-review-item';row.innerHTML=`<h3>${esc(item.title)} <span class="mc325-status-chip ${esc(item.status.toLowerCase())}">${esc(item.githubQueue===true?(item.estadoGit||'Aprobado · En cola GitHub'):item.status)}</span></h3><p><strong>Sección:</strong> ${esc(sectionNames[item.section]||item.section)} · <strong>Unidad:</strong> ${esc(unitNames[item.unit]||item.unit)}</p><p><strong>Autor:</strong> ${esc(item.authorName)} · ${esc(item.created?new Date(item.created).toLocaleString('es-PE'):'')}</p><p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(item.description)}</p>${item.reviewNote?`<p style="white-space:pre-wrap"><strong>Observación docente:</strong> ${esc(item.reviewNote)}</p>`:''}<div class="mc325-review-actions"></div>`;const actions=row.querySelector('.mc325-review-actions');if(typeof item.enunciadoMarkdown==='string'&&item.enunciadoMarkdown){const d=document.createElement('details'),t=document.createElement('summary'),pre=document.createElement('pre');t.textContent='Revisar enunciado Markdown';pre.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;max-height:380px;overflow:auto';pre.textContent=item.enunciadoMarkdown;d.append(t,pre);row.insertBefore(d,actions);}if(typeof item.enunciadoPng==='string'&&/^[A-Za-z0-9+/]+={0,2}$/.test(item.enunciadoPng)&&item.enunciadoPng.length<=400000){const d=document.createElement('details'),t=document.createElement('summary'),img=document.createElement('img');t.textContent='Ver imagen del enunciado';img.alt='Enunciado adjunto';img.src='data:image/png;base64,'+item.enunciadoPng;img.style.cssText='display:block;max-width:100%;max-height:600px;object-fit:contain;margin:10px auto;background:white';d.append(t,img);row.insertBefore(d,actions);}if(typeof item.adjuntosJson==='string'&&item.adjuntosJson.length<=440000){try{const manifest=JSON.parse(item.adjuntosJson),imgs=manifest.imagenes;if(Array.isArray(imgs)&&imgs.length<=12){const d=document.createElement('details'),t=document.createElement('summary');t.textContent='Imágenes adjuntas ('+imgs.length+')';d.append(t);for(const a of imgs){if(!['png','svg'].includes(a.format)||typeof a.path!=='string'||typeof a.data!=='string'||a.data.length>400000||!/^[A-Za-z0-9+/]+={0,2}$/.test(a.data))continue;const label=document.createElement('p');label.textContent=a.path;const img=document.createElement('img');img.alt=a.path;img.loading='lazy';img.style.cssText='display:block;max-width:100%;max-height:360px;object-fit:contain;margin:8px auto;background:white';img.src='data:'+(a.format==='svg'?'image/svg+xml':'image/png')+';base64,'+a.data;d.append(label,img);}row.insertBefore(d,actions);}}catch{const warning=document.createElement('p');warning.textContent='No se pudieron interpretar los adjuntos.';row.insertBefore(warning,actions);}}if(item.attachmentName){const b=document.createElement('button');b.type='button';b.className='mc325-context-action secondary';b.textContent='Descargar '+item.attachmentName;b.addEventListener('click',()=>downloadText(item.attachmentName,item.attachmentText));actions.append(b);}if(admin){const b=document.createElement('button');b.type='button';b.className='mc325-context-action secondary';b.textContent='Exportar aporte JSON';b.addEventListener('click',()=>downloadText('aporte-'+item.id+'.json',JSON.stringify(item,null,2),'application/json'));actions.append(b);}return row;}
  async function estadosGit(items){
    let retirados={};try{const r=await fetch('data/retiros-github.json',{cache:'no-store'});if(r.ok)retirados=await r.json();}catch(_){}
    const secciones=[...new Set(items.filter(x=>x.githubQueue===true).map(x=>x.section))];
    await Promise.all(secciones.map(async sec=>{try{
      if(!publicable(sec))return;
      const r=await fetch('data/'+sec+'.json',{cache:'no-store'});if(!r.ok)throw new Error('Catálogo no disponible');
      const a=await r.json();if(!Array.isArray(a))throw new Error('Catálogo inválido');
      const ids=new Set(a.map(x=>String(x.id)));
      for(const item of items)if(item.githubQueue===true&&item.section===sec)item.estadoGit=Object.prototype.hasOwnProperty.call(retirados,'firebase-'+item.id)?'Retirado de GitHub':ids.has('firebase-'+item.id)?(location.hostname==='resistencia-de-materiales-uni.github.io'?'Publicado en GitHub':'Presente en catálogo local'):'Aprobado · En cola GitHub';
    }catch(e){for(const item of items)if(item.githubQueue===true&&item.section===sec)item.estadoGit='Aprobado · Estado por comprobar';}}));
  }
  async function misAportes(){if(!member)return openAccess();const uid=user?.uid,modal=modalAportes('Mis aportes'),body=modal.querySelector('[data-aportes-body]');body.textContent='Cargando aportes…';try{await cargarUnidadesAportes();const items=await (await aportesAPI()).listar(uid);await estadosGit(items);if(!modal.isConnected)return;body.replaceChildren();if(!items.length)body.textContent='Todavía no has enviado aportes.';else{const note=document.createElement('p');note.textContent='Hasta 100 aportes. Los estados se actualizan al abrir esta ventana.';body.append(note);for(const item of items)body.append(renderAporte(item));}}catch(e){body.textContent='No se pudieron consultar los aportes: '+(e.code||e.message);}}
  function setupReviewPage(){if(file!=='revision.html'||!isAdmin)return;const container=document.getElementById('mc325-review-list'),count=document.getElementById('mc325-review-count');if(!container||!count)return;const uid=user?.uid;let items=[],generation=0;window.MC325Seguimiento?.mount(document.getElementById('mc325-publicacion-estado'));
    const controles=document.createElement('div');controles.className='mc325-review-item';
    const procesar=document.createElement('button');procesar.type='button';procesar.className='mc325-context-action';procesar.textContent='Procesar cola de GitHub';
    const estadoDisparo=document.createElement('p');estadoDisparo.setAttribute('role','status');estadoDisparo.textContent='Solicita el procesamiento del siguiente aporte autorizado. No vuelve a subir contenido ni garantiza que se procese un aporte específico.';
    function mostrarEstadoDisparo(msg){estadoDisparo.textContent=msg;}
    controles.append(procesar,estadoDisparo);container.before(controles);
    const editorial=document.createElement('section');editorial.className='mc325-review-item';controles.after(editorial);import('./editorial-github.js?v=20261207-gestion1').then(a=>a.mount(editorial)).catch(()=>{editorial.textContent='No se pudo cargar el panel editorial.';});
    procesar.addEventListener('click',async()=>{if(procesar.disabled)return;procesar.disabled=true;mostrarEstadoDisparo('Solicitando inicio a GitHub…');try{mostrarEstadoDisparo(await solicitarPublicacionGitHub(uid));}finally{procesar.disabled=false;}});

    async function render(){const current=++generation;count.textContent='Cargando aportes compartidos…';container.replaceChildren();try{await cargarUnidadesAportes();const api=await aportesAPI();const result=await api.listar(uid,true);await estadosGit(result);if(current!==generation)return;items=result;count.textContent=items.length+' solicitudes recientes (máximo 100)';if(!items.length){container.textContent='No hay propuestas registradas.';return;}for(const item of items){const row=renderAporte(item,true),actions=row.querySelector('.mc325-review-actions');const label=document.createElement('label');label.textContent='Observación de revisión';const note=document.createElement('textarea');note.maxLength=2000;note.value=item.reviewNote;note.rows=3;note.style.cssText='display:block;width:100%;margin:8px 0 12px;padding:8px;font:inherit;';label.append(note);row.insertBefore(label,actions);if(publicable(item.section)){const detalle=document.createElement('details');const sum=document.createElement('summary');sum.textContent='Revisar texto exacto que se publicará';const pre=document.createElement('pre');pre.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;max-height:380px;overflow:auto;';pre.textContent=item.attachmentText||item.description;detalle.append(sum,pre);row.insertBefore(detalle,actions);}if(item.section==='examenes'){const ex=document.createElement('div');ex.innerHTML=camposExamen(item);row.insertBefore(ex,actions);}if(item.githubQueue===true){const info=document.createElement('p');info.textContent='Este aporte está autorizado para GitHub. Si ya se publicó, utiliza los controles de modo de edición para editar o retirar el material. Los errores de compilación pueden consultarse en GitHub Actions.';row.insertBefore(info,actions);const seguimiento=document.createElement('div');seguimiento.className='mc325-track-aporte';row.insertBefore(seguimiento,actions);window.MC325Seguimiento?.aporte(seguimiento,item);}for(const [act,text] of (item.githubQueue===true?[]:[['Aprobado',publicable(item.section)?(item.status==='Aprobado'?'Enviar a GitHub':'Aprobar y enviar a GitHub'):'Aprobar propuesta'],['Rechazado','Rechazar / retirar'],['Pendiente','Devolver a pendiente / retirar']])){const b=document.createElement('button');b.type='button';b.className='mc325-context-action'+(act!=='Aprobado'?' secondary':'');b.textContent=text;b.addEventListener('click',async()=>{let ex=null;try{if(act==='Aprobado'&&item.section==='examenes')ex=leerExamen(row);}catch(err){toast(err.message);return;}if(!confirm(act==='Aprobado'&&publicable(item.section)?('¿Autorizas que el contenido y el nombre del autor se almacenen en el repositorio PÚBLICO de GitHub? Incluye exámenes: el archivo será público aun si la interfaz exige sesión. No incluyas datos privados. Podrás editar o retirar el material una vez publicado.'):publicable(item.section)?'¿Guardar el estado '+act+' y retirar la publicación si existe?':'¿Guardar el estado '+act+'?'))return;row.querySelectorAll('button').forEach(x=>x.disabled=true);try{await api.revisar(uid,item.id,act,note.value.trim(),item.updated,ex);if(act==='Aprobado'&&publicable(item.section)){toast('Aporte aprobado y en cola. Solicitando inicio a GitHub…');const msg=await solicitarPublicacionGitHub(uid);mostrarEstadoDisparo(msg);toast(msg);}else toast('Revisión guardada.');await render();}catch(e){toast('No se pudo actualizar: '+(e.code||e.message));row.querySelectorAll('button').forEach(x=>x.disabled=false);}});actions.append(b);}const limpiar=document.createElement('button');limpiar.type='button';limpiar.className='mc325-context-action secondary';limpiar.textContent='Eliminar solicitud';limpiar.addEventListener('click',async()=>{if(!confirm('¿Eliminar definitivamente esta solicitud y su historial de revisión? Si ya está publicada o en cola de GitHub, el material se conservará.'))return;row.querySelectorAll('button').forEach(x=>x.disabled=true);try{await api.eliminarSolicitud(uid,item.id,item.updated);toast('Solicitud eliminada. El catálogo no se modificó.');await render();}catch(e){toast('No se pudo eliminar: '+(e.code||e.message));row.querySelectorAll('button').forEach(x=>x.disabled=false);}});actions.append(limpiar);container.append(row);}}catch(e){items=[];count.textContent='No se pudo cargar la revisión.';container.textContent=e.code||e.message;}}
    document.getElementById('mc325-refresh-queue')?.addEventListener('click',render);document.getElementById('mc325-export-queue')?.addEventListener('click',()=>downloadText('aportes-mc325.json',JSON.stringify(items,null,2),'application/json'));document.getElementById('mc325-export-old-queue')?.addEventListener('click',()=>downloadText('propuestas-mc325-local.json',JSON.stringify(readQueue(),null,2),'application/json'));render();
  }
  function mountNavHighlight(){const map={'index.html':'index.html','materiales.html':'materiales.html','ejercicios.html':'ejercicios.html','acerca.html':'acerca.html'};document.querySelectorAll('.mc325-toplinks a').forEach(a=>{if(a.getAttribute('href')===map[file])a.setAttribute('aria-current','page');});}
  document.addEventListener('click',e=>{
    const r=e.target.closest('[data-mc325-auth]');if(r){e.preventDefault();if(r.dataset.mc325Auth==='login')login(r);else if(r.dataset.mc325Auth==='logout')logout(r);else if(r.dataset.mc325Auth==='cancel'&&!localAuthAction)closeAccess();return;}
    const corr=e.target.closest('[data-mc325-mis-correcciones]');if(corr){e.preventDefault();if(member){import(new URL('js/correcciones-mc325.js?v=20261208-c4',baseURL).href).then(()=>window.MC325Correcciones.mias()).catch(()=>toast('No se pudo abrir Mis correcciones.'));}return;}
    const mine=e.target.closest('[data-mc325-mis-aportes]');if(mine){e.preventDefault();misAportes();return;}
    const b=e.target.closest('[data-mc325-propose]');if(b){e.preventDefault();proposeForm(b.dataset.mc325Propose);return;}
    const n=e.target.closest('[data-mc325-native]');if(n){e.preventDefault();activateNative(n.dataset.mc325Native);return;}
  });

  function mountSharedFooter(){
    let footer=document.querySelector('.mc325-main-footer');
    if(!footer){
      footer=document.createElement('footer');
      footer.className='mc325-main-footer';
      footer.innerHTML='<strong>Universidad Nacional de Ingeniería · Facultad de Ingeniería Mecánica</strong><span>MC325 · 2026</span>';
      document.body.appendChild(footer);
    }else{
      const strong=footer.querySelector('strong')||document.createElement('strong');
      const span=footer.querySelector('span')||document.createElement('span');
      strong.textContent='Universidad Nacional de Ingeniería · Facultad de Ingeniería Mecánica';
      span.textContent='MC325 · 2026';
      if(!strong.parentNode) footer.appendChild(strong);
      if(!span.parentNode) footer.appendChild(span);
    }
  }
  function init(){if(member)document.querySelector('.mc325-group-uni')?.setAttribute('open','');mountAccount();mountAuthPage();mountMobileMenu();mountSearch();mountNavHighlight();setupContextActions();fixMaterialUnit();setupReviewPage();mountSharedFooter();
    // El lateral dinámico se necesita en TODAS las páginas que usan la barra,
    // incluso Recursos, Foro y Contacto. Los lectores siguen siendo los originales.
    ready=true;if(pendingAccess){pendingAccess=false;openAccess();}
    if(document.querySelector('.mc325-side-nav')){
      const hoja=document.createElement('link');hoja.rel='stylesheet';
      hoja.href='navegacion-lateral-mc325.css?v=20261117-hibrido-v8';document.head.appendChild(hoja);
      const modulo=document.createElement('script');modulo.src='js/navegacion-lateral-mc325.js?v=problemas-propuestos';
      modulo.defer=true;document.head.appendChild(modulo);
    }

  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
})();
