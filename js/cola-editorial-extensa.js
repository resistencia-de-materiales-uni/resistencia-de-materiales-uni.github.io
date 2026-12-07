/* Transporte editorial por fragmentos. No se usa para aportes estudiantiles. */
export const MAX_MARKDOWN=5*1024*1024, MAX_OPERACION=6*1024*1024;
export const BLOQUE=700000, MAX_FRAGMENTOS=6;
const encoder=new TextEncoder(), decoder=new TextDecoder('utf-8',{fatal:true});
export const sha256=async raw=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',raw)),v=>v.toString(16).padStart(2,'0')).join('');
export function validarMarkdownEditorial(md){
  if(typeof md!=='string'||!md.trim()||encoder.encode(md).length>MAX_MARKDOWN||md.includes('\0'))throw new Error('Markdown no vacío de hasta 5 MiB (UTF-8).');
  let n=0;
  const resto=md.replace(/<script\s+type=["']text\/tikz["']([^>]*)>([\s\S]*?)<\/script\s*>/gi,(_,attrs,code)=>{
    const externa=!code && / data-mc325-fuente="[0-9a-f]{64}" data-mc325-svg="[0-9a-f]{64}"$/.test(attrs);
    if(++n>160||(!externa&&!code.trim())||encoder.encode(code).length>1572864)throw new Error('Máximo 160 figuras y 1,5 MiB por figura.');return '';
  });
  if(/<\s*\/?\s*script\b/i.test(resto))throw new Error('Solo se admiten scripts de tipo text/tikz.');
  return md;
}
function resumen(op){
  const {action,section,id,title,group}=op;
  const r={action,section,id,title,group};
  if(Array.isArray(op.changes))r.changes=op.changes.map(({action,id,title})=>({action,id,title}));
  return JSON.stringify(r);
}
function b64(raw){let s='';for(let i=0;i<raw.length;i+=8192)s+=String.fromCharCode(...raw.subarray(i,i+8192));return btoa(s);}
async function transformar(raw,tipo,limite){
  const motor=tipo==='comprimir'?new CompressionStream('gzip'):new DecompressionStream('gzip');
  const reader=new Blob([raw]).stream().pipeThrough(motor).getReader(), partes=[];let n=0;
  try{for(;;){const {done,value}=await reader.read();if(done)break;n+=value.length;if(n>limite)throw new Error('Tamaño descomprimido fuera del límite.');partes.push(value);}}
  catch(e){await reader.cancel().catch(()=>{});throw e;}
  const out=new Uint8Array(n);let i=0;for(const p of partes){out.set(p,i);i+=p.length;}return out;
}
export async function empaquetar(op){
  const payload=JSON.stringify(op), raw=encoder.encode(payload);
  if(raw.length>MAX_OPERACION)throw new Error('El lote supera 6 MiB. Publica los artículos extensos por separado.');
  // Las operaciones pequeñas conservan exactamente el formato anterior.
  if(raw.length<=400000)return {cabecera:{payload},fragmentos:[]};
  let data=raw,codec='raw';
  if(typeof CompressionStream==='function'){
    try{const gz=await transformar(raw,'comprimir',MAX_OPERACION+65536);if(gz.length<raw.length){data=gz;codec='gzip';}}catch(_){/* transporte sin compresión */}
  }
  const fragmentos=[];for(let i=0;i<data.length;i+=BLOQUE)fragmentos.push({indice:fragmentos.length,base64:b64(data.subarray(i,i+BLOQUE))});
  if(fragmentos.length>MAX_FRAGMENTOS)throw new Error('Demasiados fragmentos. Reduce el lote.');
  return {cabecera:{payload:resumen(op),fragmentos:fragmentos.length,codec,bytes:raw.length,bytesTransporte:data.length,sha256:await sha256(raw)},fragmentos};
}
export function validarCabecera(d){
  if(!Number.isInteger(d.fragmentos)||d.fragmentos<1||d.fragmentos>MAX_FRAGMENTOS||!Number.isInteger(d.bytes)||d.bytes<=400000||d.bytes>MAX_OPERACION||!Number.isInteger(d.bytesTransporte)||d.bytesTransporte<1||d.bytesTransporte>d.bytes||Math.ceil(d.bytesTransporte/BLOQUE)!==d.fragmentos||!['raw','gzip'].includes(d.codec)||!/^[0-9a-f]{64}$/.test(d.sha256)|| (d.codec==='raw'&&d.bytes!==d.bytesTransporte))throw new Error('Cabecera fragmentada inválida.');
  return d.fragmentos;
}
export async function reconstruir(d,partes){
  if(!Object.hasOwn(d,'fragmentos'))return JSON.parse(d.payload);
  const n=validarCabecera(d);if(partes.length!==n)throw new Error('Faltan fragmentos de la operación.');
  const data=new Uint8Array(d.bytesTransporte);let pos=0;
  for(let i=0;i<n;i++){
    const p=partes[i];if(p?.indice!==i||typeof p.base64!=='string'||p.base64.length>933336||! /^[A-Za-z0-9+/]+={0,2}$/.test(p.base64))throw new Error('Fragmento inválido.');
    const binary=atob(p.base64), esperado=Math.min(BLOQUE,data.length-pos);
    if(binary.length!==esperado)throw new Error('Longitud de fragmento inválida.');
    for(let j=0;j<binary.length;j++)data[pos+j]=binary.charCodeAt(j);pos+=binary.length;
  }
  const raw=d.codec==='gzip'?await transformar(data,'descomprimir',d.bytes):data;
  if(raw.length!==d.bytes||await sha256(raw)!==d.sha256)throw new Error('La operación no supera la comprobación de integridad.');
  const op=JSON.parse(decoder.decode(raw));if(resumen(op)!==d.payload)throw new Error('El resumen no coincide con la operación.');return op;
}
