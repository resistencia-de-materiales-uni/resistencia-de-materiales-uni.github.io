/* MC325 · Interfaz de Ejercicios Resueltos
   Las operaciones de escritura son SOLO locales hasta disponer de Firebase.
   El botón modo de edición NO constituye autorización de servidor.
 */
(function () {
  'use strict';
  const D = window.MC325EjerciciosDatos;
  const $ = id => document.getElementById(id);
  const estado = {
    publicados: [], nube: [], unidades: [], ejercicios: [], admin: false,
    editorRol: null, editandoId: null, seleccionadoId: null,
    modalUrl: null, modalReturnFocus: null, bodyOverflow: null,
    recorridoDesdeCurso: false, lecturaVersion: 0
  };
  // Contexto de la visita desde un capítulo. Nunca usamos URLs de terceros:
  // el destino se construye exclusivamente como materiales.html?articulo=ID.
  const paramsVisita = new URLSearchParams(window.location.search);
  const ejercicioDeOrigen = paramsVisita.get('ejercicio');
  const capituloOrigen = paramsVisita.get('capituloOrigen');
  const capituloSiguiente = paramsVisita.get('siguienteCapitulo');
  const cambiaUnidad = paramsVisita.get('siguienteUnidad') === '1';
  const idValido = v => typeof v === 'string' && v.length > 0 && v.length <= 160 && /^[a-zA-Z0-9_-]+$/.test(v);
  function configurarRecorrido(sufijo, ejercicioId) {
    const nav = $(`mc325-recorrido-${sufijo}`);
    if (!nav) return;
    const corresponde = idValido(capituloOrigen) && (
      String(ejercicioId) === ejercicioDeOrigen ||
      (sufijo === 'lector' && estado.recorridoDesdeCurso && ejercicioId !== null)
    );
    nav.hidden = !corresponde;
    if (!corresponde) return;
    $(`mc325-volver-${sufijo}`).href = `materiales.html?articulo=${encodeURIComponent(capituloOrigen)}`;
    const siguiente = $(`mc325-siguiente-${sufijo}`);
    siguiente.hidden = !idValido(capituloSiguiente);
    if (!siguiente.hidden) {
      siguiente.href = `materiales.html?articulo=${encodeURIComponent(capituloSiguiente)}`;
      siguiente.querySelector('span').textContent = sufijo === 'lector'
        ? (cambiaUnidad ? 'Siguiente unidad del curso' : 'Siguiente capítulo de teoría')
        : (cambiaUnidad ? 'Siguiente unidad del curso' : 'Siguiente capítulo');
    }
  }
  const escapar = (v) => String(v ?? '').replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const normalizar = texto => String(texto ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es').replace(/\s+/g,' ').trim();
  const rutaImagenValida = ruta => typeof ruta === 'string' && /^ejercicios\/enunciados\/[a-zA-Z0-9_.-]+\.(png|jpe?g|webp)$/i.test(ruta);
  const rutaPdfValida = ruta => typeof ruta === 'string' && /^ejercicios\/pdfs\/[a-zA-Z0-9_.-]+\.pdf$/i.test(ruta);
  const tieneEnunciadoMarkdown = e => typeof e.enunciadoMarkdown === 'string' && Boolean(e.enunciadoMarkdown.trim());
  const tieneImagenEnunciado = e => Boolean(e.enunciadoLocalId || rutaImagenValida(e.enunciadoRuta));
  const tieneEnunciado = e => e.formato === 'web' && (tieneEnunciadoMarkdown(e) || tieneImagenEnunciado(e));
  function setEstado(t, error=false) { $('ex-estado').textContent = t; $('ex-estado').classList.toggle('ex-error',error); }
  function nombreUnidad(id) { const idx=estado.unidades.findIndex(u=>u.id === id); return idx<0?'Unidad sin clasificar':`Unidad ${idx+1}: ${estado.unidades[idx].nombre}`; }
  function formatoFecha(valor) { if(!valor) return ''; const fecha=new Date(valor); return Number.isNaN(fecha.getTime())?'':fecha.toLocaleDateString('es-PE',{day:'2-digit',month:'short',year:'numeric'}); }
  function cambiarVista(vista) {
    $('ex-lista').hidden=vista!=='lista'; $('ex-lector').hidden=vista!=='lector';
    if (vista!=='lector') {
      estado.seleccionadoId=null;
      estado.recorridoDesdeCurso=false;
      estado.lecturaVersion++;
      limpiarIndice();
      configurarNavegacionEjercicios(null);
      configurarRecorrido('lector', null);
    }
    document.querySelector('.content-area').scrollTo?.({top:0,behavior:vista==='lector'?'instant':'smooth'});
  }
  function actualizar() { const base=D.combinar(estado.publicados).filter(MC325Publicaciones.vigente); estado.ejercicios=[...base,...estado.nube.filter(n=>!base.some(a=>String(a.id)===String(n.id)))]; renderizar(); }
  function crearCard(e, indiceUnidad, totalUnidad, bloqueadoPorBusqueda=false) {
    const esWeb=e.formato==='web';
    const icono=esWeb?'fa-book-open':'fa-file-pdf';
    const etiqueta=esWeb?'WEB':'PDF';
    const clase=esWeb?'web':'pdf';
    const titulo=escapar(e.titulo);
    const detalles=escapar(e.descripcion || (esWeb?'Solución paso a paso en Markdown + LaTeX':'Documento PDF con enunciado y solución'));
    return `<article class="ex-card" data-ejercicio="${escapar(e.id)}">
      <div class="ex-fileicon ex-format-${clase}"><i class="fa-solid ${icono}" aria-hidden="true"></i><span>${etiqueta}</span></div>
      <div class="ex-card-body">
        <div class="ex-tags"><span class="ex-tag ${e.origen==='clase'?'ex-tag-clase':'ex-tag-aporte'}">${e.origen==='clase'?'Hecho en clase':'Aporte estudiantil'}</span></div>
        <h4 class="ex-card-title" data-accion="leer" data-id="${escapar(e.id)}" role="button" tabindex="0">${titulo}</h4>
        <p class="ex-card-desc">${detalles}</p>
        <div class="ex-meta">${escapar(e.autor||'Sin autor')}${formatoFecha(e.fecha)?` · ${formatoFecha(e.fecha)}`:''}</div>
      </div>
      <div class="ex-card-actions">
        ${estado.admin&&MC325Publicaciones.modoDocente()?`<div class="ex-mover-ejercicio" role="group" aria-label="Cambiar el orden de ${titulo}">
          <button class="ex-mover-btn" type="button" data-accion="subir" data-id="${escapar(e.id)}" aria-label="Subir ${titulo}" title="Subir este ejercicio" ${indiceUnidad<=0 || bloqueadoPorBusqueda || !MC325Publicaciones.ordenListo('ejercicios')?'disabled':''}><i class="fa-solid fa-arrow-up" aria-hidden="true"></i></button>
          <button class="ex-mover-btn" type="button" data-accion="bajar" data-id="${escapar(e.id)}" aria-label="Bajar ${titulo}" title="Bajar este ejercicio" ${indiceUnidad>=totalUnidad-1 || bloqueadoPorBusqueda || !MC325Publicaciones.ordenListo('ejercicios')?'disabled':''}><i class="fa-solid fa-arrow-down" aria-hidden="true"></i></button>
        </div><button class="ex-btn ex-btn-subtle ex-btn-mini" type="button" data-accion="editar" data-id="${escapar(e.id)}" title="Editar ejercicio"><i class="fa-solid fa-pen"></i> Editar</button><button class="ex-btn ex-btn-danger ex-btn-mini" type="button" data-accion="borrar" data-id="${escapar(e.id)}" title="Eliminar ejercicio"><i class="fa-solid fa-trash"></i></button>`:''}
        ${esWeb?`<button class="ex-btn ex-btn-mini ex-btn-preview" type="button" data-accion="enunciado" data-id="${escapar(e.id)}" ${tieneEnunciado(e)?'':'disabled title="Este ejercicio no tiene enunciado separado"'}><i class="fa-regular fa-image" aria-hidden="true"></i> Enunciado</button>`:''}
        <button class="ex-btn ex-btn-mini" type="button" data-accion="leer" data-id="${escapar(e.id)}">${esWeb?'Leer solución':'Ver PDF'}</button>
        ${!e.publicacionId&&estado.publicados.some(p=>String(p.id)===String(e.id))?MC325Correcciones.markup('ejercicios',e.id,e.titulo,esWeb?'web':'documento'):''}
      </div>
    </article>`;
  }
  // El orden editorial se guarda por unidad (WEB y PDF juntos).
  // Los ejercicios antiguos sin "orden" conservan inicialmente el criterio
  // previo de fecha más reciente; los nuevos se añaden al final de la unidad
  // cuando ya existe un orden manual.
  const fechaEjercicio = e => Date.parse(e.fecha||0)||0;
  const posicionEditorial = e => Number.isSafeInteger(e.orden) && e.orden>=0 ? e.orden : Number.MAX_SAFE_INTEGER;
  const esProblemaPropuesto = e => e.unidad==='unidad4' && e.seccion==='propuestos';
  function compararSeccion(a,b) { return Number(esProblemaPropuesto(a))-Number(esProblemaPropuesto(b)); }
  function compararOrdenEditorial(a,b) {
    return compararSeccion(a,b) || (a.unidad===b.unidad?MC325Publicaciones.prioridad('ejercicios',a.unidad,a.id,b.id):0) || posicionEditorial(a)-posicionEditorial(b)
      || fechaEjercicio(b)-fechaEjercicio(a)
      || String(a.id).localeCompare(String(b.id));
  }
  function ordenarEjercicios(arr) {
    const orden=$('ex-orden').value;
    return arr.sort((a,b)=>compararSeccion(a,b) || (esProblemaPropuesto(a) ? compararOrdenEditorial(a,b) : orden==='titulo'
      ? String(a.titulo).localeCompare(String(b.titulo),'es')
      : orden==='antiguos'
        ? fechaEjercicio(a)-fechaEjercicio(b)
        : orden==='recientes'
          ? fechaEjercicio(b)-fechaEjercicio(a)
          : compararOrdenEditorial(a,b)));
  }
  // Las flechas funcionan exclusivamente dentro de la misma unidad.
  // Guardar solo los registros cuya posición cambió evita alterar ejercicios
  // de otras unidades y conserva Markdown/PDF/enunciados sin reescribirlos.
  function moverEjercicio(id, desplazamiento) {
    if(!estado.admin||!MC325Publicaciones.modoDocente()||![-1,1].includes(desplazamiento)||$('ex-buscar').value.trim()||$('ex-orden').value!=='personalizado')return;
    const e=estado.ejercicios.find(x=>String(x.id)===String(id));if(!e)return;
    const grupo=estado.ejercicios.filter(x=>x.unidad===e.unidad).sort(compararOrdenEditorial);
    const vecino=grupo[grupo.findIndex(x=>String(x.id)===String(id))+desplazamiento];
    if(vecino && !compararSeccion(e,vecino))MC325Publicaciones.mover('ejercicios',e.unidad,grupo.map(x=>String(x.id)),id,vecino.id);
  }
  function unidadesEnOrden(arr) {
    const ordenUnidad=new Map(estado.unidades.map((u,i)=>[u.id,i]));
    return [...new Set(arr.map(e=>e.unidad))].sort((a,b)=>
      (ordenUnidad.get(a)??Number.MAX_SAFE_INTEGER)-(ordenUnidad.get(b)??Number.MAX_SAFE_INTEGER)
      || String(a).localeCompare(String(b),'es'));
  }
  // Incluye solamente artículos Markdown + LaTeX, incluso cuando se llega
  // desde el enlace de un capítulo o el listado tiene una búsqueda activa.
  // Los PDF nunca forman parte de la secuencia.
  function secuenciaEjerciciosWeb() {
    const web=estado.ejercicios.filter(e=>e.formato==='web');
    return unidadesEnOrden(web).flatMap(unidad=>ordenarEjercicios(web.filter(e=>e.unidad===unidad)));
  }
  function configurarNavegacionEjercicios(ejercicio) {
    const nav=$('mc325-nav-ejercicios');
    const anteriorBtn=$('mc325-ej-anterior');
    const siguienteBtn=$('mc325-ej-siguiente');
    nav.hidden=true;
    anteriorBtn.hidden=true; siguienteBtn.hidden=true;
    delete anteriorBtn.dataset.ejercicioId;
    delete siguienteBtn.dataset.ejercicioId;
    if (!ejercicio || ejercicio.formato!=='web') return;
    const secuencia=secuenciaEjerciciosWeb();
    const indice=secuencia.findIndex(e=>String(e.id)===String(ejercicio.id));
    if (indice<0) return;
    const anterior=indice>0?secuencia[indice-1]:null;
    const siguiente=indice+1<secuencia.length?secuencia[indice+1]:null;
    nav.hidden=!anterior&&!siguiente;
    if (anterior) {
      anteriorBtn.hidden=false;
      anteriorBtn.dataset.ejercicioId=String(anterior.id);
      anteriorBtn.querySelector('span').textContent=anterior.unidad===ejercicio.unidad?'Ejercicio anterior':'Ejercicio de la unidad anterior';
      anteriorBtn.title=anterior.titulo;
    }
    if (siguiente) {
      siguienteBtn.hidden=false;
      siguienteBtn.dataset.ejercicioId=String(siguiente.id);
      siguienteBtn.querySelector('span').textContent=siguiente.unidad===ejercicio.unidad?'Siguiente ejercicio':'Ejercicio de la siguiente unidad';
      siguienteBtn.title=siguiente.titulo;
    }
  }
  // Vista única: se mezclan los dos orígenes y se agrupan exclusivamente por unidad.
  // Se conserva el campo origen para mostrar la etiqueta de cada ejercicio.
  function listarEjercicios() {
    const terminos=normalizar($('ex-buscar').value).split(' ').filter(Boolean);
    const unidad=$('ex-filtro-unidad').value;
    const arr=estado.ejercicios.filter(e=>
      (unidad==='todas'||e.unidad===unidad) &&
      terminos.every(t => normalizar(`${e.titulo} ${e.descripcion||''} ${e.autor||''} ${nombreUnidad(e.unidad)} ${esProblemaPropuesto(e)?'Problemas propuestos':''}`).includes(t))
    );
    $('ex-count-total').textContent=`${arr.length} ${arr.length===1?'ejercicio':'ejercicios'}`;
    const contenedor=$('ex-lista-unificada');
    if (!arr.length) {
      contenedor.innerHTML='<p class="ex-empty">No hay ejercicios que coincidan con la búsqueda o la unidad seleccionada.</p>';
      return 0;
    }
    const ids=unidadesEnOrden(arr);
    const buscando=Boolean($('ex-buscar').value.trim()) || $('ex-orden').value!=='personalizado';
    contenedor.innerHTML=ids.map(id=>{
      const grupoCompleto=estado.ejercicios.filter(e=>e.unidad===id).sort(compararOrdenEditorial);
      const renderGrupo = items => {
        const posiciones=new Map(grupoCompleto.filter(e=>!compararSeccion(e,items[0])).map((e,i)=>[String(e.id),i]));
        return items.map(e=>crearCard(e,posiciones.get(String(e.id)),posiciones.size,buscando)).join('');
      };
      const ordenados=ordenarEjercicios(arr.filter(e=>e.unidad===id));
      const resueltos=ordenados.filter(e=>!esProblemaPropuesto(e));
      const propuestos=ordenados.filter(esProblemaPropuesto);
      return `<div class="ex-unit-head">${escapar(nombreUnidad(id))}</div>${resueltos.length?renderGrupo(resueltos):''}${propuestos.length?`<h3 class="ex-unit-head ex-propuestos-head">Problemas propuestos</h3>${renderGrupo(propuestos)}`:''}`;
    }).join('');
    return arr.length;
  }
  function renderizar() {
    $('ex-stat-total').textContent=estado.ejercicios.length;
    $('ex-stat-web').textContent=estado.ejercicios.filter(e=>e.formato==='web').length;
    $('ex-stat-pdf').textContent=estado.ejercicios.filter(e=>e.formato==='pdf').length;
    const visibles=listarEjercicios();
    const filtrando=Boolean($('ex-buscar').value.trim() || $('ex-filtro-unidad').value !== 'todas');
    $('ex-resultados').textContent = filtrando
      ? visibles ? `Mostrando ${visibles} de ${estado.ejercicios.length} ejercicios.` : 'No hay ejercicios que coincidan con la búsqueda o los filtros.'
      : '';
    window.MC325CatalogoLateral={seccion:'ejercicios',unidades:estado.unidades,items:secuenciaEjerciciosWeb()};
    window.dispatchEvent(new Event('mc325-catalogo-lateral'));
  }
  function rellenarUnidades() {
    const filtro=$('ex-filtro-unidad').value, editor=$('ex-unidad').value;
    $('ex-filtro-unidad').innerHTML='<option value="todas">Todas las unidades</option>';
    $('ex-unidad').innerHTML='';
    estado.unidades.forEach((u,i)=>{
      const f=document.createElement('option'); f.value=u.id;f.textContent=`Unidad ${i+1}: ${u.nombre}`;
      $('ex-filtro-unidad').appendChild(f);$('ex-unidad').appendChild(f.cloneNode(true));
    });
    $('ex-filtro-unidad').value=estado.unidades.some(u=>u.id===filtro)?filtro:'todas';
    if (estado.unidades.some(u=>u.id===editor)) $('ex-unidad').value=editor;
  }
  function alternarAdmin() {
    if(!estado.admin&&document.documentElement.dataset.mc325Role!=='admin')return;
    estado.admin=!estado.admin;MC325Publicaciones.establecerModo(estado.admin);
    if(estado.admin) $('ex-orden').value='personalizado';
    $('ex-admin').hidden=!estado.admin;
    $('ex-btn-docente').setAttribute('aria-pressed',String(estado.admin));
    $('ex-btn-docente').innerHTML=estado.admin?'<i class="fa-solid fa-lock-open"></i> Cerrar gestión':'<i class="fa-solid fa-lock"></i> Gestionar ejercicios';
    if (!estado.admin && estado.editorRol==='clase') cerrarEditor();
    if (!estado.admin) cerrarEditor();
    renderizar();
  }
  function alternarFormato() {
    const web=$('ex-formato').value==='web';
    $('ex-campo-web').hidden=!web; $('ex-campo-enunciado-tipo').hidden=!web; $('ex-campo-pdf').hidden=web;
    const tipo=$('ex-enunciado-tipo').value;
    $('ex-campo-enunciado').hidden=!web || tipo!=='imagen';
    $('ex-campo-enunciado-md').hidden=!web || tipo!=='markdown';
    $('ex-contenido').required=web;$('ex-archivo').required=false;
  }
  function cerrarEditor() {
    MC325EditorModal.cerrar('ex-editor'); estado.editorRol=null; estado.editandoId=null;
    $('ex-form').reset(); $('ex-imagen-actual').hidden=true;
    $('ex-quitar-imagen-contenedor').hidden=true; alternarFormato();
  }
  function abrirEditor(rol='estudiante',formatoInicial='web') {
    if (rol==='clase'&&!estado.admin) return;
    estado.editorRol=rol;estado.editandoId=null;
    $('ex-form').reset();
    $('ex-imagen-actual').hidden=true; $('ex-quitar-imagen-contenedor').hidden=true;
    $('ex-editor-titulo').textContent=rol==='clase'?'Agregar ejercicio hecho en clase':'Publicar ejercicio resuelto';
    $('ex-guardar').innerHTML='<i class="fa-solid fa-floppy-disk"></i> Guardar ejercicio (borrador)';
    $('ex-autor').value=rol==='clase'?'Docente':'';
    $('ex-pdf-actual').textContent='PDF de hasta 25 MB que contenga el enunciado y la solución.';
    if (estado.unidades.length) $('ex-unidad').value=estado.unidades[0].id;
    $('ex-formato').value=formatoInicial;alternarFormato();MC325EditorModal.abrir('ex-editor');
    $('ex-titulo').focus({preventScroll:true});
  }
  async function editar(id) {
    if (!estado.admin||!MC325Publicaciones.modoDocente()) return;
    const e=estado.ejercicios.find(x=>String(x.id)===String(id));if(!e)return;if(e.publicacionId)return MC325Publicaciones.gestionar(e);if(e.formato==='web'&&!Object.hasOwn(D.obtenerLocales().cambios,String(id)))return MC325Publicaciones.gestionarGit('ejercicios',e);
    abrirEditor(e.origen);
    estado.editandoId=e.id;
    $('ex-editor-titulo').textContent=`Editar ejercicio: ${e.titulo}`;
    $('ex-guardar').innerHTML='<i class="fa-solid fa-floppy-disk"></i> Guardar cambios (borrador)';
    $('ex-titulo').value=e.titulo||'';
    $('ex-unidad').value=e.unidad;
    $('ex-autor').value=e.autor||'';
    $('ex-descripcion').value=e.descripcion||'';
    $('ex-formato').value=e.formato==='pdf'?'pdf':'web';
    alternarFormato();
    $('ex-pdf-actual').textContent=`${e.formato==='pdf'?'Se conserva el PDF actual si no seleccionas uno nuevo.':'Selecciona un PDF para sustituir la versión web.'} Máx. 25 MB.`;
    if(e.formato==='web') {
      $('ex-enunciado-tipo').value=tieneEnunciadoMarkdown(e)?'markdown':tieneImagenEnunciado(e)?'imagen':'ninguno';
      $('ex-enunciado-md').value=e.enunciadoMarkdown||'';
      alternarFormato();
      if(tieneImagenEnunciado(e)) {
        $('ex-imagen-actual').hidden=false;
        $('ex-imagen-actual').textContent='Este ejercicio ya tiene imagen del enunciado. Si no seleccionas otra, se conservará la existente.';
        $('ex-quitar-imagen-contenedor').hidden=false;
      }
      $('ex-contenido').value='Cargando artículo...';
      try { $('ex-contenido').value=await D.obtenerMarkdown(e); }
      catch(err) { $('ex-contenido').value='';alert('No se pudo abrir el Markdown existente: '+err.message); }
    }

  }
  async function guardar(e) {
    e.preventDefault();
    if(!estado.admin||!MC325Publicaciones.modoDocente()||!estado.editorRol)return;
    if (!estado.unidades.length) return alert('No se pueden guardar ejercicios sin unidades configuradas.');
    const id=estado.editandoId||D.crearID();
    const anterior=estado.ejercicios.find(x=>String(x.id)===String(id));
    if(estado.editandoId&&!estado.admin)return;
    if(estado.editorRol==='clase'&&!estado.admin)return;
    const formato=$('ex-formato').value;
    const titulo=$('ex-titulo').value.trim();const autor=$('ex-autor').value.trim();
    const contenido=$('ex-contenido').value.trim(); const archivo=$('ex-archivo').files[0];
    const tipoEnunciado=formato==='web'?$('ex-enunciado-tipo').value:'ninguno';
    const imagen=tipoEnunciado==='imagen'?$('ex-imagen-enunciado').files[0]:null;
    const enunciadoMarkdown=tipoEnunciado==='markdown'?$('ex-enunciado-md').value.trim():'';
    if(tipoEnunciado==='markdown'&&!enunciadoMarkdown)return alert('Escribe o importa el enunciado Markdown.');
    if(enunciadoMarkdown.length>100000)return alert('El enunciado Markdown no debe superar 100 000 caracteres.');
    if(formato==='web' && imagen && (
      imagen.size>8*1024*1024 || !/\.(jpg|jpeg|png|webp)$/i.test(imagen.name) ||
      !['image/jpeg','image/png','image/webp'].includes(imagen.type)
    )) return alert('La imagen del enunciado debe ser JPG, PNG o WebP y no superar 8 MB.');
    if (!titulo||!autor) return alert('Completa el título y el autor.');
    if(formato==='web'&&!contenido) return alert('Escribe o importa la solución en Markdown + LaTeX.');
    if(formato==='pdf') {
      if (!archivo && !(anterior&&anterior.formato==='pdf'&&(anterior.ruta||anterior.archivoLocalId))) return alert('Selecciona un archivo PDF.');
      if(archivo && (archivo.size>25*1024*1024 || (!/\.pdf$/i.test(archivo.name) && archivo.type!=='application/pdf'))) return alert('Solo se admiten archivos PDF de hasta 25 MB.');
    }
    const registro = {
      id, origen: anterior?anterior.origen:estado.editorRol==='clase'?'clase':'estudiante',
      unidad:$('ex-unidad').value, titulo, descripcion:$('ex-descripcion').value.trim(),
      autor, formato,
      fecha:anterior?.fecha || new Date().toISOString(),
      ...(anterior?.unidad===$('ex-unidad').value && posicionEditorial(anterior)!==Number.MAX_SAFE_INTEGER ? {orden:anterior.orden} : {}),
      ...(anterior?.seccion==='propuestos' && $('ex-unidad').value==='unidad4' ? {seccion:anterior.seccion} : {}),
      ruta:anterior?.ruta||null,
      archivoLocalId: formato==='pdf'?(anterior?.formato==='pdf'?anterior.archivoLocalId||null:null):null,
      enunciadoRuta: formato==='web' && anterior?.formato==='web' ? anterior.enunciadoRuta||null : null,
      enunciadoLocalId: formato==='web' && anterior?.formato==='web' ? anterior.enunciadoLocalId||null : null
    };
    if(formato==='web') {
      registro.contenido=contenido;
      if(tipoEnunciado==='markdown')registro.enunciadoMarkdown=enunciadoMarkdown;
      if(tipoEnunciado!=='imagen'){registro.enunciadoRuta=null;registro.enunciadoLocalId=null;}
      if(imagen) {
        const imagenId=`enunciado-${id}`;
        try { await D.ponerArchivo(imagenId,imagen); registro.enunciadoLocalId=imagenId; }
        catch(err) { return alert('No se pudo guardar la imagen del enunciado: '+err.message); }
      } else if($('ex-quitar-imagen').checked) {
        registro.enunciadoRuta=null; registro.enunciadoLocalId=null;
      }
      if(tipoEnunciado==='imagen'&&!tieneImagenEnunciado(registro)&&!$('ex-quitar-imagen').checked)return alert('Selecciona una imagen del enunciado o cambia el formato.');
    }
    if(formato==='pdf'&&archivo){
      const archivoId=`ejercicio-${id}`;
      try { await D.ponerArchivo(archivoId,archivo);registro.archivoLocalId=archivoId; }
      catch(err){ return alert('No se pudo almacenar el PDF en este navegador: '+err.message); }
    }
    try {D.guardarCambio(registro,estado.publicados);} catch(err){return alert('No se pudo guardar el ejercicio: '+err.message);}
    actualizar();cerrarEditor();setEstado('Ejercicio guardado localmente. Para hacerlo público es necesario exportarlo y subir los archivos a GitHub.');
    cambiarVista('lista');
  }
  function borrar(id) {
    if (!estado.admin||!MC325Publicaciones.modoDocente()) return;
    const e=estado.ejercicios.find(x=>String(x.id)===String(id));
    if(e?.publicacionId)return MC325Publicaciones.gestionar(e,true);if(e&&!Object.hasOwn(D.obtenerLocales().cambios,String(id)))return MC325Publicaciones.gestionarGit('ejercicios',e,true);
    if(!e || !confirm(`¿Retirar el ejercicio «${e.titulo}»? Se preparará su eliminación al exportar a GitHub.`))return;
    D.eliminarCambio(id,estado.publicados); actualizar();setEstado('El ejercicio se ha retirado del borrador local. Para retirar su versión pública, exporta los cambios.');
  }
  function renderMarkdownSegura(md, contenedor, alPrepararDom, nube=false, precompiladoGit=false) {
    MC325Matematicas.limpiar([contenedor]);
    contenedor.replaceChildren();
    if(!window.marked || !window.DOMPurify) {const pre=document.createElement('pre');pre.textContent=md;contenedor.appendChild(pre);if(typeof alPrepararDom==='function')alPrepararDom();return;}
    const bloquesTikz=[];const bloques=[];const lineas=[];
    let preparado=String(md).replace(/<script\s+type=["']text\/tikz["']([^>]*)>([\s\S]*?)<\/script\s*>/gi,(_match,attrs,codigoTikz)=>{
      const claseReal=/\bdata-real\b/i.test(attrs)?' tikz-real':'';
      const codigoLimpio=codigoTikz
        .replace(/^[ \t]*%.*$/gm,'')
        .replace(/([^\\])%.*$/gm,'$1')
        .replace(/\\boldsymbol\s*\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g,'$1')
        .replace(/\\dfrac\s*\{/g,'\\frac{')
        .replace(/\\text\s*\{/g,'\\mathrm{')
        .replace(/\$\\val\$/g,'\\val')
        .replace(/\$([^$]+)\$/g,(_,formulaTikz)=>'$'+formulaTikz.replace(/(\d)\.(\d)/g,'$1\\mbox{.}$2').replace(/\//g,'\\mbox{/}')+'$')
        .trim();
      // Los contornos SVG conservan los rótulos TikZ sin depender de fuentes web.
      const usarSvgLocal=!nube && /(?:^|\s)data-precompilado\s*=\s*(["\u0027])true\1/i.test(attrs);
      const idx=bloquesTikz.push({codigo:nube||precompiladoGit||usarSvgLocal?codigoTikz:codigoLimpio,usarSvgLocal})-1;
      return `\n\n<div class="tikz-figure${claseReal}" data-ex-tikz="${idx}"></div>\n\n`;
    });
    preparado=preparado.replace(/\$\$([\s\S]+?)\$\$/g,(_match,tex)=>{
      const i=bloques.push(tex)-1;return `\n\n<div class="ex-mathblock" data-ex-math="${i}"></div>\n\n`;
    });
    preparado=preparado.replace(/\$((?:\\.|[^$\n])+?)\$/g,(_match,tex)=>`EXINLINEFORMULA${lineas.push(tex)-1}FIN`);
    const html=window.marked.parse(preparado);
    MC325Imagenes.insertar(contenedor, window.DOMPurify.sanitize(html,{USE_PROFILES:{html:true},ADD_ATTR:['data-ex-tikz','data-ex-math'],FORBID_TAGS:['style','script','iframe','object','embed',...(nube||precompiladoGit?['form','input','button','select','textarea']:[])],FORBID_ATTR:['style',...(nube||precompiladoGit?['id','name']:[])]}), null, 'Ilustración del ejercicio');
    contenedor.querySelectorAll('[data-ex-math]').forEach(el=>{
      const idx=Number(el.dataset.exMath);if(Number.isInteger(idx)&&idx>=0&&idx<bloques.length)el.textContent=`$$${bloques[idx]}$$`;
    });
    const walk=document.createTreeWalker(contenedor,NodeFilter.SHOW_TEXT);const nodos=[];
    while(walk.nextNode())if(walk.currentNode.nodeValue.includes('EXINLINEFORMULA'))nodos.push(walk.currentNode);
    nodos.forEach(nodo=>{nodo.nodeValue=nodo.nodeValue.replace(/EXINLINEFORMULA(\d+)FIN/g,(match,i)=>lineas[Number(i)]===undefined?match:`$${lineas[Number(i)]}$`);});
    contenedor.querySelectorAll('a').forEach(a=>{if(a.href?.startsWith('javascript:'))a.removeAttribute('href');else if(a.href){a.target='_blank';a.rel='noopener noreferrer';}});
    const objetivosMath=[contenedor];
    if(typeof alPrepararDom==='function') {
      const extra=alPrepararDom();
      if(Array.isArray(extra)) extra.filter(Boolean).forEach(el=>objetivosMath.push(el));
      else if(extra) objetivosMath.push(extra);
    }
    const versionActual=estado.lecturaVersion;
    MC325Matematicas.renderizar(objetivosMath, () => contenedor.isConnected &&
      (contenedor.classList.contains('ex-enunciado-markdown') || versionActual===estado.lecturaVersion));
    contenedor.querySelectorAll('[data-ex-tikz]').forEach(el=>{
      
      const idx=Number(el.dataset.exTikz);
      el.removeAttribute('data-ex-tikz');
      const {codigo,usarSvgLocal}=bloquesTikz[idx]||{};
      if(!codigo)return;
      if(precompiladoGit||usarSvgLocal){window.MC325Tikz.mostrar(el,codigo,"v2");return;}
      if(nube){MC325Publicaciones.tikz(el,codigo);return;}
      window.MC325Tikz.mostrarOptimizado(el,codigo);
    });
  }
  // Adaptador al mismo índice utilizado en Artículos y Exámenes.
  const indiceLectura = new MC325IndiceLectura({
    root:'ex-lector', content:'ex-lector-contenido', prefix:'ex-seccion-',
    top:'ex-lector-indice-superior', side:'ex-lector-indice',
    topLinks:'ex-indice-superior-links', sideLinks:'ex-indice-links', back:'ex-ir-inicio'
  });
  function limpiarIndice() { MC325Matematicas.limpiar(indiceLectura.destinations); indiceLectura.reset(true); }
  function crearIndice() { return indiceLectura.build(); }
  // Visor común: el PDF nunca desplaza la página de ejercicios, se abre en una ventana.
  function cerrarModal() {
    const modal=$('ex-modal'); if(modal.hidden)return;
    modal.hidden=true;
    MC325Matematicas.limpiar([$('ex-modal-contenido')]);
    $('ex-modal-contenido').replaceChildren();
    $('ex-modal-contenido').classList.remove('ex-modal-markdown');
    document.querySelector('#ex-modal .ex-modal-dialog')?.classList.remove('ex-modal-dialog--markdown');
    if(estado.modalUrl){ URL.revokeObjectURL(estado.modalUrl); estado.modalUrl=null; }
    document.body.style.overflow=estado.bodyOverflow||'';
    if(estado.modalReturnFocus?.isConnected) estado.modalReturnFocus.focus({preventScroll:true});
    estado.modalReturnFocus=null;
  }
  function mostrarModal(titulo,contenido,ejercicioId=null){
    cerrarModal();
    estado.modalReturnFocus=document.activeElement;
    estado.bodyOverflow=document.body.style.overflow;
    $('ex-modal-titulo').textContent=titulo;
    $('ex-modal-contenido').replaceChildren(contenido);
    $('ex-modal-contenido').classList.toggle('ex-modal-markdown', contenido.classList.contains('ex-enunciado-markdown'));
    document.querySelector('#ex-modal .ex-modal-dialog')?.classList.toggle('ex-modal-dialog--markdown', contenido.classList.contains('ex-enunciado-markdown'));
    configurarRecorrido('pdf', ejercicioId); // No aparece al abrir una imagen de enunciado.
    $('ex-modal').hidden=false;
    document.body.style.overflow='hidden';
    $('ex-modal-cerrar').focus();
  }
  async function abrirPdf(e){
    try {
      let url=e.ruta;
      if(e.archivoLocalId){
        const archivo=await D.leerArchivo(e.archivoLocalId);
        if(!archivo?.blob)throw new Error('No se encontró el PDF guardado localmente.');
        url=URL.createObjectURL(archivo.blob);
      } else if(!rutaPdfValida(url)) throw new Error('La ruta del PDF no es válida.');
      if(!url)throw new Error('Este ejercicio no tiene un PDF disponible.');
      const iframe=document.createElement('iframe');
      iframe.title=`Visor PDF: ${e.titulo}`;
      iframe.src=url;
      mostrarModal(e.titulo,iframe,e.id);
      if(url.startsWith('blob:'))estado.modalUrl=url;
    } catch(err){alert('No se pudo abrir el PDF: '+err.message);}
  }
  async function abrirEnunciado(e){
    if(!tieneEnunciado(e))return;
    try {
      if(tieneEnunciadoMarkdown(e)){
        MC325Matematicas.preparar();
        const articulo=document.createElement('article');
        articulo.className='ex-markdown ex-enunciado-markdown';
        mostrarModal(`Enunciado · ${e.titulo}`,articulo);
        renderMarkdownSegura(e.enunciadoMarkdown,articulo,undefined,!!e.publicacionId,!e.publicacionId&&/^firebase-[A-Za-z0-9_-]{1,100}$/.test(String(e.id)));
        return;
      }
      let url=e.enunciadoRuta;
      if(e.enunciadoLocalId){
        const img=await D.leerArchivo(e.enunciadoLocalId);
        if(!img?.blob)throw new Error('No se encontró la imagen del enunciado.');
        url=URL.createObjectURL(img.blob);
      } else if(!rutaImagenValida(url)) throw new Error('Ruta de imagen no válida.');
      const imagen=document.createElement('img');
      imagen.alt=`Enunciado completo de ${e.titulo}`;
      MC325Imagenes.asignar(imagen,url);
      mostrarModal(`Enunciado · ${e.titulo}`,imagen);
      if(url.startsWith('blob:'))estado.modalUrl=url;
    } catch(err){alert('No se pudo abrir el enunciado: '+err.message);}
  }
  async function abrirLector(id) {
    const e=estado.ejercicios.find(x=>String(x.id)===String(id));if(!e)return;
    if(e.formato==='pdf'){await abrirPdf(e);return;}
    MC325Matematicas.preparar();
    estado.seleccionadoId=e.id;
    $('ex-lector').dataset.catalogoId=String(e.id);
    const version=++estado.lecturaVersion;
    limpiarIndice();
    cambiarVista('lector');
    configurarNavegacionEjercicios(e);
    configurarRecorrido('lector', e.id);
    $('ex-lector-titulo').textContent=e.titulo;
    if(!e.publicacionId&&estado.publicados.some(p=>String(p.id)===String(e.id))) MC325Correcciones.lector('ex-lector-titulo','ejercicios',e.id,e.titulo); else document.querySelector('#ex-lector-titulo + .mc325-correccion-lector')?.remove();
    $('ex-lector-enunciado').hidden=!tieneEnunciado(e);
    const fechaTexto=formatoFecha(e.fecha);
    $('ex-lector-meta').textContent=`${nombreUnidad(e.unidad)} · ${esProblemaPropuesto(e)?'Problemas propuestos · ':''}${e.origen==='clase'?'Hecho en clase':'Aporte de estudiante'} · ${e.autor||'Sin autor'}${fechaTexto?` · ${fechaTexto}`:''}`;
    const out=$('ex-lector-contenido');MC325Matematicas.limpiar([out,...indiceLectura.destinations]);out.replaceChildren();out.textContent='Cargando ejercicio...';$('ex-lector-indice').hidden=true;
    try {
      const markdown=e.publicacionId?await MC325Publicaciones.leer(e):await D.obtenerMarkdown(e);
      if (version!==estado.lecturaVersion || String(estado.seleccionadoId)!==String(e.id)) return;
      // Un único enunciado alimenta la vista previa y el lector completo.
      let contenido=markdown;
      let imagenEnunciado=null;
      if(tieneEnunciadoMarkdown(e)) {
        contenido=`## Enunciado\n\n${e.enunciadoMarkdown}\n\n${markdown}`;
      } else if(tieneImagenEnunciado(e)) {
        imagenEnunciado=document.createElement('img');
        imagenEnunciado.alt=`Enunciado completo de ${e.titulo}`;
        try {
          if(e.enunciadoLocalId) {
            const archivo=await D.leerArchivo(e.enunciadoLocalId);
            if(!archivo?.blob)throw new Error('No se encontró la imagen del enunciado.');
            const url=URL.createObjectURL(archivo.blob);
            imagenEnunciado.addEventListener('load',()=>URL.revokeObjectURL(url),{once:true});
            imagenEnunciado.addEventListener('error',()=>URL.revokeObjectURL(url),{once:true});
            imagenEnunciado.src=url;
          } else if(rutaImagenValida(e.enunciadoRuta)) MC325Imagenes.asignar(imagenEnunciado,e.enunciadoRuta);
        } catch(err) {console.warn('Enunciado no disponible:',err);imagenEnunciado=null;}
      }
      if(version!==estado.lecturaVersion || String(estado.seleccionadoId)!==String(e.id))return;
      renderMarkdownSegura(contenido,out,()=>{
        if(imagenEnunciado) {
          const seccion=document.createElement('section');
          seccion.className='ex-enunciado-integrado';
          const encabezado=document.createElement('h2');
          encabezado.textContent='Enunciado';
          seccion.append(encabezado,imagenEnunciado);
          out.prepend(seccion);
        }
        return crearIndice();
      },!!e.publicacionId,!e.publicacionId && (e.tikzEditorial===true || /^firebase-[A-Za-z0-9_-]{1,100}$/.test(String(e.id))));
    } catch(err) {
      if (version===estado.lecturaVersion) out.textContent='No se pudo abrir el ejercicio: '+err.message;
    }
  }
  function delegarClick(ev) {
    const el=ev.target.closest('[data-accion]');if(!el)return;
    const {accion,id}=el.dataset;
    if(accion==='leer')abrirLector(id);
    else if(accion==='enunciado') {
      const e=estado.ejercicios.find(x=>String(x.id)===String(id));
      if(e) abrirEnunciado(e);
    }
    else if(accion==='editar')editar(id);
    else if(accion==='borrar')borrar(id);
    else if(accion==='subir'||accion==='bajar')moverEjercicio(id,accion==='subir'?-1:1);
  }
  async function iniciar(){
    $('ex-btn-docente').addEventListener('click',alternarAdmin);
    $('ex-nuevo-manual').addEventListener('click',()=>{if(estado.admin&&MC325Publicaciones.modoDocente())abrirEditor('clase',$('ex-formato-manual').value);});
    $('ex-pdf-auto').addEventListener('click',async()=>{if(!estado.admin||!MC325Publicaciones.modoDocente())return;try{await (await import('./editorial-github.js?v=20261208-e2b')).crearPDFMaterial('ejercicios');}catch(err){alert(err.message);}});
    $('ex-editor-cerrar').addEventListener('click',()=>{if(!$('ex-guardar').disabled)cerrarEditor();});
    $('ex-cancelar').addEventListener('click',()=>{if(!$('ex-guardar').disabled)cerrarEditor();});
    $('ex-formato').addEventListener('change',alternarFormato);
    $('ex-enunciado-tipo').addEventListener('change',alternarFormato);
    async function importarMarkdown(inputId,destino,limite){
      const input=$(inputId), archivo=input.files[0];
      if(!archivo)return;
      try{
        if(!/\.(md|markdown|txt)$/i.test(archivo.name)||archivo.size>limite)throw new Error('Selecciona un archivo Markdown válido de tamaño permitido.');
        $(destino).value=await archivo.text();
      }catch(err){alert(err.message);}
      finally{input.value='';}
    }
    $('ex-enunciado-archivo-md').addEventListener('change',()=>importarMarkdown('ex-enunciado-archivo-md','ex-enunciado-md',200000));
    $('ex-solucion-md').addEventListener('change',()=>importarMarkdown('ex-solucion-md','ex-contenido',2000000));
    $('ex-lector-enunciado').addEventListener('click',()=>{const e=estado.ejercicios.find(x=>String(x.id)===String(estado.seleccionadoId));if(e)abrirEnunciado(e);});
    $('ex-form').addEventListener('submit',async ev=>{ev.preventDefault();const b=$('ex-guardar');if(b.disabled)return;b.disabled=true;try{await guardar(ev);}finally{b.disabled=false;}});
    $('ex-volver').addEventListener('click',()=>cambiarVista('lista'));
    // Controles propios de Ejercicios: coexisten con la continuación del curso.
    for (const id of ['mc325-ej-anterior','mc325-ej-siguiente']) {
      $(id).addEventListener('click',ev=>{
        const destino=ev.currentTarget.dataset.ejercicioId;
        if (destino) abrirLector(destino);
      });
    }
    $('ex-modal-cerrar').addEventListener('click',cerrarModal);
    $('ex-limpiar-busqueda').addEventListener('click',()=>{
      $('ex-buscar').value=''; renderizar(); $('ex-buscar').focus();
    });
    $('ex-lista-unificada').addEventListener('click',delegarClick);
    document.addEventListener('keydown',ev=>{
      if(ev.key!=='Enter'||!ev.target.matches('.ex-card-title[data-accion]'))return;
      ev.preventDefault();abrirLector(ev.target.dataset.id);
    });
    ['ex-buscar','ex-filtro-unidad','ex-orden'].forEach(id=>$(id).addEventListener(id==='ex-buscar'?'input':'change',renderizar));
    try {estado.publicados=await D.obtenerPublicados();
      // Eliminar del estado local únicamente lo ya confirmado en el repositorio.
      await D.reconciliarPublicados(estado.publicados);
    }
    catch(err){setEstado(`No se pudieron cargar los ejercicios publicados: ${err.message}. Abre la página con Live Server y verifica data/ejercicios.json.`,true);estado.publicados=[];}
    try {estado.unidades=await D.obtenerUnidades();if(!estado.unidades.length)throw new Error('No hay unidades definidas.');}
    catch(err){setEstado(`No se pudieron cargar las unidades desde data/unidades.json: ${err.message}`,true);estado.unidades=[];}
    rellenarUnidades();actualizar();
    MC325Publicaciones.observarOrden('ejercicios',renderizar,{rows:estado.publicados});
    await MC325Publicaciones.observar('ejercicios',items=>{estado.nube=items;actualizar();});
    if(estado.unidades.length)setEstado('Material publicado en GitHub y aportes aprobados disponibles. Las ediciones Markdown y el orden se publican desde modo de edición.');
    // Enlace directo desde el botón «Ejercicios del capítulo» de Materiales.
    // Usa el mismo ID para ejercicios WEB (lector) y PDF (visor modal).
    const ejercicioSolicitado=new URLSearchParams(window.location.search).get('ejercicio');
    if (ejercicioSolicitado) {
      const encontrado=estado.ejercicios.find(e=>String(e.id)===ejercicioSolicitado);
      if(encontrado) {
        estado.recorridoDesdeCurso=idValido(capituloOrigen) && String(encontrado.id)===ejercicioDeOrigen;
        await abrirLector(encontrado.id);
      }
      else setEstado('El ejercicio vinculado no está disponible. Puede que aún no se haya publicado o que haya sido eliminado.',true);
    }
  }
  document.addEventListener('DOMContentLoaded',iniciar);
})();
