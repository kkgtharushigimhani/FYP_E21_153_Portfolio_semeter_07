(() => {
  'use strict';
  document.documentElement.classList.add('js-enabled');
  const menu = document.getElementById('navMain');
  const toggle = document.querySelector('.portfolio-menu-toggle');
  const nav = document.querySelector('.main-nav');
  const back = document.querySelector('.portfolio-backtop');
  const tabs = [...document.querySelectorAll('.week-tab[href^="#week"]')];
  const navLinks = menu ? [...menu.querySelectorAll('a[href^="#week"]')] : [];
  const home = menu?.querySelector('a[href="index.html"]');
  const drive = menu?.querySelector('a[href="#evidence"]');
  const sections = [...document.querySelectorAll('section[id^="week"],section#evidence')];
  const offset = () => (nav?.getBoundingClientRect().height || 0)+12;
  function setOffset() { document.documentElement.style.setProperty('--nav-offset', offset()+'px'); }
  function menuState(open) {
    if (!menu || !toggle) return;
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    setOffset();
  }
  toggle?.addEventListener('click', () => menuState(!menu.classList.contains('is-open')));
  menu?.addEventListener('click', e => { if(e.target.closest('a')) menuState(false); });
  document.addEventListener('keydown', e => {
    if (e.key==='Escape' && menu?.classList.contains('is-open')) { menuState(false); toggle?.focus(); }
  });
  window.addEventListener('resize', () => { if(innerWidth>=992) menuState(false); setOffset(); });
  let scheduled = false;
  function update() {
    scheduled=false;
    if(back) back.hidden=window.scrollY<300;
    if(!sections.length) return;
    const threshold=offset()+35;
    const active=sections.find(s=>{ const r=s.getBoundingClientRect(); return r.top<=threshold && r.bottom>threshold; });
    for(const a of [...tabs,...navLinks]) {
      const selected=active && a.hash==='#'+active.id;
      a.classList.toggle('active',!!selected);
      if(selected) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
    }
    if(home) {
      home.classList.toggle('active',!active);
      if(!active)home.setAttribute('aria-current','page'); else home.removeAttribute('aria-current');
    }
    if(drive)drive.classList.toggle('active',active?.id==='evidence');
    const activeTab=tabs.find(t=>t.classList.contains('active'));
    if(activeTab) {
      const bar=activeTab.closest('.week-nav');
      if(bar && (activeTab.offsetLeft<bar.scrollLeft || activeTab.offsetLeft+activeTab.offsetWidth>bar.scrollLeft+bar.clientWidth))
        bar.scrollLeft=Math.max(0,activeTab.offsetLeft-(bar.clientWidth-activeTab.offsetWidth)/2);
    }
  }
  window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update);}}, {passive:true});
  setOffset(); update();
  window.addEventListener('load',()=>{setOffset();update();});
})();
