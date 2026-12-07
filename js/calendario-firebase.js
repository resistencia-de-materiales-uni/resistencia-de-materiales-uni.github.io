// Calendario MC325: una instantánea compartida y transacciones por evento.
import {auth,db} from './firebase-mc325.js?v=20261202-auth2';
import {doc,onSnapshot,runTransaction,serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const ref=doc(db,'calendario','curso');
const tipos=new Set(['examen','tarea','clase','feriado']);
export function normalizar(e){
  const r={id:String(e.id??''),start:String(e.start??''),end:e.end==null?null:String(e.end),allDay:e.allDay===true,title:String(e.title??'').trim(),tipo:String(e.tipo??'')};
  if(!r.id||r.id.length>100||!r.title||r.title.length>160||!tipos.has(r.tipo)||!/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2})?)?$/.test(r.start))throw new Error('Evento inválido: '+r.title);
  if(r.end!==null&&(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?$/.test(r.end)||r.end<=r.start))throw new Error('Hora de fin inválida.');
  if(e.horaLimite)r.horaLimite=String(e.horaLimite).slice(0,5);
  if(e.desc)r.desc=String(e.desc).slice(0,250);
  return r;
}
function validar(items){if(!Array.isArray(items)||items.length>500)throw new Error('El calendario admite hasta 500 eventos.');const list=items.map(normalizar);if(new Set(list.map(e=>e.id)).size!==list.length)throw new Error('Hay identificadores duplicados.');return list;}
export async function observar(callback,error){await auth.authStateReady();return onSnapshot(ref,{includeMetadataChanges:true},snap=>{try{callback({existe:snap.exists(),servidor:!snap.metadata.fromCache&&!snap.metadata.hasPendingWrites,items:snap.exists()?validar(snap.data().items):[]});}catch(e){error(e);}},error);}
export async function inicializar(items){const inicial=validar(items);return runTransaction(db,async tx=>{const snap=await tx.get(ref);if(snap.exists())throw new Error('El calendario ya fue inicializado. No se sobrescribió.');tx.set(ref,{items:inicial,actualizado:serverTimestamp()});});}
export function aplicarCambio(items,accion,evento,anterior){const lista=validar(items);const id=String(evento.id);const i=lista.findIndex(x=>x.id===id);if(accion==='crear'){if(i!==-1)throw new Error('El evento ya existe.');lista.push(normalizar(evento));}else{if(i===-1||JSON.stringify(lista[i])!==JSON.stringify(normalizar(anterior)))throw new Error('Otro administrador modificó este evento. Vuelve a abrirlo antes de guardar.');if(accion==='borrar')lista.splice(i,1);else if(accion==='editar')lista[i]=normalizar(evento);else throw new Error('Acción inválida.');}return validar(lista);}
export async function cambiar(accion,evento,anterior){return runTransaction(db,async tx=>{const snap=await tx.get(ref);if(!snap.exists())throw new Error('Inicializa el calendario antes de editar.');const items=aplicarCambio(snap.data().items,accion,evento,anterior);tx.update(ref,{items,actualizado:serverTimestamp()});return items;});}

// Retención de siete días calendario (hora de Lima). No depende de la zona del dispositivo.
export function fechaCorteLima(ahora=new Date()) {
  const partes=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Lima',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(ahora);
  const valor=tipo=>partes.find(p=>p.type===tipo).value;
  const corte=new Date(`${valor('year')}-${valor('month')}-${valor('day')}T00:00:00Z`);
  corte.setUTCDate(corte.getUTCDate()-7);
  return corte.toISOString().slice(0,10);
}
export function eventoVencido(evento,corte){
  const fecha=String(evento.end||evento.start||'').slice(0,10);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(fecha))return false;
  const d=new Date(fecha+'T00:00:00Z');
  return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===fecha&&fecha<=corte;
}
export async function limpiarVencidos(){
  const corte=fechaCorteLima();
  // Leer de nuevo dentro de la transacción: preservar cambios simultáneos de otros administradores.
  return runTransaction(db,async tx=>{
    const snap=await tx.get(ref);
    if(!snap.exists())return 0;
    const actuales=validar(snap.data().items);
    const vigentes=actuales.filter(e=>!eventoVencido(e,corte));
    const cantidad=actuales.length-vigentes.length;
    if(cantidad)tx.update(ref,{items:vigentes,actualizado:serverTimestamp()});
    return cantidad;
  });
}
