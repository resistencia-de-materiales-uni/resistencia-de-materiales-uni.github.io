// Importación local; nada del ZIP se ejecuta ni se extrae al sistema de archivos.
const MAX_ORIG=8*1024*1024, MAX_ZIP=16*1024*1024, MAX_TOTAL=32*1024*1024, MAX_FILES=12;
const IMG=/\.(png|jpe?g|webp|svg)$/i, MD=/\.(md|txt)$/i;
const utf8=new TextDecoder('utf-8',{fatal:true});
const fail=m=>{throw new Error(m);};
export function rutaValida(p){return typeof p==='string'&&p.length<=220&&p.split('/').every(x=>x&&x!=='.'&&x!=='..'&&x.length<=120&&!/[\\:\x00-\x1f\x7f<>"'?#%]/.test(x)&&!x.startsWith('.'));}
function b64(bytes){let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s);}
const table=Uint32Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
function crc(bytes){let c=0xffffffff;for(const b of bytes)c=table[(c^b)&255]^(c>>>8);return (c^0xffffffff)>>>0;}
export async function leerZip(file,soloLista=false){
  if(!file||file.size>MAX_ZIP||file.size<22)fail('ZIP de hasta 16 MB.');
  const bytes=new Uint8Array(await file.arrayBuffer()),v=new DataView(bytes.buffer),u16=p=>v.getUint16(p,true),u32=p=>v.getUint32(p,true);
  let end=-1;for(let p=bytes.length-22;p>=Math.max(0,bytes.length-65557);p--)if(u32(p)===0x06054b50&&p+22+u16(p+20)===bytes.length){end=p;break;}
  if(end<0||u16(end+4)||u16(end+6)||u16(end+8)!==u16(end+10))fail('ZIP no válido o dividido en varios volúmenes.');
  const n=u16(end+10),start=u32(end+16),size=u32(end+12);if(n>80||start+size!==end)fail('ZIP64 o demasiadas entradas.');
  let p=start,total=0;const entries=[],seen=new Set();
  for(let i=0;i<n;i++){
    if(p+46>end||u32(p)!==0x02014b50)fail('Directorio ZIP inválido.');
    const flags=u16(p+8),method=u16(p+10),checksum=u32(p+16),packed=u32(p+20),len=u32(p+24),nl=u16(p+28),el=u16(p+30),cl=u16(p+32),external=u32(p+38),off=u32(p+42);
    if(p+46+nl+el+cl>end||!nl||u16(p+34)||(flags&0x2041)||![0,8].includes(method)||(external>>>16&0xf000)===0xa000)fail('ZIP cifrado, enlace simbólico o formato no admitido.');
    let name;try{name=utf8.decode(bytes.subarray(p+46,p+46+nl));}catch{fail('Los nombres del ZIP deben usar UTF-8.');}
    const nameBytes=bytes.subarray(p+46,p+46+nl);p+=46+nl+el+cl;
    const dir=name.endsWith('/'),check=dir?name.slice(0,-1):name;
    // Ignorar metadatos de macOS únicamente después de descartar rutas peligrosas.
    if(check.split('/').some(x=>!x||x==='.'||x==='..')||/[\\:\x00-\x1f]/.test(check))fail('Ruta insegura en ZIP.');
    if(name.startsWith('__MACOSX/')||name.split('/').pop()==='.DS_Store')continue;
    if(!rutaValida(check))fail('Nombre de archivo no admitido en ZIP: '+check);
    if(dir)continue;
    if(!IMG.test(name)&&!MD.test(name))fail('El ZIP solo admite un Markdown/TXT e imágenes. Archivo no admitido: '+name);
    if(seen.has(name.toLowerCase()))fail('Nombres duplicados dentro del ZIP.');seen.add(name.toLowerCase());
    if(len>(MD.test(name)?60000:MAX_ORIG)||len===0||(total+=len)>MAX_TOTAL)fail('Se excede el tamaño descomprimido permitido.');
    if(off+30>start||u32(off)!==0x04034b50||u16(off+6)!==flags||u16(off+8)!==method)fail('Cabecera local ZIP inválida.');
    const lnl=u16(off+26),at=off+30+lnl+u16(off+28);if(lnl!==nl||at+packed>start||!nameBytes.every((b,j)=>bytes[off+30+j]===b))fail('Nombre o tamaño ZIP inconsistente.');
    entries.push({name,method,checksum,packed,len,at});
  }
  if(p!==end||entries.filter(e=>MD.test(e.name)).length!==1||entries.filter(e=>IMG.test(e.name)).length>MAX_FILES)fail('El ZIP debe contener exactamente un .md o .txt y hasta 12 imágenes.');
  if(soloLista)return entries.map(e=>e.name);
  const output=[];
  for(const e of entries){let raw;
    if(e.method===0){raw=bytes.slice(e.at,e.at+e.packed);}
    else{const reader=new Blob([bytes.subarray(e.at,e.at+e.packed)]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();let chunks=[],count=0;try{while(true){const {value,done}=await reader.read();if(done)break;count+=value.length;if(count>e.len){await reader.cancel();fail('El ZIP supera el tamaño declarado.');}chunks.push(value);}}finally{reader.releaseLock();}raw=new Uint8Array(count);let j=0;for(const c of chunks){raw.set(c,j);j+=c.length;}}
    if(raw.length!==e.len||crc(raw)!==e.checksum)fail('Archivo ZIP dañado: '+e.name);
    output.push({path:e.name,bytes:raw});
  }
  return output;
}
async function prepararImagen(path,raw){
  if(!rutaValida(path)||!IMG.test(path)||!raw.length||raw.length>MAX_ORIG)fail('Imagen inválida: '+path);
  if(/\.svg$/i.test(path)){
    if(raw.length>300000)fail('SVG superior a 300 KB: '+path);
    const text=utf8.decode(raw);
    if(/<!\s*(?:DOCTYPE|ENTITY)|<\?(?!xml\s)|<\s*(?:script|foreignObject|iframe|image|animate\w*|set)\b|\son\w+\s*=/i.test(text))fail('SVG con elementos no admitidos: '+path);
    const xml=new DOMParser().parseFromString(text,'image/svg+xml');if(xml.documentElement.namespaceURI!=='http://www.w3.org/2000/svg'||xml.documentElement.localName!=='svg'||xml.querySelector('parsererror'))fail('SVG inválido: '+path);
    return {path,format:'svg',data:b64(raw)};
  }
  const bitmap=await createImageBitmap(new Blob([raw]));try{
    if(!bitmap.width||!bitmap.height||bitmap.width*bitmap.height>40000000)fail('Imagen de dimensiones excesivas: '+path);
    for(const max of [1800,1500,1200,1000,800]){
      const scale=Math.min(1,max/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
      const ctx=canvas.getContext('2d',{alpha:true});ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
      const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));if(blob&&blob.size<=300000)return {path,format:'png',data:b64(new Uint8Array(await blob.arrayBuffer()))};
    }fail('No se pudo reducir la imagen a 300 KB: '+path);
  }finally{bitmap.close();}
}
export async function preparar(file,files,conEnunciado=false){
  files=Array.from(files||[]);let attachmentName='',attachmentText='',documento='',sources=[];
  if(file?.name&&/\.zip$/i.test(file.name)){
    if(files.length)fail('Usa el ZIP o las imágenes separadas, no ambos a la vez.');
    const entries=await leerZip(file);const doc=entries.find(e=>MD.test(e.path));documento=doc.path;attachmentName=doc.path.split('/').pop();attachmentText=utf8.decode(doc.bytes);sources=entries.filter(e=>IMG.test(e.path));
  }else{
    if(file?.name){if(!MD.test(file.name)||file.size>60000||file.name.length>120)fail('Adjunta un .md o .txt de hasta 60 KB.');attachmentName=file.name;attachmentText=utf8.decode(await file.arrayBuffer());}
    if(files.length>MAX_FILES||files.reduce((sum,f)=>sum+f.size,0)>MAX_TOTAL)fail('Máximo 12 imágenes y 32 MB de origen.');
    for(const f of files){if(!IMG.test(f.name)||f.size>MAX_ORIG||!rutaValida(f.name))fail('Imagen no admitida: '+f.name);sources.push({path:f.name,bytes:new Uint8Array(await f.arrayBuffer())});}
  }
  if(attachmentName&&(!attachmentText.trim()||attachmentText.includes('\0')||attachmentText.length>60000))fail('El archivo debe contener texto válido.');
  if(new Set(sources.map(s=>s.path.toLowerCase())).size!==sources.length)fail('Hay imágenes con el mismo nombre.');
  const images=[];for(const s of sources)images.push(await prepararImagen(s.path,s.bytes));
  const adjuntosJson=images.length?JSON.stringify({v:1,documento,imagenes:images}):'';
  if(new TextEncoder().encode(adjuntosJson).length>(conEnunciado?240000:440000))fail('Las imágenes juntas superan el presupuesto temporal ('+(conEnunciado?'180':'330')+' KB aprox. de datos binarios). Reduce su tamaño o utiliza SVG simples.');
  return {attachmentName,attachmentText,adjuntosJson};
}
export function montar(form,actualizar){
  const text=form.elements.file,images=form.elements.imagenes,list=form.querySelector('[data-lista-imagenes]'),drop=form.querySelector('[data-drop-imagenes]');if(!images||!list)return;
  let version=0;
  function add(name,remove){const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:5px 0';const label=document.createElement('span');label.textContent=name;label.style.overflowWrap='anywhere';row.append(label);if(IMG.test(name)){const b=document.createElement('button');b.type='button';b.className='mc325-context-action secondary';b.textContent='Copiar referencia';b.addEventListener('click',async()=>{const ref='![Figura]('+name.split('/').map(encodeURIComponent).join('/')+')';try{await navigator.clipboard.writeText(ref);b.textContent='Copiado';}catch{const a=form.elements.description;a.setRangeText('\n'+ref+'\n',a.selectionStart,a.selectionEnd,'end');a.focus();}});row.append(b);}if(remove){const b=document.createElement('button');b.type='button';b.className='mc325-context-action secondary';b.textContent='Quitar';b.addEventListener('click',remove);row.append(b);}list.append(row);}
  async function render(){const n=++version;list.replaceChildren();const f=text.files[0],zip=f&&/\.zip$/i.test(f.name);images.disabled=!!zip;if(drop)drop.hidden=!!zip;if(zip){list.textContent='Revisando estructura ZIP…';try{const names=await leerZip(f,true);if(n!==version)return;list.replaceChildren();const doc=names.find(x=>MD.test(x));const base=doc.split('/').slice(0,-1);for(const name of names){let parts=name.split('/'),i=0;while(i<base.length&&i<parts.length&&base[i]===parts[i])i++;const relative=[...Array(base.length-i).fill('..'),...parts.slice(i)].join('/');add(MD.test(name)?name:relative,null);}}catch(e){if(n===version)list.textContent=e.message;}return;}
    for(const f of images.files)add(f.name,()=>{const dt=new DataTransfer();for(const x of images.files)if(x!==f)dt.items.add(x);images.files=dt.files;render();});}
  drop?.addEventListener('dragover',e=>{e.preventDefault();if(!images.disabled)e.dataTransfer.dropEffect='copy';});drop?.addEventListener('drop',e=>{e.preventDefault();if(images.disabled)return;const dt=new DataTransfer();for(const f of [...images.files,...e.dataTransfer.files])dt.items.add(f);images.files=dt.files;render();});text.addEventListener('change',render);images.addEventListener('change',render);form.addEventListener('reset',()=>{version++;setTimeout(render,0);});render();
}
