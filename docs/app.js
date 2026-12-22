(() => {
  const all = (el, s) => [...el.querySelectorAll(s)];
  const pages = all(document, '[data-page]');
  const byId = id => document.getElementById(id);
  const pause = el => all(el, 'video').forEach(v => v.pause());

  const viewer = all(document,'dialog')[0];
  viewer.querySelector('button').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('close',()=>{if(!viewer.open)viewer.querySelector('img').removeAttribute('src')});
  for(const button of all(document,'[data-zoom]')){
    button.addEventListener('click',()=>{
      const shot=button.querySelector('img');
      viewer.querySelector('img').src=button.dataset.src||shot.currentSrc||shot.src;
      viewer.querySelector('p').textContent=shot.alt;
      viewer.showModal();
    });
  }
  function selectClip(film, target) {
    for (const button of all(film, '[data-clip]')) {
      const selected = button === target;
      const video = byId(button.getAttribute('aria-controls'));
      button.setAttribute('aria-pressed', String(selected));
      if (!selected) video.pause();
      video.hidden = !selected;
    }
  }
  for (const film of all(document, '.film')) {
    const buttons = all(film, '[data-clip]');
    buttons.forEach(button => button.addEventListener('click', () => selectClip(film,button)));
    selectClip(film,buttons[0]);
    film.querySelector('.clips').hidden = buttons.length < 2;
  }
  function outcome(run, cleanup) {
    if (run && cleanup) return '전투 예외 전달 · 정리 예외는 필터에서 처리';
    if (run) return '전투 예외 전달 · 정리는 정상 완료';
    if (cleanup) return '정리 예외 전달 · 전투 결과 반환 중단';
    return '전투 결과 반환 · 정리까지 정상 완료';
  }
  for (const lab of all(document,'.lab')) {
    lab.hidden = false;
    const read = key => lab.querySelector('[data-fail="'+key+'"]').getAttribute('aria-pressed') === 'true';
    for (const button of all(lab,'[data-fail]')) {
      button.addEventListener('click', () => {
        button.setAttribute('aria-pressed',String(!read(button.dataset.fail)));
        lab.querySelector('output').textContent = outcome(read('run'),read('cleanup'));
      });
    }
  }
  for(const compare of all(document,'.compare')){
    const slider=compare.querySelector('input');
    const update=()=>compare.style.setProperty('--split',slider.value+'%');
    slider.addEventListener('input',update);
    update();
  }
  for (const item of all(document,'details')) {
    item.addEventListener('toggle',()=>{if (!item.open) pause(item)});
  }
  function focusClip(button) {
    const film=button.closest('.film');
    const control=film.querySelector('.clips').hidden ? byId(button.getAttribute('aria-controls')) : button;
    control.focus({preventScroll:true});
    film.scrollIntoView({block:'start'});
  }
  let pendingClip;
  const pairs=pages.map(page=>{
    const open = page.querySelector('[data-open]');
    if(!open)return {page};
    const article = byId(open.getAttribute('aria-controls'));
    const work = article.parentElement;
    const initial=open.firstChild.nodeValue;
    function toggle(isOpen) {
      article.hidden=!isOpen;
      open.setAttribute('aria-expanded',String(isOpen));
      open.href='#'+(isOpen?work.id:article.id);
      open.firstChild.nodeValue=isOpen?initial.replace(/보기$/,'접기'):initial;
    }
    toggle(false);
    for (const close of all(article,'[data-close]')) {
      close.hidden=false;
    }
    for (const jump of all(page,'[data-jump]')) {
      jump.hidden=false;
      jump.addEventListener('click',()=>{
        const film=(jump.closest('details')||work).querySelector('.film');
        const target=all(film,'[data-clip]').find(b=>b.dataset.clip===jump.dataset.jump);
        selectClip(film,target);
        if (!jump.closest('details')) {
          pendingClip=target;
          location.hash=work.id;
          return;
        }
        focusClip(target);
      });
    }
    return {page,open,work,article,toggle};
  });
  // The standalone review uses native document navigation.
  if(!pages.length)return;
  const review=byId('mine-review');
  let current;
  function route() {
    if(viewer.open) viewer.close();
    const id=location.hash.slice(1);
    const target=byId(id);
    if(review){
      const reading=target && review.contains(target);
      review.hidden=!reading;
      if(reading){
        for(const page of pages){
          pause(page);
          page.hidden=true;
        }
        current=null;
        document.title=review.dataset.title;
        target.focus({preventScroll:true});
        target.scrollIntoView({block:'start'});
        return;
      }
    }
    const pair=pairs.find(x=>target && x.page.contains(target)) || (id==='top'?current:null) || pairs[0];
    const switched=pair!==current;
    const changingPage=current && switched;
    for (const other of pairs) {
      other.page.hidden=other!==pair;
      if(other!==pair) pause(other.page);
    }
    current=pair;
    document.title=pair.page.dataset.title;
    if(pair.article && target===pair.article){
      pair.toggle(true);
      pair.article.focus({preventScroll:true});
      pair.article.scrollIntoView({block:'start'});
    } else {
      const returning = pair.article && !switched && !pair.article.hidden;
      pair.toggle?.(false);
      if (pendingClip && target===pair.work) {
        focusClip(pendingClip);
        pendingClip=null;
      } else if (returning && (!id || target===pair.work)) {
        pair.open.focus();
      }
      if (target?.tagName==='DETAILS') target.open=true;
      if ((switched || returning) && target && target!==pair.page) target.scrollIntoView({block:'start'});
      if (changingPage && (target===pair.page || !id)) {
        pair.page.querySelector('[aria-current]').focus({preventScroll:true});
      }
      if (target===pair.page) window.scrollTo(0,0);
    }
  }
  window.addEventListener('hashchange',route);
  route();
})();

