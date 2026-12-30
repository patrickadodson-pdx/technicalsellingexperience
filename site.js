(function(){
  var d=document,rail=d.querySelector('.rail'),menu=d.querySelector('.menu'),pages=[].slice.call(d.querySelectorAll('.page')),box=d.querySelector('dialog');
  d.documentElement.classList.add('js');
  function show(id){
    var el=d.getElementById(id)||pages[0],pg=el.closest('.page')||pages[0];
    pages.forEach(function(p){p.classList.toggle('on',p===pg)});
    d.querySelectorAll('.rail a').forEach(function(a){
      if(a.getAttribute('href')==='#'+pg.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    d.querySelectorAll('.rail li[data-s]').forEach(function(l){l.classList.toggle('open',l.dataset.s===pg.dataset.s)});
    rail.classList.remove('open');menu.setAttribute('aria-expanded','false');
    if(el.tagName==='DETAILS')el.open=true;
    if(el===pg)window.scrollTo({top:0,behavior:'instant'});else el.scrollIntoView({behavior:'instant'});
  }
  menu.onclick=function(){menu.setAttribute('aria-expanded',String(rail.classList.toggle('open')))};
  d.addEventListener('click',function(e){
    var a=e.target.closest('a[href^="#"]');
    if(a){e.preventDefault();var id=a.getAttribute('href').slice(1);
      try{history.pushState(null,'','#'+id)}catch(x){}
      show(id);return}
    var t=e.target.closest('.tile');
    if(t){d.querySelectorAll('button.tile').forEach(function(x){x.setAttribute('aria-expanded',String(x===t))});
      d.querySelectorAll('.tpanel').forEach(function(x){x.classList.toggle('on',x.id==='tp'+t.dataset.t)});
      d.getElementById('tp'+t.dataset.t).scrollIntoView({block:'nearest'});return}
    var b=e.target.closest('figure button');
    if(b){var i=box.querySelector('img'),s=b.querySelector('img');i.src=s.src;i.alt=s.alt;box.showModal();return}
    if(e.target===box||e.target.closest('dialog button'))box.close();
  });
  window.addEventListener('popstate',function(){show(location.hash.slice(1)||'home')});
  show(location.hash.slice(1)||'home');
})();
