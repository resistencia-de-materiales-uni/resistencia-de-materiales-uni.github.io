// MC325: bibliografía separada del catálogo público de GitHub.
import {auth,db} from './firebase-mc325.js?v=20261202-auth2';
import {doc,getDocFromServer,runTransaction,serverTimestamp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const privada=doc(db,'bibliografia','privada'), publica=doc(db,'bibliografia','publica');
export async function leerBibliografia(member){
  await auth.authStateReady();
  const snap=await getDocFromServer(member?privada:publica);
  return snap.exists()?{revision:snap.data().revision,recursos:snap.data().recursos}:null;
}
export async function guardarBibliografia(rows,revision){
  const uid=auth.currentUser?.uid;
  if(!uid)throw new Error('Inicia sesión como administrador.');
  if(!Array.isArray(rows)||rows.length>100||new TextEncoder().encode(JSON.stringify(rows)).length>200000)throw new Error('La bibliografía admite hasta 100 referencias y 200 KB.');
  const metadata=rows.map(({id,categoria,tipo,titulo,descripcion})=>({id,categoria,tipo,titulo,descripcion}));
  return runTransaction(db,async tx=>{
    const actual=await tx.get(privada);
    if(auth.currentUser?.uid!==uid)throw new Error('Cambió la sesión.');
    if((actual.exists()?actual.data().revision:0)!==revision)throw new Error('Otro administrador modificó la bibliografía. Recarga antes de guardar.');
    const siguiente=revision+1;
    tx.set(privada,{recursos:rows,revision:siguiente,actualizado:serverTimestamp()});
    tx.set(publica,{recursos:metadata,revision:siguiente,actualizado:serverTimestamp()});
    return siguiente;
  });
}