// Shared by both portfolios and the standalone retrospective.
window.addEventListener('DOMContentLoaded',()=>{
  const outlines=[...document.querySelectorAll('.outline')];
  for(const box of outlines){
    const button=box.querySelector('button');
    const list=box.querySelector('.outline-list');
    const links=[...list.querySelectorAll('a')];
    const ticks=box.querySelectorAll('i');
    const targets=links.map(link=>document.getElementById(link.hash.slice(1)));
    let active=-1;
    function update(){
      if(!box.getClientRects().length)return;
      let index=0;
      targets.forEach((target,i)=>{
        if(target.getBoundingClientRect().top<=innerHeight*.23)index=i;
      });
      if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)index=links.length-1;
      if(index===active)return;
      if(active>=0){
        links[active].removeAttribute('aria-current');
        ticks[active].classList.remove('current');
      }
      active=index;
      links[index].setAttribute('aria-current','location');
      ticks[index].classList.add('current');
    }
    function show(open){
      button.setAttribute('aria-expanded',String(open));
      list.hidden=!open;
      if(open){
        update();
        const item=links[active];
        list.scrollTop=item.offsetTop-list.clientHeight/2;
      }
    }
    box.addEventListener('pointerenter',e=>{
      if(e.pointerType==='mouse')show(true);
    });
    box.addEventListener('pointerleave',e=>{
      if(e.pointerType==='mouse'&&!list.contains(document.activeElement))show(false);
    });
    button.addEventListener('click',e=>{
      if(e.pointerType==='mouse' && !list.hidden)return;
      show(list.hidden);
    });
    box.addEventListener('focusout',e=>{
      if(!box.contains(e.relatedTarget))show(false);
    });
    box.addEventListener('keydown',e=>{
      if(e.key==='Escape'){
        show(false);
        button.focus({preventScroll:true});
      }
    });
    list.addEventListener('click',e=>{
      const link=e.target.closest('a');
      if(!link||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      show(false);
      const target=document.getElementById(link.hash.slice(1));
      if(target.tagName==='DETAILS')target.open=true;
      if(!target.hasAttribute('tabindex')&&target.tagName!=='A')target.tabIndex=-1;
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    });
    document.addEventListener('pointerdown',e=>{
      if(!box.contains(e.target))show(false);
    });
    window.addEventListener('hashchange',()=>{show(false);update()});
    window.addEventListener('resize',update);
    window.addEventListener('scroll',update,{passive:true});
    new ResizeObserver(update).observe(box.closest('[data-page],.review'));
    update();
  }
});