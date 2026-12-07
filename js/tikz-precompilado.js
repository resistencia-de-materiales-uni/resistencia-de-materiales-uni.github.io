/* MC325: TikZ complejo precompilado, integrado como SVG en el DOM (no <img>). */
(function () {
    'use strict';
    const LIMITE = 65536;
    const SVG = 'http://www.w3.org/2000/svg';
    const XLINK = 'http://www.w3.org/1999/xlink';
    const XMLNS = 'http://www.w3.org/2000/xmlns/';
    const etiquetas = new Set('svg g defs path use rect circle ellipse line polyline polygon clipPath mask pattern linearGradient radialGradient stop symbol title desc'.split(' '));
    const atributos = new Set('id viewBox width height x y x1 y1 x2 y2 cx cy r rx ry d points transform fill fill-rule fill-opacity stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset opacity clip-path clip-rule clipPathUnits mask maskUnits maskContentUnits patternUnits patternContentUnits patternTransform gradientUnits gradientTransform spreadMethod offset stop-color stop-opacity fx fy fr preserveAspectRatio'.split(' '));
    const normalizar = codigo => codigo.replace(/\r\n?/g, '\n').replace(/^[ \t\n]+|[ \t\n]+$/g, '');
    const bytes = codigo => new TextEncoder().encode(normalizar(codigo));
    const esPesado = codigo => bytes(codigo).length > LIMITE;
    let secuencia = 0;
    async function clave(codigo) {
        const digest = await crypto.subtle.digest('SHA-256', bytes(codigo));
        return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
    }
    // Live Server inyecta su propio script de recarga antes de </svg>.
    // Retirarlo antes del análisis XML; nunca ejecutar código recibido.
    function quitarRecargaLiveServer(texto) {
        return texto.replace(/<!--\s*Code injected by live-server\s*-->\s*<script\s*>([\s\S]*?)<\/script>\s*(?=<\/svg>\s*$)/i, (bloque, codigo) => {
            if (/WebSocket/.test(codigo) && /Live reload enabled/.test(codigo) && /location\.reload/.test(codigo)) return '';
            return bloque;
        });
    }
    function integrar(texto) {
        texto = quitarRecargaLiveServer(texto);
        const doc = new DOMParser().parseFromString(texto, 'image/svg+xml');
        const raiz = doc.documentElement;
        if (doc.doctype || doc.querySelector('parsererror') || raiz.namespaceURI !== SVG || raiz.localName !== 'svg' || !raiz.hasAttribute('viewBox')) throw new Error('SVG inválido');
        const nodos = [raiz, ...raiz.querySelectorAll('*')];
        const prefijo = 'mc325-tikz-' + (++secuencia) + '-';
        const ids = new Map();
        for (const nodo of nodos) {
            if (nodo.namespaceURI !== SVG || !etiquetas.has(nodo.localName)) throw new Error('Elemento SVG no permitido: ' + nodo.localName);
            const id = nodo.getAttribute('id');
            if (id !== null) {
                if (ids.has(id)) throw new Error('Identificador SVG duplicado');
                ids.set(id, prefijo + ids.size);
            }
        }
        function referencia(id) {
            if (!ids.has(id)) throw new Error('Referencia SVG no local');
            return '#' + ids.get(id);
        }
        for (const nodo of nodos) {
            for (const a of Array.from(nodo.attributes)) {
                const nombre = a.localName, valor = a.value;
                if (a.namespaceURI === XMLNS) continue;
                if (nombre === 'href' && (a.namespaceURI === XLINK || !a.namespaceURI)) {
                    if (nodo.localName !== 'use' || !valor.startsWith('#')) throw new Error('Enlace SVG no permitido');
                    nodo.setAttributeNS(a.namespaceURI, a.name, referencia(valor.slice(1)));
                    continue;
                }
                if (a.namespaceURI || !atributos.has(nombre)) throw new Error('Atributo SVG no permitido: ' + a.name);
                if (nombre === 'id') { nodo.setAttribute('id', ids.get(valor)); continue; }
                // Cairo usa colores, números y referencias url(#id); nunca URLs externas.
                if (/url\s*\(/i.test(valor)) {
                    const local = /^url\(\s*#([^\s()]+)\s*\)$/i.exec(valor);
                    if (!local || !['fill','stroke','clip-path','mask'].includes(nombre)) throw new Error('Recurso SVG no local');
                    nodo.setAttribute(nombre, 'url(' + referencia(local[1]) + ')');
                } else if (/[\\]/.test(valor)) throw new Error('Escape SVG no permitido');
            }
        }
        const svg = document.importNode(raiz, true);
        svg.classList.add('tikz-precompilado');
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', 'Diagrama vectorial del artículo');
        svg.setAttribute('focusable', 'false');
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        return svg;
    }
    async function mostrar(contenedor, codigo, version = "v1", idExterno = null) {
        const aviso = document.createElement('p');
        aviso.className = 'tikz-aviso';
        aviso.setAttribute('role', 'status');
        aviso.textContent = 'Cargando figura vectorial…';
        contenedor.replaceChildren(aviso);
        const vigente = () => contenedor.isConnected && aviso.parentNode === contenedor;
        const noDisponible = (error) => {
            if (!vigente()) return;
            aviso.textContent = 'No se pudo cargar esta figura precompilada. Comprueba la publicación de GitHub Actions o los archivos locales.';
            aviso.title = error && error.message ? error.message : 'Error desconocido';
        };
        try {
            const id = idExterno === null ? await clave(codigo) : idExterno;
            if (!/^[0-9a-f]{64}$/.test(id)) throw new Error("Huella SVG inválida");
            if (!vigente()) return;
            const url = new URL('assets/tikz-precompilado/' + (version === 'v2' ? 'v2' : 'v1') + '/' + id + '.svg', document.baseURI);
            if (url.origin !== location.origin) throw new Error('Origen no permitido');
            const respuesta = await fetch(url, {cache:'default', mode:'same-origin', redirect:'error'});
            if (!respuesta.ok) throw new Error('HTTP ' + respuesta.status);
            const texto = await respuesta.text();
            if (!vigente()) return;
            const svg = integrar(texto);
            // Los diagramas nuevos siguen el tema original, salvo data-real.
            if (version === "v2") svg.classList.add("tikz-precompilado-v2");
            if (version === "v2" && contenedor.closest(".ex-figura-problema-propuesto, .ejemplo-castigliano-figura")) {
                // Ancho mediano y cuartil superior de altura de los SVG resueltos de la Unidad 4.
                const [, , ancho, alto] = svg.getAttribute("viewBox").trim().split(/[\s,]+/).map(Number);
                if (Number.isFinite(ancho) && Number.isFinite(alto) && ancho > 0 && alto > 0) {
                    const esEjemploCastigliano = Boolean(contenedor.closest(".ejemplo-castigliano-figura"));
                    // Conservar el tamaño nativo del artículo, con un límite de 440 × 380 px.
                    const escala = esEjemploCastigliano
                        ? Math.min(4 / 3, 440 / ancho, 380 / alto)
                        : Math.min(521 / ancho, 387 / alto);
                    svg.setAttribute("width", (ancho * escala).toFixed(2));
                    svg.setAttribute("height", (alto * escala).toFixed(2));
                }
            }
            if (vigente()) contenedor.replaceChildren(svg);
        } catch (error) {
            console.warn('MC325: no se pudo insertar el gráfico precompilado.', error);
            noDisponible(error);
        }
    }
    // La caché v3 contiene solamente SVG verificados del material tradicional.
    // No cambia el modo de lectura, los bloques originales ni las clases de sus figuras.
    const baseV3 = new URL('assets/tikz-precompilado/v3/', document.baseURI);
    let manifiesto;
    const cajaValida = caja => Array.isArray(caja) && caja.length===4 && caja.every(Number.isFinite) && caja[2]>0 && caja[3]>0;
    function reservar(caja,contenedor) {
        const espacio=document.createElementNS(SVG,'svg');
        espacio.setAttribute('viewBox',caja.join(' ')); espacio.setAttribute('width',caja[2]+'pt'); espacio.setAttribute('height',caja[3]+'pt');
        espacio.setAttribute('aria-hidden','true'); espacio.setAttribute('data-mc325-pendiente','');
        if(contenedor.closest('#em-lector-contenido')) espacio.classList.add('em-tikz-ajustado');
        return espacio;
    }
    function leerManifiesto() {
        if (!manifiesto) manifiesto = fetch(new URL('manifest.json', baseV3), {cache:'no-cache', mode:'same-origin', redirect:'error'})
            .then(r => { if (!r.ok) throw new Error('HTTP '+r.status); return r.json(); })
            .catch(() => ({}));
        return manifiesto;
    }
    const pendientes = new Map();
    const descargas = new Map();
    function descargarSvg(id) {
        if (!descargas.has(id)) {
            const descarga=fetch(new URL(id+'.svg',baseV3),{cache:'default',mode:'same-origin',redirect:'error'})
                .then(r=>{if(!r.ok) throw new Error('HTTP '+r.status); return r.text();});
            descargas.set(id,descarga);
            // No conservar permanentemente SVG grandes en memoria; el navegador reutiliza su caché HTTP.
            const liberar=()=>{if(descargas.get(id)===descarga)descargas.delete(id);};
            descarga.then(liberar,liberar);
        }
        return descargas.get(id);
    }
    const observador = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entradas => {
        for (const e of entradas) if (e.isIntersecting) {
            const tarea = pendientes.get(e.target);
            pendientes.delete(e.target); observador.unobserve(e.target);
            if (e.target.isConnected && tarea) tarea();
        }
    }, {rootMargin:'600px 0px'}) : null;
    function diferir(nodo, tarea) {
        for (const n of pendientes.keys()) if (!n.isConnected) { pendientes.delete(n); observador?.unobserve(n); }
        if (!observador) { tarea(); return; }
        pendientes.set(nodo, tarea); observador.observe(nodo);
    }
    // El motor histórico se conserva como respaldo. Solo se ejecuta si falta un SVG.
    let turno, motorTikz, ejecutando = false;
    const colaOriginal = new Set();
    function cargarMotorOriginal() {
        if (motorTikz) return motorTikz;
        if (!document.getElementById('mc325-tikz-fonts')) {
            const link=document.createElement('link'); link.id='mc325-tikz-fonts';
            link.rel='stylesheet';link.href='https://tikzjax.com/v1/fonts.css';document.head.append(link);
        }
        motorTikz=new Promise((resolve,reject)=>{
            const script=document.createElement('script');script.id='mc325-tikz-engine';
            script.src='https://tikzjax.com/v1/tikzjax.js';script.async=true;
            const previo=window.onload, auto=window.TikZJaxNoAutostart;
            // Las versiones con API explícita no deben ejecutar también el arranque automático.
            window.TikZJaxNoAutostart=true;
            function restaurar() {
                const handler=window.onload;
                if(handler!==previo)window.onload=previo;
                if(auto===undefined)delete window.TikZJaxNoAutostart;
                else window.TikZJaxNoAutostart=auto;
                return handler!==previo && typeof handler==='function' ? handler : null;
            }
            script.onload=()=>{
                const legacy=restaurar();
                if(legacy)resolve(()=>legacy.call(window));
                else if(typeof window.TikZJax==='function')resolve(()=>window.TikZJax(document));
                else {script.remove();reject(new Error('API TikZJax no disponible'));}
            };
            script.onerror=()=>{restaurar();script.remove();reject(new Error('No se pudo descargar TikZJax'));};
            document.head.append(script);
        });
        motorTikz.catch(()=>{motorTikz=null;});
        return motorTikz;
    }
    function esperarFiguras(lote) {
        // Algunas versiones del motor devuelven antes de sustituir todos los scripts.
        return new Promise((resolve,reject)=>{
            let timer;
            const obs=new MutationObserver(comprobar);
            function terminar(error) {obs.disconnect();clearTimeout(timer);error?reject(error):resolve();}
            function comprobar(){if(lote.every(n=>!n.isConnected))terminar();}
            obs.observe(document.body,{childList:true,subtree:true});
            timer=setTimeout(()=>terminar(new Error('Tiempo agotado al renderizar TikZ')),90000);
            comprobar();
        });
    }
    function programarOriginal(){clearTimeout(turno);turno=setTimeout(procesarOriginal,60);}
    async function procesarOriginal() {
        if(ejecutando)return;
        // No insertar los scripts nuevos hasta disponer del motor. Así un lote en curso no los captura dos veces.
        for(const item of colaOriginal)if(!item.contenedor.isConnected || item.marca.parentNode!==item.contenedor)colaOriginal.delete(item);
        if(!colaOriginal.size)return;
        ejecutando=true;let lote=[];
        try {
            const ejecutar=await cargarMotorOriginal();
            const items=[...colaOriginal];colaOriginal.clear();
            lote=items.filter(i=>i.contenedor.isConnected&&i.marca.parentNode===i.contenedor).map(i=>{
                const script=document.createElement('script');script.type='text/tikz';script.textContent=i.codigo;
                i.contenedor.replaceChildren(script);return script;
            });
            if(lote.length){await Promise.all([Promise.resolve().then(ejecutar),esperarFiguras(lote)]);}
        } catch(error) {
            console.warn('MC325 TikZJax:',error);
            for(const item of colaOriginal) {
                if(item.marca.parentNode===item.contenedor)item.marca.textContent='No se pudo cargar el motor TikZJax. Recarga la página.';
            }
            colaOriginal.clear();
            for(const script of lote)if(script.isConnected){const aviso=document.createElement('p');aviso.className='tikz-aviso';aviso.textContent='No se pudo generar esta figura. Recarga la página.';script.replaceWith(aviso);}
        } finally {ejecutando=false;if(colaOriginal.size)programarOriginal();}
    }
    function respaldo(contenedor, codigo) {
        if (!contenedor.isConnected) return;
        const marca=document.createElement('p');marca.className='tikz-aviso';marca.setAttribute('role','status');
        marca.textContent='Cargando figura TikZ…';contenedor.replaceChildren(marca);
        colaOriginal.add({contenedor,codigo,marca});programarOriginal();
    }
    // Comparación y recuperación: conserva el motor anterior para los TikZ tradicionales.
    // No modifica la decisión de utilizar v1/v2 para las figuras ya precompiladas.
    async function mostrarOptimizado(contenedor, codigo) {
        // El código recibido es exactamente el que antes se entregaba a TikZJax.
        const marca=document.createComment('mc325-tikz');
        contenedor.replaceChildren(marca);
        if (new URLSearchParams(location.search).get('tikzOriginal') === '1') { respaldo(contenedor,codigo); return; }
        let id, caja;
        try { const [hash,indice]=await Promise.all([clave(codigo),leerManifiesto()]); id=hash; caja=indice[id]; } catch (_) { /* Live Server o navegador sin crypto */ }
        if (!contenedor.isConnected || marca.parentNode!==contenedor) return;
        if (!cajaValida(caja)) {
            respaldo(contenedor,codigo); return;
        }
        // Reserva el tamaño natural del SVG sin mover ni reordenar los nodos del lector.
        const espacio=reservar(caja,contenedor);
        contenedor.replaceChildren(espacio);
        const vigente=()=>contenedor.isConnected && espacio.parentNode===contenedor;
        diferir(contenedor,async()=>{
            try {
                const svg=integrar(await descargarSvg(id));
                // Las reglas históricas de tamaño/tema de TikZJax siguen vigentes.
                svg.classList.remove('tikz-precompilado'); svg.classList.add('tikz-cache');
                if(vigente()) contenedor.replaceChildren(svg);
            } catch(error) { if(vigente()) respaldo(contenedor,codigo); }
        });
    }
    // Solo las fotografías conocidas, con copias WebP sin pérdida de píxeles.
    // Mantener las rutas del Markdown y el comportamiento de recuperación original.
    const fotos = new Set(['acueducto','cubierta_01','cubierta_02','cubierta_03','puente_arco','vigas_curvas','ganchos_grua']);
    function optimizarImagen(img, original) {
        let url;
        try { url=new URL(original || img.getAttribute('src'),document.baseURI); } catch (_) {return false;}
        if(new URLSearchParams(location.search).get('tikzOriginal')==='1')return false;
        const m=/\/1795987813957-([a-z0-9_]+)\.png$/i.exec(url.pathname);
        if(!m || !fotos.has(m[1]) || url.origin!==location.origin || url.pathname!==new URL('articulos/unidad4/1795987813957-'+m[1]+'.png',document.baseURI).pathname)return false;
        const anterior=img.onerror;
        img.onerror=function(){img.onerror=anterior;img.src=url.href;};
        img.src=new URL('assets/imagenes-optimizadas/1795987813957-'+m[1]+'.webp',document.baseURI).href;
        return true;
    }
    window.MC325Tikz = {esPesado, clave, mostrar, mostrarOptimizado, optimizarImagen};
})();
