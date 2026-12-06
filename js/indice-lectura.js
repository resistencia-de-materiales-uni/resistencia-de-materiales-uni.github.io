/* MC325 · Índice compartido de lectura. No depende del catálogo ni del formato Markdown. */
(function () {
  'use strict';
  class IndiceLectura {
    constructor({root, prefix, content, top, side, topLinks, sideLinks, back, emptyMessage=''}) {
      const byId = id => document.getElementById(id);
      this.root = byId(root);
      this.content = byId(content);
      this.layout = this.root.querySelector('.reading-layout');
      this.top = byId(top);
      this.side = byId(side);
      this.destinations = [byId(topLinks), byId(sideLinks)];
      this.zone = document.querySelector('.content-area');
      this.prefix = prefix;
      this.emptyMessage = emptyMessage;
      this.headings = [];
      this.links = new Map();
      this.active = null;
      this.frame = null;
      this.schedule = this.schedule.bind(this);
      this.zone.addEventListener('scroll', this.schedule, {passive:true});
      window.addEventListener('resize', this.schedule, {passive:true});
      byId(back).addEventListener('click', () => {
        this.top.scrollTop = 0;
        this.zone.scrollTo({top:0, behavior:this.motion()});
        this.schedule();
      });
      if (typeof ResizeObserver === 'function') {
        this.observer = new ResizeObserver(this.schedule);
        this.observer.observe(this.content);
        this.observer.observe(this.top);
      }
    }
    motion() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; }
    visible() { return !this.root.hidden && this.root.style.display !== 'none'; }
    reset(hide = false) {
      if (this.frame !== null) cancelAnimationFrame(this.frame);
      this.frame = null;
      this.headings = [];
      this.links.clear();
      this.active = null;
      this.destinations.forEach(d => d.replaceChildren());
      if (hide) this.top.hidden = this.side.hidden = true;
      this.top.scrollTop = this.side.scrollTop = 0;
      this.dock(true);
    }
    setHeadings(headings) {
      this.headings = Array.from(headings);
      this.headings.forEach((h,i) => {h.id = this.prefix + i;});
      this.active = null;
      return this.headings;
    }
    register(id, link) {
      if (!id) return;
      if (!this.links.has(id)) this.links.set(id, []);
      this.links.get(id).push(link);
    }
    expand(group, open) {
      group.classList.toggle('toc-expanded', open);
      group.querySelector(':scope > .toc-section-row > .toc-expand')?.setAttribute('aria-expanded', String(open));
    }
    activate(id) {
      const selected = this.links.get(id) || [];
      this.links.forEach((list,key) => list.forEach(a => {
        const active = key === id;
        a.classList.toggle('is-active', active);
        if (active) a.setAttribute('aria-current','location');
        else a.removeAttribute('aria-current');
      }));
      // Abrir el grupo que contiene la sección al cambiar de apartado.
      // No cerrar grupos que el usuario abrió manualmente (incluye otros capítulos).
      if (this.active !== id) {
        selected.forEach(a => {
          for (let group = a.closest('.toc-section'); group; group = group.parentElement.closest('.toc-section')) {
            this.expand(group,true);
          }
        });
        this.active = id;
      }
      if (this.layout.classList.contains('toc-docked')) {
        const a = selected.find(el => this.side.contains(el));
        if (a && a.getClientRects().length) {
          const cont = this.side.getBoundingClientRect(), item = a.getBoundingClientRect();
          if (item.top < cont.top + 48 || item.bottom > cont.bottom - 52) {
            this.side.scrollTop += item.top - cont.top - Math.round(cont.height * 0.35);
          }
        }
      }
    }
    dock(force = false) {
      if (force || !this.visible() || this.top.hidden || this.layout.classList.contains('sin-indice') || window.innerWidth <= 960) {
        this.layout.classList.remove('toc-docked');
        this.top.classList.remove('is-faded');
        return;
      }
      const was = this.layout.classList.contains('toc-docked');
      const top = this.zone.getBoundingClientRect().top;
      const bottom = this.top.getBoundingClientRect().bottom;
      const docked = was ? bottom < top + 32 : bottom <= top + 4;
      this.layout.classList.toggle('toc-docked', docked);
      this.top.classList.toggle('is-faded', docked);
    }
    update() {
      this.frame = null;
      if (!this.visible()) return;
      this.dock();
      if (!this.headings.length) return;
      const box = this.zone.getBoundingClientRect();
      let active = this.headings[0];
      for (const h of this.headings) {
        if (h.getBoundingClientRect().top <= box.top + 115) active = h;
        else break;
      }
      const last = this.headings.at(-1), range = this.zone.scrollHeight - this.zone.clientHeight;
      if (range > 2 && this.zone.scrollTop >= range - 2 && last.getBoundingClientRect().top < box.bottom) active = last;
      this.activate(active.id);
    }
    schedule() {
      if (this.frame === null && this.visible()) this.frame = requestAnimationFrame(() => this.update());
    }
    navigate(h) {
      if (!h) return;
      this.activate(h.id);
      h.scrollIntoView({behavior:this.motion(), block:'start'});
      this.schedule();
    }
    // Misma estructura para títulos de un documento y capítulos enlazados.
    render(groups) {
      this.destinations.forEach(dest => {
        dest.replaceChildren();
        const list = document.createElement('ul');
        list.className = 'toc-sections';
        const makeLink = item => {
          const a = item.createLink ? item.createLink() : document.createElement('a');
          a.classList.add('toc-link');
          if (!item.createLink) {
            a.href = '#' + item.id;
            a.textContent = item.text;
            a.addEventListener('click', e => {e.preventDefault(); this.navigate(item.heading);});
          }
          this.register(item.id, a);
          return a;
        };
        const appendGroup = (parent, group) => {
          const li = document.createElement('li'); li.className = 'toc-section';
          const row = document.createElement('div'); row.className = 'toc-section-row';
          row.append(makeLink(group)); li.append(row); parent.append(li);
          if (!group.children?.length) return;
          const sub = document.createElement('ul'); sub.className = 'toc-children';
          const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'toc-expand';
          btn.setAttribute('aria-label', 'Mostrar u ocultar subapartados');
          btn.innerHTML = '<i class="fa-solid fa-chevron-right" aria-hidden="true"></i>';
          row.append(btn); li.append(sub);
          this.expand(li, !!group.open);
          btn.addEventListener('click', () => this.expand(li, !li.classList.contains('toc-expanded')));
          group.children.forEach(item => {
            if (item.children?.length) { appendGroup(sub,item); return; }
            const child = document.createElement('li'), a = makeLink(item);
            a.classList.add('toc-sub-link');
            if (item.level4) a.classList.add('toc-sub-nivel4');
            child.append(a); sub.append(child);
          });
        };
        groups.forEach(group => appendGroup(list,group));
        if (groups.length) dest.append(list);
        else if (this.emptyMessage) {
          const notice = document.createElement('p');
          notice.className = 'toc-empty'; notice.textContent = this.emptyMessage; dest.append(notice);
        }
      });
      this.top.hidden = this.side.hidden = !groups.length && !this.emptyMessage;
      if (this.headings.length) this.activate(this.headings[0].id);
      this.schedule();
      return this.destinations;
    }
    build(content = this.content, {seccionAnidada} = {}) {
      this.reset();
      const headings = this.setHeadings(content.querySelectorAll('h2,h3,h4'));
      const hasH2 = headings.some(h => h.tagName === 'H2');
      const groups = [];
      headings.forEach(h => {
        const item = {id:h.id, text:h.textContent.trim(), heading:h, level4:h.tagName==='H4', children:[]};
        if (h.tagName === 'H2' || !groups.length || (!hasH2 && h.tagName === 'H3')) groups.push(item);
        else {
          const group = groups.at(-1);
          const parent = group.text === seccionAnidada && item.level4 ? group.children.at(-1) : null;
          (parent && !parent.level4 ? parent : group).children.push(item);
        }
      });
      return this.render(groups);
    }
  }
  window.MC325IndiceLectura = IndiceLectura;
})();
