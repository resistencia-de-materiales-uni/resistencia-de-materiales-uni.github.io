/* Créditos institucionales: lectura pública, escritura controlada por reglas de Firestore. */
(() => {
  'use strict';
  const root = document.documentElement;
  const $ = id => document.getElementById(id);
  const toggle = $('about-admin-toggle'), editor = $('about-editor'), form = $('about-form');
  if (!toggle || !editor || !form) return;
  const team = $('about-team'), docente = $('about-docente');
  const fieldTeacher = $('about-edit-docente'), fieldTeam = $('about-edit-team');
  const defaults = { docente: docente.textContent.trim(), integrantes: [...team.querySelectorAll('strong')].map(n=>n.textContent.trim()).join('\n'), revision:0 };
  let state = defaults, baseRevision = null, api, firebase, loaded=false, saving=false;
  const admin = () => root.dataset.mc325Role === 'admin';
  const status = (id, message) => { const el=$(id); el.textContent=message; el.hidden=!message; };
  const names = text => text.split(/\r?\n/).map(n=>n.trim()).filter(Boolean);
  function render(value){
    docente.textContent=value.docente;
    // Los créditos son históricos; la barra lateral usa la configuración vigente.
    team.replaceChildren(...names(value.integrantes).map(n=>{
      const li=document.createElement('li'), icon=document.createElement('i'), strong=document.createElement('strong');
      icon.className='fa-solid fa-user-graduate'; icon.setAttribute('aria-hidden','true'); strong.textContent=n; li.append(icon,strong); return li;
    }));
  }
  function close(){editor.hidden=true; toggle.setAttribute('aria-pressed','false'); toggle.innerHTML='<i class="fa-solid fa-lock" aria-hidden="true"></i> Gestionar proyecto'; baseRevision=null; fieldTeacher.value=''; fieldTeam.value=''; status('about-edit-status','');}
  function sync(){toggle.hidden=!admin()||!loaded; if(!admin())close();}
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-mc325-role']});
  function open(){if(!admin()||!loaded||saving)return; baseRevision=state.revision; fieldTeacher.value=state.docente; fieldTeam.value=state.integrantes; editor.hidden=false; toggle.setAttribute('aria-pressed','true');toggle.innerHTML='<i class="fa-solid fa-lock-open" aria-hidden="true"></i> Cerrar gestión'; fieldTeacher.focus();}
  toggle.addEventListener('click',()=>{if(saving)return; if(editor.hidden)open();else close();});
  $('about-cancel').addEventListener('click',()=>{if(!saving)close();});
  function decode(snap){if(!snap.exists())return defaults; const x=snap.data(); if(typeof x.docente!=='string'||typeof x.integrantes!=='string'||!Number.isSafeInteger(x.revision)||x.revision<1||!x.docente.trim()||!names(x.integrantes).length)throw new Error('Créditos compartidos inválidos.');return x;}
  const ref = ()=>api.doc(firebase.db,'configuracion_publica','creditos');
  async function refresh(){state=decode(await api.getDocFromServer(ref()));render(state);loaded=true;status('about-load-status','');sync();}
  form.addEventListener('submit',async e=>{
    e.preventDefault(); if(!admin()||!loaded||saving||baseRevision===null)return;
    const doc=fieldTeacher.value.trim(), list=names(fieldTeam.value), integrantes=list.join('\n'), expected=baseRevision;
    if(!doc||doc.length>160||!list.length||list.length>20||list.some(n=>n.length>160)||integrantes.length>3200){status('about-edit-status','Introduce un docente y entre 1 y 20 integrantes (máximo 160 caracteres por nombre).');return;}
    if(new Set(list.map(n=>n.toLocaleLowerCase('es'))).size!==list.length){status('about-edit-status','Hay nombres repetidos. Corrígelos antes de guardar.');return;}
    if(!confirm('¿Guardar los créditos? Los nombres se mostrarán públicamente.'))return;
    saving=true; $('about-save').disabled=true; $('about-cancel').disabled=true; toggle.disabled=true;
    status('about-edit-status','Guardando…');
    try{
      // No confiar en el atributo visual: revalidación de rol y reglas del servidor.
      const user=firebase.auth.currentUser; if(!user||await firebase.obtenerRol(user)!=='admin'||firebase.auth.currentUser?.uid!==user.uid)throw new Error('No tienes permiso de administrador.');
      const next=await api.runTransaction(firebase.db,async tx=>{
        const before=decode(await tx.get(ref())); if(before.revision!==expected)throw new Error('Otro administrador modificó los créditos. Copia tus cambios y recarga la página antes de volver a editar.');
        const value={docente:doc,integrantes,revision:expected+1}; tx.set(ref(),{...value,actualizado:api.serverTimestamp()});return value;
      });
      state=next; render(state); if(admin()&&!editor.hidden){baseRevision=next.revision;status('about-edit-status','Cambios guardados. Ya están disponibles para todos los visitantes al cargar la página.');}
    }catch(err){if(admin()&&!editor.hidden)status('about-edit-status',err.code==='permission-denied'?'No se pudo guardar: revisa tus permisos y las reglas de Firestore.':String(err.message||err));}
    finally{saving=false; $('about-save').disabled=false; $('about-cancel').disabled=false;toggle.disabled=false;sync();}
  });
  (async()=>{
    try{
      // Misma URL que acceso-mc325.js para reutilizar la aplicación Firebase inicializada.
      firebase=await import(new URL('firebase-mc325.js?v=20261202-auth2',document.currentScript?.src||new URL('js/acerca-mc325.js',location.href)).href);
      api=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js');
      await refresh();
    }catch(err){status('about-load-status','No se pudieron cargar los créditos compartidos. Se muestra la versión incluida en la página. Recarga para reintentar.');console.warn('MC325 créditos:',err);}
  })();
})();
