// Catálogo complementario: GitHub conserva el material original. Firestore sirve
// metadatos aprobados en tiempo real y descarga el Markdown solo al abrirlo.
import {auth,db} from './firebase-mc325.js?v=20261202-auth2';
import {collection,query,where,onSnapshot,doc,getDocFromServer,runTransaction,serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
export const secciones=['articulos','ejercicios','examenes'];
export const esPublicable=s=>secciones.includes(s);
export function clasificacionValida(tipo,pc,ciclo){return ['pc','parcial','final','sustitutorio'].includes(tipo)&&/^\d{4}-[12]$/.test(ciclo||'')&&(tipo==='pc'?[1,2,3,4].includes(pc):pc===null);}
export function registro(s){const d=s.data();return {id:'firebase-'+s.id,publicacionId:s.id,unidad:d.unit,titulo:d.title,autor:d.authorName,origen:'estudiante',formato:'web',descripcion:'Aporte aprobado · Markdown + LaTeX',fecha:d.published?.toDate()?.toISOString()||null,tipo:d.examType,pc:d.examPc,ciclo:d.examCycle,orden:d.section==='examenes'?undefined:Number.MAX_SAFE_INTEGER-1};}
export async function observarPublicaciones(seccion,recibir,error){if(!esPublicable(seccion))throw new Error('Sección no válida.');if(seccion==='examenes')await auth.authStateReady();return onSnapshot(query(collection(db,'publicaciones'),where('section','==',seccion)),{includeMetadataChanges:true},snap=>{if(!snap.metadata.fromCache)recibir(snap.docs.filter(s=>s.data().githubQueue!==true).map(registro));},error);}
export async function leerPublicacion(item){if(!item.publicacionId||!/^\w[\w-]*$/.test(item.publicacionId))throw new Error('Publicación inválida.');const s=await getDocFromServer(doc(db,'publicaciones',item.publicacionId,'contenido','texto'));if(!s.exists()||typeof s.data().markdown!=='string')throw new Error('El aporte ya no está disponible.');return s.data().markdown;}
// Only inert TikZ source is allowed; other scripts are rejected at publication.
const tikz=/<script\s+type=["']text\/tikz["']([^>]*)>([\s\S]*?)<\/script\s*>/gi;
export function validarMarkdown(md){
  if(typeof md!=='string'||!md.trim()||md.length>60000||md.includes('\0'))throw new Error('El contenido debe ser texto no vacío de hasta 60 000 caracteres.');
  let n=0;
  const resto=md.replace(tikz,(_,attrs,code)=>{if(++n>24||code.length>20000||!code.trim())throw new Error('Máximo 24 figuras TikZ de hasta 20 000 caracteres cada una.');return '';});
  if(/<\s*\/?\s*script\b/i.test(resto))throw new Error('Solo se admiten bloques script de tipo text/tikz. No se admite JavaScript.');
  return md;
}
export function prepararMarkdownCloud(md){return validarMarkdown(md);}
export async function cargarGestion(id){const p=doc(db,'publicaciones',id),b=doc(p,'contenido','texto');const [s,t]=await Promise.all([getDocFromServer(p),getDocFromServer(b)]);if(!s.exists()||!t.exists())throw new Error('La publicación ya no existe.');return {...s.data(),markdown:t.data().markdown,version:s.data().published?.toMillis()};}
export async function editarPublicacion(id,version,datos){validarMarkdown(datos.markdown);const p=doc(db,'publicaciones',id),b=doc(p,'contenido','texto');return runTransaction(db,async tx=>{const s=await tx.get(p);if(!s.exists()||s.data().published?.toMillis()!==version)throw new Error('La publicación cambió. Vuelve a abrir el editor.');const d=s.data();const tipo=d.section==='examenes'?datos.examType:'',pc=tipo==='pc'?datos.examPc:null,ciclo=d.section==='examenes'?datos.examCycle:'';if(d.section==='examenes'&&!clasificacionValida(tipo,pc,ciclo))throw new Error('Clasificación de examen inválida.');tx.update(p,{title:datos.title,unit:datos.unit,examType:tipo,examPc:pc,examCycle:ciclo,published:serverTimestamp()});tx.set(b,{markdown:datos.markdown});});}
export async function eliminarPublicacion(id,version){const p=doc(db,'publicaciones',id),b=doc(p,'contenido','texto'),a=doc(db,'aportes',id);return runTransaction(db,async tx=>{const s=await tx.get(p),sol=await tx.get(a);if(!s.exists()||s.data().published?.toMillis()!==version)throw new Error('La publicación cambió. Vuelve a abrir el editor.');tx.delete(b);tx.delete(p);if(sol.exists()&&sol.data().status==='Aprobado')tx.update(a,{status:'Rechazado',reviewNote:'Retirado del catálogo por administración.',reviewerId:auth.currentUser.uid,updated:serverTimestamp()});});}

// Orden compartido del catálogo. No modifica ni duplica los archivos de GitHub.
export async function observarOrden(seccion,recibir,error){if(!esPublicable(seccion))throw new Error('Sección inválida.');if(seccion==='examenes')await auth.authStateReady();return onSnapshot(doc(db,'orden_catalogo',seccion),{includeMetadataChanges:true},s=>{if(!s.metadata.fromCache&&!s.metadata.hasPendingWrites)recibir(s.exists()?s.data().grupos||{}:{});},error);}
export async function guardarOrden(seccion,grupo,anterior,ids){if(!esPublicable(seccion)||!Array.isArray(ids)||ids.length>1000||new Set(ids).size!==ids.length)throw new Error('Orden inválido o demasiado largo.');const ref=doc(db,'orden_catalogo',seccion);return runTransaction(db,async tx=>{const s=await tx.get(ref),grupos=s.exists()?s.data().grupos||{}:{};if(JSON.stringify(grupos[grupo]||[])!==JSON.stringify(anterior))throw new Error('Otro administrador cambió el orden. Vuelve a intentarlo.');tx.set(ref,{grupos:{...grupos,[grupo]:ids},actualizado:serverTimestamp()});});}
