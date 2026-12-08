/* E.4: buscador único. Índice estático, sin escrituras ni consultas Firebase nuevas. */
const member=()=>['student','admin'].includes(document.documentElement.dataset.mc325Role);
const labels={articulos:'Artículos',ejercicios:'Ejercicios',examenes:'Exámenes',recursos:'Recursos',paginas:'Páginas'};
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const stop=new Set(['de','del','la','el','los','las','y','en','para','un','una','por','al','con']);
const words=s=>norm(s).split(' ').filter(Boolean).filter(x=>!stop.has(x));
const roots={articulos:'materiales.html',ejercicios:'ejercicios.html',examenes:'examenes.html',recursos:'recursos.html'};
const pages=[['Inicio','index.html'],['Desarrollo del curso · Artículos','materiales.html'],['Ejercicios resueltos','ejercicios.html'],['Recursos adicionales · Bibliografía recomendada · Libros','recursos.html'],['Foro de consultas','foro.html'],['Sobre el proyecto','acerca.html'],['Exámenes pasados','examenes.html',true],['Calendario de actividades','calendario.html',true],['Contacto del curso','contacto.html',true]];
const pageRows=()=>pages.filter(p=>!p[2]||member()).map(p=>({kind:'paginas',title:p[0],meta:'Navegación',url:p[1],body:''}));
function localLink(row){try{const u=new URL(row.url,document.baseURI), base=new URL('.',document.baseURI);const file=u.pathname.slice(base.pathname.length);return u.origin===base.origin&&u.pathname.startsWith(base.pathname)&&!u.username&&!u.password&&(row.kind==='paginas'?pages.some(p=>p[1]===file&&(!p[2]||member())):roots[row.kind]===file&&(row.kind!=='examenes'||member()))?u.href:null;}catch(_){return null;}}
function rank(rows,query,kind='todos'){
  const q=norm(query), tokens=words(query);if(!q)return [];const terms=tokens.length?tokens:q.split(' ');
  return rows.filter(r=>(kind==='todos'||r.kind===kind)&&localLink(r)).map(r=>{
    const title=norm(r.title), meta=norm(r.meta),body=norm(r.body+' '+(r.detail||''));let score=0;
    if(title===q)score+=140;else if(title.includes(q))score+=85;
    if(meta.includes(q))score+=32;if(body.includes(q))score+=12;
    for(const t of terms){const hit=(s)=>s.split(' ').some(w=>w===t||(t.length>=4&&w.startsWith(t))||(w.length>=4&&t.startsWith(w)));if(hit(title))score+=26;else if(hit(meta))score+=11;else if(hit(body))score+=3;else return null;}
    return {r,score};
  }).filter(Boolean).sort((a,b)=>b.score-a.score||String(a.r.title).localeCompare(b.r.title,'es')).map(x=>x.r);
}
const get=async path=>{const r=await fetch(new URL(path,document.baseURI),{cache:'no-cache'});if(!r.ok)throw Error('No se pudo cargar '+path);return r.json();};
let publicPromise, examPromise, fallback=false;
async function publicRows(){
  try{const x=await get('data/busqueda-publica.json');if(x.version!==1||!Array.isArray(x.items))throw Error('Índice incompatible');fallback=false;return x.items.filter(r=>['articulos','ejercicios','recursos'].includes(r.kind));}catch(_){fallback=true;const [a,d,e,u,r]=await Promise.all(['articulos','documentos','ejercicios','unidades','recursos'].map(n=>get('data/'+n+'.json')));const names=new Map(u.map(x=>[x.id,x.nombre]));const make=(kind,x,param,meta)=>({kind,title:x.titulo,meta:meta||'',detail:x.descripcion||'',body:'',url:roots[kind]+'?'+new URLSearchParams({[param]:x.id})});return [...a.map(x=>make('articulos',x,'articulo',names.get(x.unidad))),...d.map(x=>make('articulos',x,'documento',names.get(x.ubicacion))),...e.map(x=>make('ejercicios',x,'ejercicio',names.get(x.unidad))),...r.recursos.filter(x=>x.categoria!=='bibliografia').map(x=>make('recursos',x,'recurso',x.categoria))];}
}
async function examRows(){const rows=await get('data/examenes.json');return rows.map(x=>({kind:'examenes',title:x.titulo,meta:[x.ciclo,x.tipo,x.pc?'PC'+x.pc:'',x.formato==='pdf'?'PDF':'WEB'].filter(Boolean).join(' · '),detail:x.descripcion||'',body:'',url:'examenes.html?'+new URLSearchParams({examen:x.id})}));}
async function load(){const base=await (publicPromise??=publicRows().catch(e=>{publicPromise=null;throw e}));let exams=[],examError=false;if(member()){try{exams=await (examPromise??=examRows().catch(e=>{examPromise=null;throw e}));}catch(_){examError=true;}}return {rows:[...base,...(member()?exams:[]),...pageRows()],examError};}
/* Resultados desplegables bajo el buscador original; no se utiliza dialog. */
const el=(tag,text,cl)=>{const x=document.createElement(tag);if(text!=null)x.textContent=text;if(cl)x.className=cl;return x;};
function css(){if(document.getElementById('mc325-busqueda-css'))return;const l=el('link');l.id='mc325-busqueda-css';l.rel='stylesheet';l.href='css/buscador-mc325.css?v=e4-dropdown1';document.head.append(l);}
export function conectar(input){
  if(input.dataset.mc325DropdownBound)return;
  input.dataset.mc325DropdownBound='1';css();
  const bar=input.closest('.search-bar')||input.parentElement;
  const mq=matchMedia('(max-width:1050px)');
  const panel=el('div',null,'mc325-busqueda-dropdown');panel.id='mc325-busqueda-dropdown';panel.hidden=true;
  const head=el('div',null,'mc325-busqueda-tools');
  const status=el('span',null,'mc325-busqueda-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
  const select=el('select');select.setAttribute('aria-label','Filtrar resultados por sección');
  const out=el('div',null,'mc325-busqueda-list');out.id='mc325-busqueda-resultados';out.setAttribute('role','listbox');out.setAttribute('aria-label','Resultados de búsqueda');
  head.append(status,select);panel.append(head,out);document.body.append(panel);
  input.setAttribute('role','combobox');input.setAttribute('aria-autocomplete','list');input.setAttribute('aria-controls',out.id);input.setAttribute('aria-expanded','false');input.setAttribute('autocomplete','off');
  let seq=0,timer,active=-1,composing=false;
  function filters(){const prev=select.value;select.replaceChildren();for(const [value,name] of [['todos','Todos'],...Object.entries(labels)]){if(value==='examenes'&&!member())continue;const opt=el('option',name);opt.value=value;select.append(opt);}if([...select.options].some(x=>x.value===prev))select.value=prev;}
  function position(){
    if(panel.hidden)return;
    if(!bar.getClientRects().length||!input.getClientRects().length){close();return;}
    if(mq.matches){
      const slot=bar.closest('.mc325-mobile-search');if(!slot||!document.body.classList.contains('mc325-mobile-menu-open')){close();return;}
      if(panel.parentElement!==slot)slot.append(panel);panel.classList.add('mc325-busqueda-inline');panel.removeAttribute('style');
    }else{
      if(panel.parentElement!==document.body)document.body.append(panel);panel.classList.remove('mc325-busqueda-inline');
      const r=bar.getBoundingClientRect(),w=Math.min(Math.max(r.width,380),440,window.innerWidth-16),left=Math.max(8,Math.min(r.right-w,window.innerWidth-w-8)),top=r.bottom+6;
      Object.assign(panel.style,{width:w+'px',left:left+'px',top:top+'px',maxHeight:Math.max(80,Math.min(480,window.innerHeight-top-12))+'px'});
    }
  }
  function clearActive(){active=-1;input.removeAttribute('aria-activedescendant');for(const a of out.children)a.setAttribute('aria-selected','false');}
  function close(){++seq;clearTimeout(timer);panel.hidden=true;input.setAttribute('aria-expanded','false');clearActive();}
  function open(){panel.hidden=false;input.setAttribute('aria-expanded','true');position();}
  function render(){
    clearTimeout(timer);const q=input.value.trim();if(!q){close();return;}
    const ticket=++seq;clearActive();out.replaceChildren();status.textContent='Buscando…';open();if(panel.hidden)return;
    timer=setTimeout(async()=>{
      try{const {rows,examError}=await load();if(ticket!==seq||panel.hidden)return;
        const hits=rank(rows,q,select.value);status.textContent=hits.length?`${hits.length} resultado${hits.length===1?'':'s'}${hits.length>40?' · 40 visibles':''}`:'Sin coincidencias';
        status.title=(fallback?'Índice de títulos (vista local). ':'')+(examError?'No se pudo consultar el catálogo de exámenes.':'');
        for(const r of hits.slice(0,40)){const url=localLink(r);if(!url)continue;const a=el('a',null,'mc325-busqueda-result');a.href=url;a.id='mc325-busqueda-opcion-'+out.children.length;a.setAttribute('role','option');a.setAttribute('aria-selected','false');a.tabIndex=-1;
          a.append(el('strong',r.title),el('span',labels[r.kind]+(r.meta?' · '+r.meta:''),'mc325-busqueda-meta'));if(r.detail)a.append(el('span',r.detail,'mc325-busqueda-desc'));out.append(a);}
      }catch(_){if(ticket===seq&&!panel.hidden)status.textContent='No se pudo cargar. Vuelve a intentar.';}
    },130);
  }
  function move(delta){const list=[...out.children];if(!list.length)return;if(active<0)active=delta>0?0:list.length-1;else active=(active+delta+list.length)%list.length;list.forEach((a,i)=>a.setAttribute('aria-selected',String(i===active)));input.setAttribute('aria-activedescendant',list[active].id);list[active].scrollIntoView({block:'nearest'});}
  filters();
  input.addEventListener('input',()=>{if(!composing)render();});
  input.addEventListener('compositionstart',()=>{composing=true;});input.addEventListener('compositionend',()=>{composing=false;render();});
  input.addEventListener('focus',()=>{if(input.value.trim()&&panel.hidden)render();});
  input.addEventListener('click',()=>{if(input.value.trim()&&panel.hidden)render();});
  input.addEventListener('search',()=>{if(!input.value.trim())close();});
  input.addEventListener('keydown',e=>{if(e.isComposing||composing)return;
    if(e.key==='Enter'){e.preventDefault();if(!panel.hidden&&active>=0&&out.children[active])out.children[active].click();else if(panel.hidden)render();}
    else if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!input.value.trim())return;e.preventDefault();if(panel.hidden)render();else move(e.key==='ArrowDown'?1:-1);}
  });
  select.addEventListener('change',render);
  out.addEventListener('click',e=>{if(e.target.closest('a'))setTimeout(close,0);});
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!bar.contains(e.target)&&!panel.contains(e.target))close();},true);
  document.addEventListener('focusin',e=>{if(!panel.hidden&&!bar.contains(e.target)&&!panel.contains(e.target))close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();e.stopImmediatePropagation();close();input.focus({preventScroll:true});close();}},true);
  window.addEventListener('resize',position);window.addEventListener('scroll',position,true);mq.addEventListener('change',close);
  new MutationObserver(()=>{if(!member()){examPromise=null;out.replaceChildren();clearActive();}filters();if(!panel.hidden)render();}).observe(document.documentElement,{attributes:true,attributeFilter:['data-mc325-role']});
  new MutationObserver(()=>{if(mq.matches&&!document.body.classList.contains('mc325-mobile-menu-open'))close();}).observe(document.body,{attributes:true,attributeFilter:['class']});
  if(document.activeElement===input&&input.value.trim())render();
}
export {rank};
