/* Presentación común de editores manuales. No modifica su persistencia. */
(function(){
  'use strict';
  const modales = new Map();
  const ids = {
    'panel-articulos': ['art-form-titulo','art-cancelar'],
    'panel-documentos': ['pdf-form-titulo','pdf-cancelar'],
    'ex-editor': ['ex-editor-titulo','ex-editor-cerrar'],
    'em-editor': ['em-editor-title','em-cerrar-editor']
  };
  function obtener(id){
    if(modales.has(id))return modales.get(id);
    const editor=document.getElementById(id), config=ids[id];
    if(!editor||!config)throw new Error('Editor no disponible: '+id);
    const modal=document.createElement('dialog');
    modal.className='mc325-editor-dialog';
    modal.setAttribute('aria-labelledby',config[0]);
    editor.before(modal);modal.append(editor);
    modal.addEventListener('cancel',ev=>{
      ev.preventDefault();
      if(editor.querySelector('button[type="submit"]:disabled'))return;
      document.getElementById(config[1])?.click();
    });
    modales.set(id,modal);return modal;
  }
  function abrir(id){
    const modal=obtener(id), editor=document.getElementById(id);
    editor.hidden=false;
    if(!modal.open){modal.showModal();modal.scrollTop=0;}
  }
  function cerrar(id){
    const editor=document.getElementById(id),modal=modales.get(id);
    if(editor)editor.hidden=true;
    if(modal?.open)modal.close();
  }
  window.MC325EditorModal={abrir,cerrar};
})();
