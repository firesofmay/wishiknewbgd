// /community/cafes: search, state, city and kind filters, plus a lazy-loaded Leaflet map (OpenStreetMap tiles).
// The map reads pins from the cards on the page, so there is no separate data file.
(function(){
  var $=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
  var root=$('#cafes');if(!root)return;
  var cards=$$('.ccard',root),groups=$$('.cgroup',root),fs=$('#cfs'),st=$('#cst'),ct=$('#cct'),chips=$$('.cchips [data-cat]',root),count=$('#ccount'),empty=$('.empty',root);
  var cat='',map=null,layer=null,L=null,loading=false,phone=window.matchMedia('(max-width:639px)');
  var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
  var qs=new URLSearchParams(location.search);
  if(qs.get('q'))fs.value=qs.get('q');
  function setSel(sel,v){if(!v)return;for(var i=0;i<sel.options.length;i++)if(sel.options[i].value.toLowerCase()===v.toLowerCase()){sel.value=sel.options[i].value;return;}}
  setSel(st,qs.get('state'));setSel(ct,qs.get('city'));
  if(qs.get('kind')){chips.forEach(function(c){if(c.getAttribute('data-cat')===qs.get('kind'))cat=c.getAttribute('data-cat');});}
  function paintChips(){chips.forEach(function(c){c.setAttribute('aria-pressed',c.getAttribute('data-cat')===cat?'true':'false');});}
  function cityOptions(){var s=st.value,ok={};cards.forEach(function(c){if(!s||c.getAttribute('data-state')===s)ok[c.getAttribute('data-city')]=1;});
    [].forEach.call(ct.options,function(o){o.hidden=!!o.value&&!ok[o.value];});if(ct.value&&!ok[ct.value])ct.value='';}
  function visible(){return cards.filter(function(c){return !c.hidden;});}
  function apply(push){
    cityOptions();
    var q=(fs.value||'').toLowerCase().trim().split(/\s+/).filter(Boolean),s=st.value,cy=ct.value,n=0;
    cards.forEach(function(c){var hay=c.getAttribute('data-search')||'';
      var ok=q.every(function(w){return hay.indexOf(w)>-1;})&&(!s||c.getAttribute('data-state')===s)&&(!cy||c.getAttribute('data-city')===cy)&&(!cat||c.getAttribute('data-kind')===cat);
      c.hidden=!ok;if(ok)n++;});
    groups.forEach(function(g){g.hidden=!$$('.ccard',g).some(function(c){return !c.hidden;});});
    count.textContent=n===cards.length?'Showing all '+n+' cafes':'Showing '+n+' of '+cards.length+' cafes';
    empty.hidden=n>0;paintChips();
    if(push){var u=new URLSearchParams();if(fs.value.trim())u.set('q',fs.value.trim());if(s)u.set('state',s);if(cy)u.set('city',cy);if(cat)u.set('kind',cat);
      var str=u.toString();history.replaceState(null,'',location.pathname+(str?'?'+str:''));}
    pins();
  }
  fs.addEventListener('input',function(){apply(true);});st.addEventListener('change',function(){apply(true);});ct.addEventListener('change',function(){apply(true);});
  chips.forEach(function(c){c.addEventListener('click',function(){cat=c.getAttribute('data-cat');apply(true);});});
  // ---- map ----
  var wrap=$('#cmap-wrap'),toggle=$('#cmap-toggle'),box=$('#cmap');
  function load(){if(L||loading)return;loading=true;
    var css=document.createElement('link');css.rel='stylesheet';css.href='/assets/vendor/leaflet/leaflet.css';document.head.appendChild(css);
    var sc=document.createElement('script');sc.src='/assets/vendor/leaflet/leaflet.js';sc.async=true;
    sc.onload=function(){L=window.L;init();};sc.onerror=function(){box.innerHTML='<p class="soft cmap-msg">The map could not load. Every cafe is listed below.</p>';};
    document.head.appendChild(sc);}
  function init(){box.innerHTML='';
    map=L.map(box,{scrollWheelZoom:false,zoomSnap:0.5,attributionControl:true}).setView([20.6,78.9],4.5);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
    map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');layer=L.layerGroup().addTo(map);pins(true);}
  var lastKey='';
  function pins(force){if(!map)return;var vis=visible().filter(function(c){return c.hasAttribute('data-lat');});
    var key=vis.map(function(c){return c.id;}).join(',');if(key===lastKey&&!force)return;lastKey=key;layer.clearLayers();var pts=[];
    vis.forEach(function(c){var ll=[+c.getAttribute('data-lat'),+c.getAttribute('data-lng')];pts.push(ll);
      L.circleMarker(ll,{radius:7,color:'#FBF9F4',weight:2,fillColor:'#22427A',fillOpacity:1}).bindPopup('<b><a href="'+esc(c.getAttribute('data-url'))+'">'+esc(c.getAttribute('data-name'))+'</a></b><br/>'+esc(c.getAttribute('data-city'))).addTo(layer);});
    if(pts.length===1)map.setView(pts[0],14);else if(pts.length)map.fitBounds(pts,{padding:[24,24],maxZoom:13});}
  function showMap(on){wrap.classList.toggle('open',on);toggle.setAttribute('aria-expanded',on?'true':'false');toggle.querySelector('span').textContent=on?'Hide map':'Show map';
    if(on){load();if(map)setTimeout(function(){map.invalidateSize();pins(true);},50);}}
  toggle.addEventListener('click',function(){showMap(!wrap.classList.contains('open'));});
  function desktopMap(){if(phone.matches)return;var go=function(){if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;})){io.disconnect();load();}});io.observe(box);}else load();};
    if(document.readyState==='complete')setTimeout(go,300);else window.addEventListener('load',function(){setTimeout(go,300);});}
  phone.addEventListener&&phone.addEventListener('change',function(){if(!phone.matches){load();if(map)setTimeout(function(){map.invalidateSize();},50);}});
  apply(false);desktopMap();
})();
