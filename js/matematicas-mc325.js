/* MC325: cargar MathJax al abrir contenido, sin bloquear el catálogo. */
(function () {
    'use strict';
    const fuente = 'https://cdn.jsdelivr.net/npm/mathjax@4.1.3/tex-svg-nofont.js';
    const config = window.MathJax || {};
    // El lector indica los destinos exactos; no explorar toda la página al iniciar.
    config.startup = {...config.startup, typeset:false};
    window.MathJax = config;
    let inicio, cola = Promise.resolve();
    const versiones = new WeakMap();
    const destinos = nodos => Array.from(new Set((nodos || []).filter(n => n && n.nodeType === 1)));
    function cargar() {
        if (inicio) return inicio;
        inicio = new Promise((resolve,reject) => {
            const script = document.createElement('script');
            script.id = 'MathJax-script'; script.src = fuente; script.async = true;
            script.onload = async () => {
                try {
                    const motor = window.MathJax;
                    if (!motor?.startup?.promise) throw new Error('MathJax no inicializó su API');
                    await motor.startup.promise;
                    if (typeof motor.typesetPromise !== 'function') throw new Error('API matemática no disponible');
                    resolve(motor);
                } catch (error) { reject(error); }
            };
            script.onerror = () => {script.remove();reject(new Error('No se pudo descargar MathJax'));};
            document.head.append(script);
        });
        inicio.catch(() => { inicio = null; });
        return inicio;
    }
    function preparar() { cargar().catch(error => console.warn('MC325 MathJax:',error)); }
    function limpiar(nodos) {
        const lista=destinos(nodos);
        lista.forEach(n => versiones.set(n,(versiones.get(n)||0)+1));
        if (typeof window.MathJax?.typesetClear === 'function' && lista.length) {
            try { window.MathJax.typesetClear(lista); } catch (error) { console.warn('MC325 MathJax:',error); }
        }
    }
    function renderizar(nodos, vigente = () => true) {
        const lista=destinos(nodos);
        if (!lista.length) return Promise.resolve();
        const marcas=lista.map(n=>[n,versiones.get(n)||0]);
        const motor=cargar();
        // Manejar la descarga incluso si otra tarea está pendiente en la cola.
        motor.catch(()=>{});
        const tarea=cola.then(async()=>{
            const math=await motor;
            if(!vigente())return;
            const activos=marcas.filter(([n,v])=>n.isConnected && (versiones.get(n)||0)===v).map(([n])=>n);
            if(activos.length) await math.typesetPromise(activos);
        });
        cola=tarea.catch(error=>console.warn('MC325 MathJax:',error));
        return cola;
    }
    window.MC325Matematicas={preparar,renderizar,limpiar};
})();
