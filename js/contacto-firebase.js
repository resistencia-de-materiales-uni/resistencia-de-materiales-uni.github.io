import {auth,db} from './firebase-mc325.js?v=20261202-auth2';
import {doc,getDocFromServer,runTransaction,serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const ref=doc(db,'contacto','curso');
const publica=doc(db,'configuracion_publica','curso');
export async function leerContacto(){
  const snap=await getDocFromServer(ref);
  return snap.exists()?{datos:snap.data().datos,revision:snap.data().revision}:null;
}
export async function guardarContacto(datos,revision,uid){
  if(!uid||auth.currentUser?.uid!==uid)throw new Error('Cambió la sesión.');
  return runTransaction(db,async tx=>{
    const snap=await tx.get(ref);
    if(auth.currentUser?.uid!==uid)throw new Error('Cambió la sesión.');
    if((snap.exists()?snap.data().revision:0)!==revision)throw new Error('Otro administrador modificó Contacto. Recarga antes de guardar.');
    tx.set(ref,{datos,revision:revision+1,actualizado:serverTimestamp()});
    tx.set(publica,{docente:datos.docente.nombre,ciclo:datos.curso.ciclo,revision:revision+1,actualizado:serverTimestamp()});
    return revision+1;
  });
}
