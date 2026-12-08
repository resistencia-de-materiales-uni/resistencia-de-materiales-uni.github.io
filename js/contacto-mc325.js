/* MC325 — Contacto UNI: lectura compartida y edición directa en Firestore. */
(function () {
  'use strict';

  const DATA_URL = 'data/contacto.json';
  const FALLBACK = {
    version: 1,
    docente: { nombre: 'Ing. Capcha Molina, Eden', correo: '', celular: '', mostrarCorreo: false, mostrarCelular: false },
    delegado: { nombre: '', correo: '', celular: '', mostrarCorreo: false, mostrarCelular: false },
    curso: { nombre: 'MC325 · Resistencia de Materiales II', ciclo: '2026 - 2', horario: 'Lun · Mié · Vie, 09:00 – 11:00' }
  };

  function str(value, limit) { return String(value == null ? '' : value).trim().slice(0, limit || 300); }
  function normalizeProfile(value, original) {
    const p = value && typeof value === 'object' ? value : {};
    return {
      nombre: str(p.nombre == null ? original.nombre : p.nombre, 130),
      correo: str(p.correo, 160),
      celular: str(p.celular, 40),
      mostrarCorreo: p.mostrarCorreo === true,
      mostrarCelular: p.mostrarCelular === true
    };
  }
  function normalize(value) {
    const v = value && typeof value === 'object' ? value : {};
    const c = v.curso && typeof v.curso === 'object' ? v.curso : {};
    return {
      version: 1,
      docente: normalizeProfile(v.docente, FALLBACK.docente),
      delegado: normalizeProfile(v.delegado, FALLBACK.delegado),
      curso: {
        nombre: str(c.nombre == null ? FALLBACK.curso.nombre : c.nombre, 150),
        ciclo: str(c.ciclo == null ? FALLBACK.curso.ciclo : c.ciclo, 65),
        horario: str(c.horario == null ? FALLBACK.curso.horario : c.horario, 240)
      }
    };
  }
  function publicData(value) {
    const d = normalize(value);
    ['docente', 'delegado'].forEach(role => {
      if (!d[role].mostrarCorreo) d[role].correo = '';
      if (!d[role].mostrarCelular) d[role].celular = '';
    });
    return d;
  }
  function validate(data) {
    for (const role of ['docente','delegado']) {
      const v=data[role];
      if (v.mostrarCorreo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.correo)) throw new Error('Correo inválido en '+role+'.');
      if (v.mostrarCelular && (getPhoneDigits(v.celular).length < 10 || getPhoneDigits(v.celular).length > 15)) throw new Error('Celular inválido en '+role+'.');
    }
    if (!data.curso.nombre || !data.curso.ciclo || !data.curso.horario) throw new Error('Completa la información del curso.');
  }
  function copy(data) { return normalize(JSON.parse(JSON.stringify(data))); }
  const state = { published: publicData(FALLBACK), current: publicData(FALLBACK), revision: 0, error: '', admin: false, busy: false, initialized: false };
  const isPage = document.body?.hasAttribute('data-contacto-mc325');
  // Compatibilidad con el antiguo exportador unificado: Contacto ya no genera ZIP.
  if (!isPage) {
    window.MC325Contacto = { ready: Promise.resolve(), getState: () => ({...state}), isPending: () => false,
      getExportData: () => { throw new Error('Contacto se administra directamente desde Firebase.'); } };
    return;
  }
  let api, uid;
  async function load() {
    try {
      const f = await import('./firebase-mc325.js?v=20261202-auth2');
      await f.auth.authStateReady();
      const user = f.auth.currentUser;
      if (!user?.emailVerified) throw new Error('Inicia sesión con tu cuenta UNI.');
      uid = user.uid;
      const role = await f.obtenerRol(user);
      if (role !== 'admin' && role !== 'student') throw new Error('Acceso reservado a la comunidad UNI.');
      state.admin = role === 'admin';
      api = await import('./contacto-firebase.js?v=20261208-e3');
      const actual = await api.leerContacto();
      if (f.auth.currentUser?.uid !== uid) throw new Error('Cambió la sesión. Recarga la página.');
      if (actual) {
        state.published = publicData(actual.datos); state.revision = actual.revision; state.initialized = true;
      } else {
        const response = await fetch(DATA_URL, {cache: 'no-store'});
        if (!response.ok) throw new Error('No se pudo leer la información inicial.');
        // Nunca mostrar correos/teléfonos de la copia estática antigua.
        const initial = normalize(await response.json());
        for (const role of ['docente','delegado']) {
          initial[role].correo = ''; initial[role].celular = '';
          initial[role].mostrarCorreo = false; initial[role].mostrarCelular = false;
        }
        state.published = initial;
      }
      state.current = copy(state.published);
      f.observarSesion(next => { if (next?.uid !== uid) { state.admin = false; state.current = publicData(FALLBACK); render(); admin.hidden = true; populateAll(); } });
    } catch (error) { state.error = 'No se pudo cargar Contacto: ' + (error.message || error.code); state.admin = false; }
    return state;
  }
  async function saveData(data) {
    if (!state.admin || state.error || !api || state.busy) throw new Error('No se puede guardar. Comprueba tu sesión y recarga.');
    state.busy = true;
    try {
      const updated = publicData(data);
      validate(updated);
      const rev = await api.guardarContacto(updated, state.revision, uid);
      if (!state.admin) throw new Error('Cambió la sesión. Recarga la página.');
      state.revision = rev; state.initialized = true;
      state.published = copy(updated); state.current = copy(updated);
      window.MC325Curso?.actualizar({docente:updated.docente.nombre,ciclo:updated.curso.ciclo,revision:rev});
    } finally { state.busy = false; }
  }
  async function save(section,value) {
    if (!state.initialized) throw new Error('Primero importa el respaldo inicial de Contacto.');
    const updated = copy(state.published); updated[section] = value;
    await saveData(updated);
  }
  const byId = id => document.getElementById(id);
  const text = (id, value) => { const node = byId(id); if (node) node.textContent = value; };
  const setHidden = (id, hidden) => { const node = byId(id); if (node) node.hidden = hidden; };
  const setHref = (id, url) => { const node = byId(id); if (node) node.href = url; };
  const showMessage = (message, isError) => {
    const node = byId('contacto-mensaje');
    if (!node) return;
    node.textContent = message;
    node.classList.toggle('contacto-error', !!isError);
    node.hidden = false;
  };
  const hideMessage = () => setHidden('contacto-mensaje', true);
  const getPhoneDigits = phone => {
    let digits = str(phone, 40).replace(/\D/g, '');
    if (digits.length === 9 && digits.startsWith('9')) digits = '51' + digits;
    return digits;
  };
  function initials(name, fallback) {
    const words = str(name).replace(/^(ing\.?|ingeniero|dra?\.?|prof\.?|mg\.?|msc\.?|dr\.?|lic\.?)\s+/ig, '').split(/[\s,]+/).filter(Boolean);
    if (!words.length) return fallback;
    return (words.length > 1 ? words[0][0] + words[1][0] : words[0][0]).toUpperCase();
  }
  function renderProfile(role) {
    const p = state.current[role];
    text(role + '-nombre-publico', p.nombre || (role === 'docente' ? 'Docente por asignar' : 'Delegado por asignar'));
    text(role + '-avatar-publico', initials(p.nombre, role === 'docente' ? 'D' : 'D'));
    const emailShown = p.mostrarCorreo && !!p.correo;
    const phoneShown = p.mostrarCelular && !!p.celular;
    setHidden(role + '-correo-publico', !emailShown);
    setHidden(role + '-celular-publico', !phoneShown);
    setHidden(role + '-separador-correo', !emailShown);
    setHidden(role + '-separador-celular', !phoneShown);
    if (!emailShown) { text(role + '-texto-correo', ''); setHref(role + '-btn-correo', '#'); }
    if (!phoneShown) { text(role + '-texto-celular', ''); setHref(role + '-btn-llamar', '#'); setHref(role + '-btn-whatsapp', '#'); }
    if (emailShown) {
      text(role + '-texto-correo', p.correo);
      setHref(role + '-btn-correo', 'mailto:' + encodeURIComponent(p.correo).replace(/%40/g, '@'));
    }
    if (phoneShown) {
      text(role + '-texto-celular', p.celular);
      const digits = getPhoneDigits(p.celular);
      setHref(role + '-btn-llamar', 'tel:+' + digits);
      setHref(role + '-btn-whatsapp', 'https://wa.me/' + digits);
    }
  }
  function render() {
    renderProfile('docente');
    renderProfile('delegado');
    text('contacto-curso-nombre-publico', state.current.curso.nombre);
    text('contacto-curso-ciclo-publico', state.current.curso.ciclo);
    text('contacto-curso-horario-publico', state.current.curso.horario);
    // La barra lateral se actualiza desde el documento público compartido.
    window.MC325Curso?.render();
    text('delegado-descripcion-publica', 'Delegado del curso · Ciclo ' + state.current.curso.ciclo);
    if (state.error) showMessage(state.error, true);
    else if (!state.initialized) showMessage(state.admin ? 'Importa el respaldo inicial desde modo de edición para habilitar la edición.' : 'Los datos de contacto aún no han sido inicializados.', false);
    else hideMessage();
    byId('contacto-importacion').hidden = !state.admin || state.initialized;
    for (const section of ['docente','delegado','curso']) byId('contacto-form-'+section).querySelector('[type=submit]').disabled = !state.admin || !state.initialized;
  }
  function populate(formId, section) {
    const form = byId(formId);
    const data = state.current[section];
    Array.from(form.elements).forEach(control => {
      if (!control.name || !(control.name in data)) return;
      if (control.type === 'checkbox') control.checked = data[control.name];
      else control.value = data[control.name];
    });
  }
  function populateAll() {
    populate('contacto-form-docente', 'docente');
    populate('contacto-form-delegado', 'delegado');
    populate('contacto-form-curso', 'curso');
  }
  function formData(form, section) {
    const result = {};
    if (section === 'curso') {
      ['nombre', 'ciclo', 'horario'].forEach(key => { result[key] = str(form.elements.namedItem(key).value, key === 'horario' ? 240 : 150); });
      if (!result.nombre || !result.ciclo || !result.horario) throw new Error('Completa los tres datos de Información del Curso.');
      return result;
    }
    result.nombre = str(form.elements.namedItem('nombre').value, 130);
    result.mostrarCorreo = form.elements.namedItem('mostrarCorreo').checked;
    result.mostrarCelular = form.elements.namedItem('mostrarCelular').checked;
    // No almacenar datos cuya visibilidad esté desactivada.
    result.correo = result.mostrarCorreo ? str(form.elements.namedItem('correo').value, 160) : '';
    result.celular = result.mostrarCelular ? str(form.elements.namedItem('celular').value, 40) : '';
    if (!result.nombre) throw new Error('Indica el nombre de ' + (section === 'docente' ? 'docente' : 'delegado') + '.');
    if (result.mostrarCorreo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(result.correo)) throw new Error('Para mostrar el correo, introduce una dirección válida.');
    if (result.mostrarCelular && (getPhoneDigits(result.celular).length < 10 || getPhoneDigits(result.celular).length > 15)) throw new Error('Para mostrar el celular, escribe un número válido con prefijo internacional; por ejemplo, +51 999 999 999.');
    return result;
  }

  const admin = byId('contacto-admin-panel');
  byId('contacto-toggle-admin').addEventListener('click', () => {
    if (!state.admin || state.error) return;
    admin.hidden = !admin.hidden;
    byId('contacto-toggle-admin').setAttribute('aria-expanded', String(!admin.hidden));
    byId('contacto-toggle-admin').innerHTML=admin.hidden?'<i class="fa-solid fa-lock"></i> Gestionar contacto':'<i class="fa-solid fa-lock-open"></i> Cerrar gestión';
    if (!admin.hidden) populateAll();
  });
  ['docente', 'delegado', 'curso'].forEach(section => {
    const form = byId('contacto-form-' + section);
    form.addEventListener('submit', async event => {
      event.preventDefault();
      try {
        await save(section, formData(form, section));
        render();
        populateAll();
        showMessage('Cambios de ' + (section === 'curso' ? 'Información del Curso' : section) + ' publicados correctamente en Firebase.', false);
      } catch (error) { showMessage(error.message, true); }
    });
    byId('contacto-cancelar-' + section).addEventListener('click', () => {
      populate(form.id, section);
      showMessage('Formulario restaurado al último estado guardado; no se han realizado cambios.', false);
    });
  });
  byId('contacto-importar').addEventListener('click', async () => {
    try {
      if (state.initialized) throw new Error('Contacto ya fue inicializado.');
      const file = byId('contacto-respaldo').files[0];
      if (!file || file.size > 20000) throw new Error('Selecciona el respaldo JSON de Contacto (máximo 20 KB).');
      const raw = JSON.parse(await file.text());
      if (raw.version !== 1 || !raw.docente || !raw.delegado || !raw.curso) throw new Error('El archivo no es un respaldo válido de Contacto.');
      await saveData(raw); render(); populateAll();
      showMessage('Contacto inicializado correctamente. Los datos ya están disponibles para la comunidad UNI.', false);
    } catch (error) { showMessage(error.message, true); }
  });
  load().then(() => { render(); populateAll(); });
})();
