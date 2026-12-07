/* Vista previa local del editor MC325. Sin escrituras ni llamadas a Firebase. */
const el=(tag,txt)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;return n;};
const norm=s=>String(s).replace(/\r\n?/g,'\n').trim();
const tikz=/<script\s+type=["']text\/tikz["']([^>]*)>([\s\S]*?)<\/script\s*>/gi;
const ext=/ data-mc325-fuente="([0-9a-f]{64})" data-mc325-svg="([0-9a-f]{64})"$/;
function limpiar(c,art){c=c.replace(/^[ \t]*%.*$/gm,'').replace(/([^\\])%.*$/gm,'$1').replace(/\\boldsymbol\s*\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g,'$1');if(!art)c=c.replace(/\\dfrac\s*\{/g,'\\frac{');return c.replace(/\\text\s*\{/g,'\\mathrm{').replace(/\$\\val\$/g,'\\val').replace(/\$([^$]+)\$/g,(_,f)=>'$'+f.replace(/(\d)\.(\d)/g,'$1\\mbox{.}$2').replace(/\//g,'\\mbox{/}')+'$').trim();}
const aviso=(p,t)=>{const n=el('p',t);n.className='tikz-aviso';p.replaceChildren(n);};
function dibujar(host,fig,op,originales){
  const {attrs,code}=fig,ref=ext.exec(attrs),motor=window.MC325Tikz;
  if(!motor){aviso(host,'Motor de figuras no disponible.');return;}
  if(ref&&!code){motor.mostrar(host,'','v1',ref[2]);return;}
  if(op.svgOriginal){motor.mostrar(host,'','v1',op.svgOriginal);return;}
  if(!code.trim()){aviso(host,'Figura vacía.');return;}
  const art=op.section==='articulos',v2=op.editorial||(op.section!=='examenes'&&/(?:^|\s)data-precompilado\s*=\s*(["'])true\1/i.test(attrs));
  const existente=originales.has(norm(attrs)+'\0'+norm(code));
  const pesado=new TextEncoder().encode(code).length>65536;
  if(existente&&(v2||(art&&pesado))){motor.mostrar(host,code,v2?'v2':'v1');return;}
  if(pesado){aviso(host,'TikZ nuevo o modificado de gran tamaño: se compilará en GitHub al publicar.');return;}
  // Los SVG tradicionales se resuelven por su hash. Si no existen, el lector usa TikZJax.
  // Solo para una vista solicitada expresamente por el docente, nunca durante la escritura.
  motor.mostrarOptimizado(host,limpiar(code,art));
}
function prepararMarkdown(md){
  const figs=[],math=[],inline=[];
  const token='MCVISTA'+Math.random().toString(36).slice(2)+'X';
  // Proteger bloques de código antes de extraer fórmulas o scripts TikZ.
  const code=[];
  let raw=md.replace(/^[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]*\1[ \t]*$/gm,m=>`\n\n${token}CODE${code.push(m)-1}END\n\n`);
  raw=raw.replace(/(`+)([^`\n]+?)\1/g,m=>`${token}CODE${code.push(m)-1}END`);
  raw=raw.replace(tikz,(_,attrs,code)=>`\n\n<div class="tikz-figure${/\bdata-real\b/i.test(attrs)?' tikz-real':''}" data-vista-fig="${figs.push({attrs,code})-1}"></div>\n\n`);
  raw=raw.replace(/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]/g,(_,a,b)=>`\n\n<div class="math-equation ex-mathblock" data-vista-math="${math.push(a??b)-1}"></div>\n\n`);
  raw=raw.replace(/\$((?:\\.|[^$\n])+?)\$|\\\(([^\n]*?)\\\)/g,(_,a,b)=>`${token}MATH${inline.push(a??b)-1}END`);
  raw=raw.replace(new RegExp(token+'CODE(\\d+)END','g'),(_,i)=>code[Number(i)]);
  return {raw,figs,math,inline,token};
}
function resolverAdjuntos(contenedor,datos,urls){
  if(!datos?.imagenes?.length)return;
  const files=new Map();for(const x of datos.imagenes){const raw=Uint8Array.from(atob(x.data),c=>c.charCodeAt(0));const u=URL.createObjectURL(new Blob([raw],{type:x.format==='svg'?'image/svg+xml':'image/png'}));urls.push(u);files.set(x.path,u);}
  for(const img of contenedor.querySelectorAll('img')){const src=img.getAttribute('src');if(!src)continue;try{const base=new URL('https://local.invalid/'+(datos.documento||'documento.md'));const u=new URL(src,base);if(u.origin!=='https://local.invalid')continue;const p=decodeURIComponent(u.pathname.slice(1));if(files.has(p))img.setAttribute('src',files.get(p));}catch(_){} }
}
function renderizar(contenedor,op,urls){
  const md=String(op.markdown??'');if(!md.trim())throw new Error('Escribe o importa el contenido.');
  if(new TextEncoder().encode(md).length>5*1024*1024)throw new Error('Vista previa de hasta 5 MiB.');
  if(!window.marked||!window.DOMPurify||!window.MC325Matematicas||!window.MC325Imagenes)throw new Error('No se cargaron las librerías de lectura. Recarga la página.');
  const p=prepararMarkdown(md);if(p.figs.length>160)throw new Error('Máximo 160 figuras por vista previa.');
  const safe=window.DOMPurify.sanitize(window.marked.parse(p.raw),{USE_PROFILES:{html:true},FORBID_TAGS:['script','style','iframe','object','embed','form','input','button','select','textarea','link','meta','base'],FORBID_ATTR:['style','id','name','srcset','ping','autofocus'],ADD_ATTR:['data-vista-math','data-vista-fig']});
  // El template evita descargas antes de resolver los adjuntos locales y bloquear recursos ajenos al sitio.
  const t=el('template');t.innerHTML=safe;resolverAdjuntos(t.content,op.adjuntos,urls);
  for(const n of t.content.querySelectorAll('source,video,audio'))n.remove();
  for(const img of t.content.querySelectorAll('img')){const src=img.getAttribute('src');try{if(urls.includes(src))continue;const u=new URL(src,document.baseURI);if(!src||u.origin!==location.origin||!/^https?:$/.test(u.protocol))throw new Error();}catch(_){img.replaceWith(el('span','[Imagen externa no cargada en la vista previa]'));}}
  // El motor de imágenes conserva rutas del artículo, copias WebP y tamaños originales.
  MC325Imagenes.insertar(contenedor,t.innerHTML,op.section==='articulos'?op.ruta:null);
  for(const a of contenedor.querySelectorAll('a')){a.removeAttribute('href');a.removeAttribute('target');}
  for(const n of contenedor.querySelectorAll('[data-vista-math]')){const i=Number(n.dataset.vistaMath);n.removeAttribute('data-vista-math');n.textContent=p.math[i]===undefined?'':`$$${p.math[i]}$$`;}
  const walker=document.createTreeWalker(contenedor,NodeFilter.SHOW_TEXT);while(walker.nextNode()){const n=walker.currentNode;if(!n.parentElement?.closest('pre,code'))n.nodeValue=n.nodeValue.replace(new RegExp(p.token+'MATH(\\d+)END','g'),(m,i)=>p.inline[i]===undefined?m:`$${p.inline[i]}$`);}
  for(const n of contenedor.querySelectorAll('p')){if(/^Figura\s+/i.test(n.textContent.trim())||n.nextSibling?.nodeValue?.includes('mc325-pie-imagen'))n.classList.add('article-caption');if(n.querySelector('img'))n.classList.add('article-figure');}
  const originales=new Set([...String(op.original||'').matchAll(tikz)].map(m=>norm(m[1])+'\0'+norm(m[2])));
  for(const n of contenedor.querySelectorAll('[data-vista-fig]')){const i=Number(n.dataset.vistaFig);n.removeAttribute('data-vista-fig');if(p.figs[i])dibujar(n,p.figs[i],op,originales);}
  MC325Matematicas.renderizar([contenedor],()=>contenedor.isConnected);
}
export async function abrirVista(op){
  if(document.documentElement.dataset.mc325Role!=='admin'||document.documentElement.dataset.mc325Docente!=='true')return;
  const anterior=document.getElementById('mc325-vista-previa');if(anterior){anterior.close();anterior.remove();}
  const dialog=el('dialog'),head=el('header'),title=el('h2','Vista previa · '+(op.titulo||'Material')),close=el('button','Volver al editor'),nota=el('p','Vista local, sin guardar ni publicar. Los TikZ nuevos dependen del motor del navegador; el resultado definitivo se valida en GitHub. Los estilos especiales y la división por capítulos pueden diferir.');
  dialog.id='mc325-vista-previa';dialog.setAttribute('aria-label','Vista previa del material');dialog.style.cssText='width:min(1000px,calc(100% - 28px));max-height:90vh;overflow:auto;border:1px solid var(--dm-border,#dce1e7);border-radius:12px;padding:24px;margin:auto;background:var(--dm-surface,#fff);color:inherit;';
  if(document.documentElement.dataset.theme!=='dark'){dialog.style.background='#fff';dialog.style.color='#26313b';}else{dialog.style.background='var(--dm-surface,#1b2231)';dialog.style.color='var(--dm-text,#e5e7eb)';}
  head.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap';title.style.cssText='font-size:1.25rem;margin:0';close.type='button';close.className='mc325-context-action secondary';head.append(title,close);nota.style.cssText='font-size:.85rem;margin:12px 0 20px;opacity:.85';
  const contenedor=el('article');contenedor.className=(op.section==='articulos'?'latex-content':'ex-markdown')+' mc325-vista-contenido';contenedor.style.cssText='min-width:0;overflow-wrap:anywhere;line-height:1.8';
  const style=el('style');style.textContent='#mc325-vista-previa::backdrop{background:#101923a8}#mc325-vista-previa .mc325-vista-contenido img,#mc325-vista-previa .tikz-figure svg{max-width:100%;height:auto}#mc325-vista-previa .tikz-figure,#mc325-vista-previa .article-caption{text-align:center}#mc325-vista-previa .math-equation,#mc325-vista-previa .ex-mathblock,#mc325-vista-previa pre{overflow-x:auto}#mc325-vista-previa .article-caption{font-style:italic}#mc325-vista-previa .tikz-aviso{font-size:.85rem}';
  const urls=[];dialog.append(style,head,nota,contenedor);document.body.append(dialog);const focus=document.activeElement;
  dialog.addEventListener('close',()=>{window.MC325Matematicas?.limpiar([contenedor]);for(const u of urls)URL.revokeObjectURL(u);dialog.remove();if(focus?.isConnected)focus.focus({preventScroll:true});},{once:true});close.onclick=()=>dialog.close();dialog.showModal();
  try{if(op.archivo||op.rutaArchivo){let u=op.rutaArchivo;const f=op.archivo;if(f){if(f.size>2097152||! /\.(pdf|png|jpe?g|webp)$/i.test(f.name))throw new Error('Archivo de enunciado no admitido.');const ext=f.name.split('.').pop().toLowerCase(),tipo=({pdf:'application/pdf',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp'})[ext];u=URL.createObjectURL(new Blob([f],{type:tipo}));urls.push(u);}const link=el('a','Abrir documento en otra pestaña');link.href=u;link.target='_blank';link.rel='noopener noreferrer';contenedor.append(link);if(!/\.pdf$/i.test(f?.name||op.rutaArchivo)){const img=el('img');img.src=u;img.alt='Vista previa del enunciado';contenedor.append(img);}}else renderizar(contenedor,op,urls);}catch(e){contenedor.replaceChildren(el('p',e.message));}
}
