  // reading progress
  const prog=document.getElementById('progress');
  const onScroll=()=>{const h=document.documentElement;const sc=h.scrollTop||document.body.scrollTop;const max=h.scrollHeight-h.clientHeight;prog.style.width=(max>0?(sc/max*100):0)+'%';};
  document.addEventListener('scroll',onScroll,{passive:true});onScroll();

  // scrollspy
  const links=[...document.querySelectorAll('#nav a')];
  const map={};links.forEach(l=>map[l.getAttribute('href').slice(1)]=l);
  const ids=Object.keys(map);
  const spy=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ links.forEach(l=>l.classList.remove('active')); if(map[e.target.id]) map[e.target.id].classList.add('active'); }});
  },{rootMargin:'-15% 0px -75% 0px',threshold:0});
  ids.forEach(id=>{const el=document.getElementById(id); if(el) spy.observe(el);});

  // faq
  document.querySelectorAll('.q button').forEach(b=>b.addEventListener('click',()=>{
    const q=b.parentElement,ans=q.querySelector('.ans'),open=q.classList.contains('open');
    if(!open){q.classList.add('open');ans.style.maxHeight=ans.scrollHeight+'px';}else{q.classList.remove('open');ans.style.maxHeight=null;}
  }));

  // mobile drawer
  const side=document.getElementById('side'),scrim=document.getElementById('scrim'),burger=document.getElementById('burger');
  const toggle=(open)=>{side.classList.toggle('open',open);scrim.classList.toggle('show',open);};
  burger&&burger.addEventListener('click',()=>toggle(!side.classList.contains('open')));
  scrim&&scrim.addEventListener('click',()=>toggle(false));
  document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>toggle(false)));
