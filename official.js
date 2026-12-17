(function(){
  var K='mm_official';
  function get(){try{return localStorage.getItem(K)==='1'}catch(e){return false}}
  function set(v){try{localStorage.setItem(K,v?'1':'0')}catch(e){}}
  function apply(v){document.documentElement.classList.toggle('official',v);
    var m=document.querySelector('meta[name=theme-color]');if(m)m.content=v?'#1f3c6e':'#0a1240';
    var b=document.getElementById('official-toggle');if(b)b.textContent=v?'Обычный вид':'Строгий вид';}
  if(location.search.indexOf('style=official')>-1)set(true);
  if(location.search.indexOf('style=normal')>-1)set(false);
  apply(get());
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.createElement('button');b.id='official-toggle';b.type='button';
    b.onclick=function(){var v=!get();set(v);apply(v)};
    document.body.appendChild(b);apply(get());
  });
})();
