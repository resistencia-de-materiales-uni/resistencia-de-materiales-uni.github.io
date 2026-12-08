/* E.3 — Información pública del curso. Una fuente para todas las barras laterales. */
(() => {
  'use strict';
  const url = new URL('firebase-mc325.js?v=20261202-auth2', document.currentScript.src).href;
  const key = 'mc325-curso-publico-e3-v1', ttl = 300000;
  let current = null, confirmed = false;
  const tokens = new WeakMap();
  const valid = x => x && typeof x.docente === 'string' && x.docente.length <= 130 && typeof x.ciclo === 'string' && x.ciclo.length > 0 && x.ciclo.length <= 65 && Number.isSafeInteger(x.revision) && x.revision > 0;
  function decode(x) { return valid(x) ? {docente:x.docente,ciclo:x.ciclo,revision:x.revision} : null; }
  function render() {
    if (!current) return;
    document.querySelectorAll('[data-mc325-curso-docente]').forEach(n => { n.textContent = current.docente || 'Docente por asignar'; });
    document.querySelectorAll('[data-mc325-curso-ciclo]').forEach(n => { n.textContent = current.ciclo; });
  }
  function accept(x, store = true) {
    const next = decode(x); if (!next) return false;
    if (current && next.revision < current.revision) return false;
    current = next; confirmed = true; render();
    if (store) try { sessionStorage.setItem(key, JSON.stringify({value:next,at:Date.now()})); } catch (_) {}
    return true;
  }
  let cached = null;
  try { cached = JSON.parse(sessionStorage.getItem(key) || 'null'); } catch (_) {}
  const reload = performance.getEntriesByType?.('navigation')?.[0]?.type === 'reload';
  const fresh = cached && Number.isFinite(cached.at) && Date.now() >= cached.at && Date.now()-cached.at < ttl && valid(cached.value);
  if (fresh && !reload) accept(cached.value,false);
  const ready = (async () => {
    if (confirmed && !reload) return current;
    try {
      const {db} = await import(url);
      const {doc,getDocFromServer} = await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js');
      const snap = await getDocFromServer(doc(db,'configuracion_publica','curso'));
      if (snap.exists()) accept(snap.data());
      else { try {sessionStorage.removeItem(key);} catch (_) {} }
    } catch (err) { console.warn('MC325 información general no disponible:',err); }
    return current;
  })();
  const examCycle = () => {
    const v = current?.ciclo?.replace(/\s+/g,'');
    return confirmed && /^\d{4}-[12]$/.test(v || '') ? v : '';
  };
  function rellenar(input) {
    if (!input) return;
    const token = {}; tokens.set(input,token);
    // No modificar un valor histórico, escrito por el usuario o de un formulario que ya se cerró.
    if (input.value) return;
    let touched = false;
    const touch = () => { touched = true; };
    input.addEventListener('input',touch,{once:true});
    input.addEventListener('change',touch,{once:true});
    function fill() {
      if (tokens.get(input) === token && input.isConnected && !touched && !input.value && !input.closest('[hidden]')) input.value = examCycle();
    }
    fill(); ready.then(fill).finally(() => {input.removeEventListener('input',touch);input.removeEventListener('change',touch);});
  }
  window.MC325Curso = {ready, cicloExamen:examCycle, rellenar, actualizar:accept, render};
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded',render,{once:true}); else render();
})();
