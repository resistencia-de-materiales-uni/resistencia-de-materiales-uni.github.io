/* MC325: carga temprana de las primeras imágenes y copias raster sin pérdida. */
(function () {
  'use strict';
  const base = new URL('.', document.baseURI);
  const manifest = window.MC325ImagenesManifest || {};
  const originales = new URLSearchParams(location.search).get('tikzOriginal') === '1';
  function entrada(url) {
    if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return null;
    try {
      const clave = decodeURIComponent(url.pathname.slice(base.pathname.length));
      return Object.prototype.hasOwnProperty.call(manifest, clave) ? manifest[clave] : null;
    } catch (_) { return null; }
  }
  function preparar(img, src, indice, rutaArticulo) {
    if (!src) return [];
    let raiz, original;
    try { raiz = new URL(src, base); original = raiz; } catch (_) { return []; }
    // Las rutas relativas a un artículo y las antiguas rutas desde la raíz son compatibles.
    if (rutaArticulo && !/^(?:[a-z]+:|\/|#)/i.test(src)) {
      try {
        const relativa = new URL(src, new URL(rutaArticulo, base));
        original = entrada(raiz) && !entrada(relativa) ? raiz : relativa;
      } catch (_) { /* conservar ruta desde la raíz */ }
    }
    const dato = entrada(original);
    const fallback = [];
    // No alterar fuentes adaptativas, fondos ni estilos del autor.
    const adaptativa = img.hasAttribute('srcset') || !!img.closest('picture');
    if (dato && !adaptativa && !img.hasAttribute('width') && !img.hasAttribute('height')) {
      img.setAttribute('width', String(dato.w));
      img.setAttribute('height', String(dato.h));
    }
    if (!img.hasAttribute('loading') || img.getAttribute('loading') === 'lazy')
      img.loading = indice < 3 ? 'eager' : 'lazy';
    if (indice === 0 && !img.hasAttribute('fetchpriority')) img.setAttribute('fetchpriority','high');
    if (!img.hasAttribute('decoding')) img.decoding = 'async';
    const destino = dato?.webp && !originales && !adaptativa
      ? new URL(dato.webp, base).href : original.href;
    if (destino !== original.href) fallback.push(original.href);
    if (raiz.href !== original.href) fallback.push(raiz.href);
    if (img.getAttribute('src') !== destino) img.setAttribute('src', destino);
    return fallback;
  }
  function respaldo(img, alternativas) {
    if (!alternativas.length) return;
    const siguiente = () => {
      const url = alternativas.shift();
      if (!alternativas.length) img.removeEventListener('error', siguiente);
      if (url && img.src !== url) img.src = url;
    };
    img.addEventListener('error', siguiente);
  }
  function insertar(contenedor, html, rutaArticulo, alt) {
    if (!/<img\b/i.test(String(html))) { contenedor.innerHTML = html; return; }
    // El contenido de template es inerte: no descarga las rutas antiguas antes de corregirlas.
    const plantilla = document.createElement('template');
    plantilla.innerHTML = html;
    const alternativas = Array.from(plantilla.content.querySelectorAll('img'), (img, i) => {
      if (alt && !img.alt) img.alt = alt;
      return preparar(img, img.getAttribute('src'), i, rutaArticulo);
    });
    // innerHTML conserva el comportamiento histórico de scripts inertes.
    contenedor.innerHTML = plantilla.innerHTML;
    contenedor.querySelectorAll('img').forEach((img, i) => respaldo(img, alternativas[i] || []));
  }
  function asignar(img, src) { respaldo(img, preparar(img, src, 0)); }
  window.MC325Imagenes = {insertar, asignar};
})();
