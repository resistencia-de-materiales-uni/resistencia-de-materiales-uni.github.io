/* MC325: seguimiento de ejecuciones públicas. No utiliza tokens ni escribe Firestore. */
(() => {
  'use strict';
  const repo='resistencia-de-materiales-uni/resistencia-de-materiales-uni.github.io';
  const base='https://api.github.com/repos/'+repo;
  const web='https://github.com/'+repo+'/actions';
  const wf='/actions/workflows/sincronizar-aportes.yml';
  const names=[['preparar','Recuperar y validar el aporte'],['compilar','Compilar y validar TikZ'],['guardar','Guardar en main'],['solicitar_despliegue','Solicitar despliegue']];
  const status={queued:'En espera de ejecutor',in_progress:'En ejecución',requested:'Solicitada',waiting:'En espera',pending:'Pendiente',success:'Correcto',failure:'Error',cancelled:'Cancelado',skipped:'Omitido',timed_out:'Tiempo agotado',action_required:'Requiere intervención',neutral:'Neutral',stale:'Obsoleto',completed:'Finalizado'};
  const fecha=x=>x&&Number.isFinite(Date.parse(x))?new Date(x).toLocaleString('es-PE',{timeZone:'America/Lima'}):'No disponible';
  const label=x=>status[x?.conclusion||x?.status]||'Sin estado verificable';
  const el=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e;};
  function link(txt,url){const a=el('a',txt,'mc325-context-action secondary');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
  function runURL(id){return web+'/runs/'+id;}
  const cache=new Map();
  async function get(path){
    const hit=cache.get(path);if(hit&&Date.now()-hit.at<15000)return hit.promise;
    const promise=(async()=>{const c=new AbortController(), timer=setTimeout(()=>c.abort(),12000);try{
      const r=await fetch(base+path,{signal:c.signal,cache:'no-store',headers:{Accept:'application/vnd.github+json'}});
      if(!r.ok)throw new Error(r.status===403||r.status===429?'GitHub limita temporalmente las consultas (HTTP '+r.status+').':'GitHub no respondió correctamente (HTTP '+r.status+').');
      return await r.json();
    }finally{clearTimeout(timer);}})();
    cache.set(path,{at:Date.now(),promise});try{return await promise;}catch(e){cache.delete(path);throw e;}
  }
  function failure(e){return e?.name==='AbortError'?'Tiempo de consulta agotado.':e?.message||'No se pudo consultar GitHub.';}
  function stateClass(x){return x?.conclusion==='success'?'mc325-track-ok':x?.conclusion==='failure'||x?.conclusion==='timed_out'?'mc325-track-error':'mc325-track-muted';}
  function jobList(jobs){const list=el('ul',undefined,'mc325-track-jobs');for(const [key,title] of names){const j=jobs.find(j=>j.name===key);const li=el('li');li.append(el('span',title),el('strong',j?label(j):'Aún sin registro',stateClass(j)));list.append(li);}return list;}
  function mount(host){
    if(!host||host.dataset.mounted)return;host.dataset.mounted='1';
    const header=el('div',undefined,'mc325-track-header'),title=el('h3','Estado del sistema de publicación'),refresh=el('button','Consultar GitHub','mc325-context-action secondary');refresh.type='button';header.append(title,refresh);
    const output=el('div',undefined,'mc325-track-result');output.setAttribute('aria-live','polite');
    host.append(header,output,link('Abrir historial de publicación',web+'/workflows/sincronizar-aportes.yml'));
    let busy=false;
    async function update(){if(busy||!host.isConnected)return;busy=true;refresh.disabled=true;output.replaceChildren(el('p','Consultando el historial público de GitHub…'));try{
      const r=await get(wf+'/runs?branch=main&per_page=20');if(!Array.isArray(r.workflow_runs))throw new Error('Respuesta de GitHub no reconocida.');
      const runs=r.workflow_runs, latest=runs[0], scheduled=runs.find(x=>x.event==='schedule');
      const nodes=[el('p','Última consulta: '+fecha(new Date().toISOString()))];
      if(latest){nodes.push(el('p','Última ejecución: #'+latest.run_number+' · '+(latest.event==='schedule'?'Programada':latest.event==='workflow_dispatch'?'Manual':latest.event)+' · '+label(latest)+' · '+fecha(latest.created_at),stateClass(latest)),link('Ver última ejecución',runURL(latest.id)));}
      else nodes.push(el('p','No hay ejecuciones en el historial consultado.'));
      if(scheduled){const age=(Date.now()-Date.parse(scheduled.created_at))/60000;nodes.push(el('p','Última ejecución programada: #'+scheduled.run_number+' · '+label(scheduled)+' · '+fecha(scheduled.created_at)+(age>20?' · Sin ejecución programada reciente (más de 20 min).':''),age>20?'mc325-track-muted':stateClass(scheduled)));}
      else nodes.push(el('p','No se encontró una ejecución programada entre las últimas 20. No demuestra que esté desactivada.','mc325-track-muted'));
      nodes.push(el('p','Este es el estado general de Actions, no el de un aporte específico. Para consultar un aporte, usa su propio botón. La última ejecución no garantiza que la cola esté vacía.','mc325-track-muted'));
      output.replaceChildren(...nodes);
    }catch(e){output.replaceChildren(el('p','Estado no verificable: '+failure(e),'mc325-track-muted'),el('p','No se puede deducir un fallo de publicación a partir de un error de consulta.'))}finally{busy=false;refresh.disabled=false;}}
    refresh.addEventListener('click',update);update();
    // Máximo 12 consultas automáticas por hora por pestaña visible; no lee Firestore.
    const interval=setInterval(()=>{if(!host.isConnected){clearInterval(interval);return;}if(!document.hidden)update();},300000);
  }
  function aporte(host,item){
    if(!host||!item||item.githubQueue!==true||!(/^[A-Za-z0-9_-]{1,100}$/).test(item.id))return;
    const button=el('button','Consultar etapas en GitHub','mc325-context-action secondary');button.type='button';
    const out=el('div',undefined,'mc325-track-result');out.setAttribute('aria-live','polite');
    host.append(button,out);
    button.addEventListener('click',async()=>{button.disabled=true;out.replaceChildren(el('p','Buscando la ejecución de este aporte…'));try{
      const name='mc325-aporte-publico-'+item.id;
      const a=await get('/actions/artifacts?per_page=20&name='+encodeURIComponent(name));
      if(!Array.isArray(a.artifacts))throw new Error('Respuesta de artefactos no reconocida.');
      const artifact=a.artifacts.filter(x=>x.name===name&&!x.expired&&x.workflow_run?.head_branch==='main'&&Number.isSafeInteger(x.workflow_run?.id)).sort((a,b)=>Date.parse(b.created_at)-Date.parse(a.created_at))[0];
      if(!artifact){out.replaceChildren(el('p','No hay un registro de ejecución asociado disponible. Puede estar esperando turno, haber fallado antes de generar el artefacto o corresponder a una ejecución anterior a esta actualización (los artefactos caducan tras un día).','mc325-track-muted'));return;}
      const id=artifact.workflow_run.id;
      const j=await get('/actions/runs/'+id+'/jobs?per_page=30');if(!Array.isArray(j.jobs))throw new Error('Respuesta de trabajos no reconocida.');
      const nodes=[el('p','Ejecución asociada al aporte · '+fecha(artifact.created_at)),jobList(j.jobs),link('Ver ejecución y errores / reintentar en GitHub',runURL(id))];
      const deployment=j.jobs.find(x=>x.name==='solicitar_despliegue');
      // Confirmar la entrega efectiva en el sitio (no confundir dispatch con despliegue).
      if(deployment?.conclusion==='success')try{
        const [rr,cc]=await Promise.all([fetch('data/gestion-github.json',{cache:'no-store'}),fetch('data/retiros-github.json',{cache:'no-store'})]);
        if(!rr.ok||!cc.ok)throw new Error('Catálogo no disponible');
        const [reg,ret]=await Promise.all([rr.json(),cc.json()]);
        let confirmado=reg.operaciones?.[item.id]?.estado==='aplicada'||Object.prototype.hasOwnProperty.call(ret,'firebase-'+item.id);
        if(!confirmado&&['articulos','ejercicios','examenes'].includes(item.section)){
          const c=await fetch('data/'+item.section+'.json',{cache:'no-store'});if(c.ok){const records=await c.json();confirmado=Array.isArray(records)&&records.some(x=>String(x.id)==='firebase-'+item.id);}
        }
        if(confirmado&&location.hostname==='resistencia-de-materiales-uni.github.io')nodes.push(el('p','Despliegue efectivo y confirmación en el sitio: correctos.','mc325-track-ok'));
        else if(reg.operaciones?.[item.id]?.estado==='rechazada')nodes.push(el('p','Operación rechazada: '+reg.operaciones[item.id].motivo,'mc325-track-error'));
        else nodes.push(el('p','Confirmación del despliegue: aún no disponible en el catálogo consultado.','mc325-track-muted'));
      }catch(_){nodes.push(el('p','No se pudo verificar el catálogo servido.','mc325-track-muted'));}
      if(deployment?.conclusion==='success')nodes.push(el('p','Solicitud de despliegue aceptada; el catálogo servido es la confirmación final.','mc325-track-muted'));
      else if(j.jobs.some(x=>['failure','timed_out','cancelled'].includes(x.conclusion)))nodes.push(el('p','Se detectó un trabajo fallido o cancelado. Revisa sus registros. La cola se conserva; una ejecución posterior puede reintentar el aporte.','mc325-track-error'));
      out.replaceChildren(...nodes);
    }catch(e){out.replaceChildren(el('p','No se pudieron verificar las etapas: '+failure(e),'mc325-track-muted'));}finally{button.disabled=false;}});
  }
  window.MC325Seguimiento=Object.freeze({mount,aporte});
})();
