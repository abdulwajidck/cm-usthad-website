// Hamburger toggle
(function(){
  var h=document.getElementById('hamburger');
  var n=document.getElementById('navInner');
  var l=document.getElementById('navLinks');
  if(h&&n&&l){
    h.addEventListener('click',function(e){
      e.stopPropagation();
      n.classList.toggle('open');
      l.classList.toggle('open');
    });
    document.querySelectorAll('.nav-links a').forEach(function(a){
      a.addEventListener('click',function(){n.classList.remove('open');l.classList.remove('open')});
    });
    // Close on outside click
    document.addEventListener('click',function(e){
      if(!n.contains(e.target)&&l.classList.contains('open')){
        n.classList.remove('open');l.classList.remove('open');
      }
    });
  }

  // Highlight current page in nav
  var page=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav-links a').forEach(function(a){
    var href=a.getAttribute('href');
    if(href===page||(page===''&&href==='index.html')){a.classList.add('active')}
  });

  // Highlight current page in chapter index
  document.querySelectorAll('.chapter-index a').forEach(function(a){
    var href=a.getAttribute('href');
    if(href===page||(page===''&&href==='index.html')){a.classList.add('active')}
  });
})();
