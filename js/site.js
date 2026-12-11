(function(){
  var $=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
  // Pages are cached at the edge. Hide a row only after its 7-day keep-until date (data-hide-after). Until then, mark ended rows as Past.
  (function(){var t=new Date(Date.now()+330*60000).toISOString().slice(0,10);
    $$('[data-end]').forEach(function(el){
      var end=el.getAttribute('data-end'), hide=el.getAttribute('data-hide-after')||end;
      if(hide<t)el.classList.add('past');
      else if(end<t){el.classList.add('ended');var pill=el.querySelector('.status.ok');if(pill){pill.className='status was';pill.textContent='Past';}}
    });
    $$('[data-pane="list"] section').forEach(function(s){if(s.querySelector('.evcard')&&!s.querySelector('.evcard:not(.past)'))s.classList.add('past');});
    $$('.months .card').forEach(function(c){if(c.querySelector('[data-end]')&&!c.querySelector('[data-end]:not(.past)'))c.classList.add('past');});})();
  // header dropdowns
  var navbtns=$$('.navbtn[aria-controls]');
  function closeDrops(except){navbtns.forEach(function(b){if(b!==except){b.setAttribute('aria-expanded','false');var d=document.getElementById(b.getAttribute('aria-controls'));if(d)d.hidden=true;}});}
  navbtns.forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();var d=document.getElementById(b.getAttribute('aria-controls'));var open=b.getAttribute('aria-expanded')==='true';closeDrops(b);b.setAttribute('aria-expanded',open?'false':'true');d.hidden=open;});});
  document.addEventListener('click',function(e){if(!e.target.closest('.navitem'))closeDrops();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=navbtns.filter(function(b){return b.getAttribute('aria-expanded')==='true';})[0];closeDrops();if(o)o.focus();}});
  // dialogs: phone menu and search
  function openDlg(d){if(!d||!d.showModal)return false;d.showModal();return true;}
  $$('dialog').forEach(function(d){d.addEventListener('click',function(e){if(e.target===d||e.target.closest('[data-close]'))d.close();});});
  var menu=$('#menu');$$('[data-open-menu]').forEach(function(a){a.addEventListener('click',function(e){if(openDlg(menu))e.preventDefault();});});
  var sd=$('#sdlg'),sq=$('#sq'),sres=$('#sres'),shint=$('#shint'),sstat=$('#sstat'),sel=-1,seq=0,SP=null,SM=null,loading=null,cur=null,logT=0;
  // Anonymous search log: query text, result count and clicked path only. No cookies, no ids. Skipped on admin and edit pages.
  var noLog=/^\/(admin|edit)(\/|$)/.test(location.pathname)||!/^(www\.)?wishiknewbgd\.com$/.test(location.hostname);
  function slog(o){if(noLog)return;try{var b=JSON.stringify(o);if(navigator.sendBeacon&&navigator.sendBeacon('/api/search-log',new Blob([b],{type:'application/json'})))return;fetch('/api/search-log',{method:'POST',headers:{'Content-Type':'application/json'},body:b,keepalive:true}).catch(function(){});}catch(e){}}
  function flush(){clearTimeout(logT);if(!cur||cur.sent||cur.q.length<2)return;cur.sent=true;slog({q:cur.q,n:cur.n,type:'',src:'dialog'});}
  function clicked(a){if(!a||!cur)return;flush();if(a.id==='sr-all')return;var u;try{u=new URL(a.href,location.href);}catch(e){return;}if(u.origin!==location.origin)return;slog({q:cur.q,n:cur.n,type:'',src:'dialog',click:(u.pathname+u.search+u.hash).slice(0,199)});}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  // Nav hint: Command K on a Mac, Ctrl K everywhere else.
  if(/Mac|iPhone|iPad|iPod/i.test((navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||''))$$('[data-kbd]').forEach(function(k){k.textContent='\u2318 K';});
  // The search code and the index load on the first open, not with the page.
  function load(){if(loading)return loading;var v=(sd&&sd.getAttribute('data-sv'))||'';
    loading=Promise.all([import('/js/search.js?v='+v),fetch('/search-index.json').then(function(r){if(!r.ok)throw new Error('index');return r.json();})]).then(function(a){SM=a[0];SP=SM.prepare(a[1]);return SP;}).catch(function(e){loading=null;throw e;});
    return loading;}
  function run(){var q=(sq.value||'').trim();sel=-1;sq.removeAttribute('aria-activedescendant');var my=++seq;
    if(!q){flush();cur=null;sres.innerHTML='';shint.hidden=false;sstat.textContent='';return;}
    load().then(function(P){if(my!==seq)return;var r=SM.search(P,q),top=r.hits.slice(0,10);shint.hidden=true;
      var html=top.map(function(h,i){return SM.rowHtml(SM.view(P,h,r),{id:'sr-'+i});}).join('');
      if(!top.length)html='<li class="soft" style="padding:8px">Nothing found. Try one word, a city, a tag or a topic.</li>';
      else if(r.typo.some(Boolean))html='<li class="soft sres-note">Showing close spellings</li>'+html;
      if(r.hits.length>top.length)html+='<li><a role="option" id="sr-all" aria-selected="false" href="/search?q='+encodeURIComponent(sq.value.trim())+'&amp;s=d"><span class="ico all"></span><span class="rt"><b>See all '+r.hits.length+' results</b><small>Full list, with filters by type</small></span></a></li>';
      sres.innerHTML=html;sres.scrollTop=0;sstat.textContent=r.hits.length+(r.hits.length===1?' result':' results');
      cur={q:q.toLowerCase(),n:r.hits.length,sent:false};clearTimeout(logT);logT=setTimeout(flush,1500);
    }).catch(function(){if(my!==seq)return;shint.hidden=true;sres.innerHTML='<li><a role="option" id="sr-all" aria-selected="false" href="/search?q='+encodeURIComponent(q)+'"><span class="rt"><b>Search for &ldquo;'+esc(q)+'&rdquo;</b><small>Open the full search page</small></span></a></li>';});}
  function openSearch(){if(openDlg(sd)){sq.value='';run();sq.focus();load().catch(function(){});return true;}return false;}
  $$('[data-open-search]').forEach(function(a){a.addEventListener('click',function(e){if(openSearch())e.preventDefault();});});
  if(sq){sq.addEventListener('input',run);sq.addEventListener('keydown',function(e){if(e.key==='Escape'&&sd.open){e.preventDefault();sd.close();return;}var opts=$$('a[role=option]',sres);if(!opts.length)return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=sel<0?(e.key==='ArrowDown'?0:opts.length-1):(sel+(e.key==='ArrowDown'?1:-1)+opts.length)%opts.length;opts.forEach(function(o,i){o.setAttribute('aria-selected',i===sel?'true':'false');});sq.setAttribute('aria-activedescendant',opts[sel].id);opts[sel].scrollIntoView({block:'nearest'});}
    else if(e.key==='Enter'&&sel>-1){e.preventDefault();clicked(opts[sel]);location.href=opts[sel].href;}});
    sres.addEventListener('click',function(e){clicked(e.target.closest('a[role=option]'));});
    sq.form.addEventListener('submit',function(){var q=(sq.value||'').trim().toLowerCase();flush();var f=sq.form.elements.s;if(f)f.disabled=!(cur&&cur.sent&&cur.q===q);});
    sd.addEventListener('close',flush);window.addEventListener('pagehide',flush);}
  document.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&(e.key==='k'||e.key==='K')){e.preventDefault();if(sd&&sd.open)sd.close();else openSearch();}});
  var hq=$('#hq');if(hq&&window.matchMedia('(max-width:640px)').matches&&hq.getAttribute('data-mph'))hq.placeholder=hq.getAttribute('data-mph');
  // share
  $$('[data-share]').forEach(function(b){b.addEventListener('click',function(){var d={title:b.getAttribute('data-title'),url:location.href};
    if(navigator.share){navigator.share(d).catch(function(){});}else if(navigator.clipboard){navigator.clipboard.writeText(location.href).then(function(){b.lastChild.textContent='Link copied';});}});});
  // list filters (all listing pages)
  var items=$('#items');
  if(items){var cards=$$('#items > article'),fs=$('#fs'),chips=$$('.results .chips .chip'),empty=$('.results .empty'),f='';
    var boxes=$$('.filters input[type=checkbox]'),pb=$('#pb'),so=$('#so'),more=$('#more'),gc=$('#gcount'),limit=more?9:1e9,yr=String(new Date().getFullYear());
    var pf=new URLSearchParams(location.search).get('f');
    function apply(){var q=(fs&&fs.value||'').toLowerCase().trim().split(/\s+/).filter(Boolean);var types=boxes.filter(function(b){return b.checked&&b.name==='type';}).map(function(b){return b.value;});var rels=boxes.filter(function(b){return b.checked&&b.name==='rel';}).map(function(b){return b.value;});
      var pub=pb?pb.value:'';var shown=0,match=0;
      cards.forEach(function(el){var tags=(el.getAttribute('data-tags')||'').split('|');var hay=el.getAttribute('data-search')||el.textContent.toLowerCase();
        var ok=q.every(function(w){return hay.indexOf(w)>-1;})&&(!f||(f==='new'?el.getAttribute('data-year')===yr:tags.indexOf(f)>-1))&&types.every(function(t){return tags.indexOf(t)>-1;})&&(!rels.length||rels.some(function(t){return tags.indexOf(t)>-1;}))&&(!pub||el.getAttribute('data-pub')===pub);
        if(ok)match++;var vis=ok&&match<=limit;el.hidden=!vis;if(vis)shown++;});
      if(empty)empty.hidden=match>0;if(more){more.hidden=match<=limit;more.textContent='Show '+(match-limit)+' more games';}
      if(gc)gc.textContent=match+' games shown';}
    function sort(){if(!so)return;var v=so.value;var arr=cards.slice().sort(function(a,b){
      if(v==='new')return (+b.getAttribute('data-year'))-(+a.getAttribute('data-year'))||(+a.getAttribute('data-i'))-(+b.getAttribute('data-i'));
      if(v==='az')return a.getAttribute('data-name').localeCompare(b.getAttribute('data-name'));
      if(v==='pub')return a.getAttribute('data-pub').localeCompare(b.getAttribute('data-pub'))||a.getAttribute('data-name').localeCompare(b.getAttribute('data-name'));
      return (+a.getAttribute('data-i'))-(+b.getAttribute('data-i'));});arr.forEach(function(el){items.appendChild(el);});cards=arr;apply();}
    chips.forEach(function(c){c.addEventListener('click',function(){f=c.getAttribute('data-f');chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false');});apply();});});
    if(pf){chips.forEach(function(c){if(c.getAttribute('data-f')===pf){f=pf;chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false');});}});}
    if(fs)fs.addEventListener('input',function(){limit=more?9:1e9;apply();});boxes.forEach(function(b){b.addEventListener('change',apply);});if(pb)pb.addEventListener('change',function(){syncPb();apply();});if(so)so.addEventListener('change',sort);
    if(more)more.addEventListener('click',function(){var first=cards.filter(function(c){return !c.hidden;}).length;limit=1e9;apply();var nxt=cards.filter(function(c){return !c.hidden;})[first];if(nxt){var a=nxt.querySelector('h3 a');if(a)a.focus();}});
    function typeLabel(v){var el=boxes.filter(function(b){return b.value===v;})[0];return el&&el.parentNode?el.parentNode.querySelector('span').textContent:v;}
    function active(){var a=[];boxes.forEach(function(b){if(b.checked)a.push({kind:b.name,value:b.value,label:typeLabel(b.value)});});if(pb&&pb.value)a.push({kind:'pub',value:pb.value,label:pb.value});return a;}
    var toggle=$('#filt-toggle'),panel=$('#filters'),back=$('#filt-backdrop'),act=$('#active-filters');
    function isPhone(){return window.matchMedia('(max-width:639px)').matches;}
    function closeFilt(){if(!panel||!panel.classList.contains('is-open'))return;panel.classList.remove('is-open');if(back)back.hidden=true;document.body.classList.remove('filt-open');if(toggle){toggle.setAttribute('aria-expanded','false');toggle.focus();}}
    function openFilt(){if(!panel)return;panel.classList.add('is-open');if(back)back.hidden=false;document.body.classList.add('filt-open');if(toggle)toggle.setAttribute('aria-expanded','true');var c=$('[data-close-filters]',panel);if(c)c.focus();}
    function syncPb(){$$('input[name=pb-opt]').forEach(function(r){r.checked=(r.value===(pb?pb.value:''));});}
    function paintFilt(){
      var a=active(),n=a.length;
      if(toggle){toggle.innerHTML=toggle.querySelector('svg')?toggle.querySelector('svg').outerHTML+'Filters'+(n?' ('+n+')':'') : 'Filters'+(n?' ('+n+')':'');}
      if(!act)return;
      if(!n||!isPhone()){act.hidden=true;act.innerHTML='';return;}
      act.hidden=false;
      act.innerHTML=a.map(function(x){return '<button type="button" class="chip" data-drop-filter="'+esc(x.kind)+'" data-drop-value="'+esc(x.value)+'" aria-label="Remove '+esc(x.label)+'">'+esc(x.label)+' ×</button>';}).join('')+'<button type="button" data-clear>Clear</button>';
    }
    var _apply=apply;apply=function(){_apply();syncPb();paintFilt();};
    if(toggle)toggle.addEventListener('click',function(){if(panel&&panel.classList.contains('is-open'))closeFilt();else openFilt();});
    if(back)back.addEventListener('click',closeFilt);
    var closeBtn=panel&&$('[data-close-filters]',panel);
    if(closeBtn)closeBtn.addEventListener('click',closeFilt);
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&panel&&panel.classList.contains('is-open')){e.preventDefault();e.stopImmediatePropagation();closeFilt();}},true);
    $$('input[name=pb-opt]').forEach(function(r){r.addEventListener('change',function(){if(pb)pb.value=r.value;apply();});});
    var pbMore=$('#pb-more');
    if(pbMore)pbMore.addEventListener('click',function(){$$('[data-pb-extra]').forEach(function(el){el.hidden=false;});pbMore.hidden=true;});
    if(act)act.addEventListener('click',function(e){var b=e.target.closest('[data-drop-filter]');if(!b)return;var kind=b.getAttribute('data-drop-filter'),val=b.getAttribute('data-drop-value');
      if(kind==='pub'){if(pb)pb.value='';}else{boxes.forEach(function(x){if(x.name===kind&&x.value===val)x.checked=false;});}apply();});
    function clearFilt(){boxes.forEach(function(b){b.checked=false;});if(pb)pb.value='';if(fs)fs.value='';syncPb();apply();}
    document.addEventListener('click',function(e){var b=e.target.closest('[data-clear]');if(!b)return;if(!(b.closest('.filters')||b.closest('#active-filters')))return;e.preventDefault();clearFilt();});
    apply();}
  // events page: views, region and kind filters, mini calendar
  var ef=$('#evfilter');
  if(ef){var region='',cats=[];var panes=$$('[data-pane]');
    $$('[data-view]',ef).forEach(function(b){b.addEventListener('click',function(){$$('[data-view]',ef).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});panes.forEach(function(p){p.hidden=p.getAttribute('data-pane')!==b.getAttribute('data-view');});});});
    function ok(el){var t=(el.getAttribute('data-tags')||'').split('|');return (!region||el.getAttribute('data-region')===region)&&(!cats.length||cats.some(function(c){return t.indexOf(c)>-1;}));}
    function evApply(){$$('[data-region][data-tags]').forEach(function(el){if(el.closest('#evfilter'))return;el.hidden=!ok(el)||el.hasAttribute('data-extra');});
      $$('[data-pane="list"] section').forEach(function(s){s.hidden=!$$('.evcard',s).some(function(a){return !a.hidden;});});
      $$('[data-pane="map"] .citygroup').forEach(function(s){s.hidden=!$$('article',s).some(function(a){return !a.hidden;});});
      var e=$('[data-pane="list"] .empty');if(e)e.hidden=$$('[data-pane="list"] .evcard').some(function(a){return !a.hidden;});}
    $$('[data-region]',ef).forEach(function(b){b.addEventListener('click',function(){region=b.getAttribute('data-region');$$('[data-region]',ef).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});evApply();});});
    $$('[data-cat]',ef).forEach(function(b){b.addEventListener('click',function(){var c=b.getAttribute('data-cat');var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on?'true':'false');cats=on?cats.concat([c]):cats.filter(function(x){return x!==c;});evApply();});});
    $$('[data-showmore]').forEach(function(b){var sec=b.closest('section');$$('[data-extra]',sec).forEach(function(a){a.hidden=true;});b.addEventListener('click',function(){$$('[data-extra]',sec).forEach(function(a){a.hidden=false;a.removeAttribute('data-extra');});b.remove();});});
    // the mini calendar pages through months without a reload
    var mc=$('#minical');if(mc){var ann=JSON.parse(mc.getAttribute('data-ann')||'[]'),today=mc.getAttribute('data-today'),st=mc.getAttribute('data-start')||today,y=+st.slice(0,4),m=+st.slice(5,7);
      var MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
      function pad(n){return (n<10?'0':'')+n;}
      function draw(){var first=(new Date(Date.UTC(y,m-1,1)).getUTCDay()+6)%7,days=new Date(Date.UTC(y,m,0)).getUTCDate(),h=['M','T','W','T','F','S','S'].map(function(x){return '<span class="h" aria-hidden="true">'+x+'</span>';}).join('');
        for(var i=0;i<first;i++)h+='<span></span>';
        for(var d=1;d<=days;d++){var s=y+'-'+pad(m)+'-'+pad(d);var on=ann.some(function(r){return s>=r[0]&&s<=r[1];});h+='<span class="c'+(on?' on':'')+(s===today?' td':'')+'"'+(on?' title="Event day"':'')+'>'+d+'</span>';}
        $('.calgrid',mc).innerHTML=h;$('h2',mc).textContent=MN[m-1]+' '+y;var ym=y+'-'+pad(m);$('.legend',mc).innerHTML=ann.filter(function(r){return r[0].slice(0,7)===ym;}).map(function(r){return '<li><span class="sw" aria-hidden="true"></span>'+esc(r[2])+'</li>';}).join('');}
      $$('[data-cal]',mc).forEach(function(b){b.addEventListener('click',function(){m+=+b.getAttribute('data-cal');if(m<1){m=12;y--;}if(m>12){m=1;y++;}draw();});});}}
  var t0=Date.now();
  function post(url,data){return fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
    .then(function(r){return r.json().catch(function(){return {};}).then(function(d){if(!r.ok)throw new Error(d.error||'Something went wrong. Please try again.');return d;});});}
  function wire(form,btn,err,label,build,done){
    form.addEventListener('submit',function(e){e.preventDefault();err.hidden=true;var data=build();if(!data)return;
      btn.disabled=true;btn.textContent='Sending...';data.elapsed=Date.now()-t0;
      post(form.getAttribute('data-url'),data).then(done).catch(function(x){err.textContent=x.message;err.hidden=false;btn.disabled=false;btn.textContent=label;});});}
  var sf=document.getElementById('suggest');
  if(sf){sf.setAttribute('data-url','/api/submit');var sel=document.getElementById('f-type');var sp=new URLSearchParams(location.search),p=sp.get('type'),pn=sp.get('name');if(p&&sel.querySelector('option[value="'+p+'"]'))sel.value=p;if(pn){document.getElementById('f-name').value=pn.slice(0,200);document.getElementById('f-notes').value='Correction: ';}
    var g=function(id){return document.getElementById(id).value.trim();};var err=document.getElementById('f-err');
    wire(sf,document.getElementById('f-send'),err,'Send suggestion',function(){
      if(!g('f-name')){err.textContent='Please add a name.';err.hidden=false;document.getElementById('f-name').focus();return null;}
      var iu=g('f-image'),icr=g('f-credit');
      if(iu&&!/^https:\/\//i.test(iu)&&!/^\/images\//.test(iu)){err.textContent='Image links must start with https://.';err.hidden=false;document.getElementById('f-image').focus();return null;}
      return {kind:'new',type:sel.value,name:g('f-name'),link:g('f-link'),city:g('f-city'),notes:g('f-notes'),image_url:iu,image_credit:icr,email:g('f-email'),website:g('f-website')};},
      function(){sf.hidden=true;document.getElementById('f-done').hidden=false;window.scrollTo(0,0);});}
  var ef=document.getElementById('edit');
  if(ef){ef.setAttribute('data-url','/api/submit');
    wire(ef,document.getElementById('e-send'),document.getElementById('e-err'),'Save',function(){
      var fields={};[].forEach.call(ef.elements,function(el){if(el.name&&el.name[0]!=='_'&&el.name!=='website')fields[el.name]=el.value;});
      return {kind:'edit',entry_id:Number(ef.getAttribute('data-id')),fields:fields,note:ef.elements._note.value,email:ef.elements._email.value.trim(),website:ef.elements.website.value};},
      function(){ef.hidden=true;document.getElementById('e-done').hidden=false;window.scrollTo(0,0);});}
  var nf=document.getElementById('subscribe');
  if(nf){nf.setAttribute('data-url','/api/subscribe');var ne=document.getElementById('em-err');
    wire(nf,document.getElementById('em-send'),ne,'Join',function(){var v=document.getElementById('em').value.trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){ne.textContent='Please enter a valid email address.';ne.hidden=false;return null;}
      return {email:v,website:document.getElementById('em-website').value,source:'home'};},
      function(){nf.hidden=true;document.getElementById('em-ok').hidden=false;});}
  // claim links prefill the note
})();
// Loading bar: instant feedback when a tap or click starts a page load.
(function(){
  var bar,timer;
  function clear(){[].forEach.call(document.querySelectorAll('.is-pressed'),function(el){el.classList.remove('is-pressed');});}
  function hide(){clearTimeout(timer);if(bar)bar.className='navload';clear();}
  function show(el){
    if(!bar){bar=document.createElement('div');bar.className='navload';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);}
    hide();void bar.offsetWidth;bar.className='navload on';if(el)el.classList.add('is-pressed');timer=setTimeout(hide,10000);
  }
  function isPage(u){return u.origin===location.origin&&!/^\/api\//.test(u.pathname)&&!/\.(?!html?$)[a-z0-9]+$/i.test(u.pathname);}
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a||(a.target&&a.target!=='_self')||a.hasAttribute('download'))return;
    var u;try{u=new URL(a.href,location.href);}catch(x){return;}
    if(!/^https?:$/.test(u.protocol)||!isPage(u))return;
    if(u.pathname===location.pathname&&u.search===location.search)return;
    show(a);
  });
  document.addEventListener('submit',function(e){
    var f=e.target;if(e.defaultPrevented||(f.target&&f.target!=='_self'))return;
    var u;try{u=new URL(f.getAttribute('action')||location.href,location.href);}catch(x){return;}
    if(isPage(u))show();
  });
  window.addEventListener('pageshow',hide);
})();
// Copy a guide prompt. Prefer the Clipboard API, with a fallback for older browsers.
(function(){
  function copied(btn){var prev=btn.getAttribute('data-label')||btn.textContent;btn.setAttribute('data-copied','1');btn.textContent='Copied';setTimeout(function(){btn.removeAttribute('data-copied');btn.textContent=prev;},1600);}
  function write(text){if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(text);return new Promise(function(res,rej){var ta=document.createElement('textarea');ta.value=text;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.left='-9999px';document.body.appendChild(ta);ta.select();try{document.execCommand('copy')?res():rej();}catch(e){rej(e);}finally{document.body.removeChild(ta);}});}
  document.addEventListener('click',function(e){
    var btn=e.target.closest&&e.target.closest('[data-guide-copy]');
    if(!btn)return;
    var code=btn.closest('.guide-code')&&btn.closest('.guide-code').querySelector('pre code');
    if(!code)return;
    write(code.textContent).then(function(){copied(btn);}).catch(function(){btn.textContent='Copy failed';});
  });
})();
