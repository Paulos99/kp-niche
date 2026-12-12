(function(){
  var fl=document.querySelector('.float'),vis={};
  if(fl&&'IntersectionObserver' in window){var fo=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.id]=e.isIntersecting});fl.classList.toggle('hide',!!(vis.top||vis.contact))},{threshold:.2});
  ['top','contact'].forEach(function(id){var el=document.getElementById(id);if(el)fo.observe(el)});}
})();
(function(){
  if(!('IntersectionObserver' in window))return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var STEP=75,CAP=6,groups=[];
  document.querySelectorAll('[data-g]').forEach(function(g){
    var items=[];g.querySelectorAll('[data-i]').forEach(function(el){items.push(el)});
    if(!items.length)items=[g];
    groups.push({el:g,items:items,now:g.hasAttribute('data-now')});
  });
  groups.forEach(function(g){
    var base=Math.min.apply(null,g.items.map(function(el){return el.getBoundingClientRect().top}));
    g.items.forEach(function(el,i){el.classList.add('rv');
      if(el.matches('.browser,.phone,figure,.pair,.ashots,.cphoto,.scr')||el.querySelector(':scope > .browser, :scope > .phone'))el.classList.add('rv-img');
      var k=Math.round((el.getBoundingClientRect().top-base)/90);
      el.style.setProperty('--d',Math.min(Math.max(i,k),CAP)*STEP+'ms');});
  });
  document.documentElement.classList.add('anim');
  function show(g){g.done=true;g.items.forEach(function(el){el.classList.add('in')})}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target.__g);io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px',threshold:0.01});
  var tick=false;
  addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;groups.forEach(function(g){if(!g.done&&g.el.getBoundingClientRect().bottom<0){show(g);io.unobserve(g.el)}})})},{passive:true});
  groups.forEach(function(g){if(g.now){requestAnimationFrame(function(){requestAnimationFrame(function(){show(g)})});return}g.el.__g=g;io.observe(g.el)});
})();
