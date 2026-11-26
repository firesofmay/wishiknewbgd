(function(){
  var KEY='wik-admin';var token=sessionStorage.getItem(KEY)||'';
  var login=document.getElementById('login'),queue=document.getElementById('queue'),list=document.getElementById('a-list'),stats=document.getElementById('a-stats'),aerr=document.getElementById('a-err');
  var SECTIONS={events:'Events',communities:'Groups',games:'Indian games',designers:'Indian designers',artists:'Artists and illustrators',india_orgs:'Indian publishers',stores:'Where to buy',global_publishers:'World publishers',global_designers:'World designers',creators:'Creators and media',manufacturers:'Make your game'};
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#x27;'}[c];});}
  function show(v){return Array.isArray(v)?v.map(function(x){return Array.isArray(x)?x.join(' | '):x;}).join(', '):(v==null?'':String(v));}
  function imgPrev(url, credit){
    var u=String(url||'');
    if(!u||(!/^https:\/\//i.test(u)&&!/^\/images\//.test(u))) return '';
    return '<p class="imgprev"><img src="'+esc(u)+'" alt="Proposed image preview" width="160" height="160" loading="lazy"/>'+(credit?'<span class="credit">'+esc(credit)+'</span>':'')+'</p>';
  }
  function api(path,opt){opt=opt||{};opt.headers={'Authorization':'Bearer '+token,'Content-Type':'application/json'};
    return fetch(path,opt).then(function(r){return r.json().then(function(d){if(!r.ok)throw new Error(d.error||('Error '+r.status));return d;});});}
  function diff(a,b){var keys=Object.keys(Object.assign({},a,b));return '<table class="diff"><tr><th>Field</th><th>Now</th><th>Proposed</th></tr>'+keys.map(function(k){var x=show(a&&a[k]),y=show(b&&b[k]);
    return '<tr class="'+(x===y?'same':'changed')+'"><td>'+esc(k)+'</td><td>'+esc(x)+'</td><td>'+esc(y)+'</td></tr>';}).join('')+'</table>';}
  function renderTodos(t){var el=document.getElementById('a-todos');if(!el||!t)return;
    el.innerHTML='<h2 class="serif">Missing facts (only you see this)</h2><p class="muted">These are hidden on the site until filled. Press an entry to open it, then use Suggest an edit.</p>'+
      t.fields.map(function(g){return '<details><summary><b>'+esc(g.field)+'</b> &middot; '+g.items.length+' &middot; <span class="muted">'+esc(g.where)+'</span></summary><ul>'+g.items.map(function(i){return '<li>'+(i.url?'<a href="'+esc(i.url.replace(/^https?:\/\/[^/]+/,''))+'">'+esc(i.name)+'</a>':esc(i.name))+'</li>';}).join('')+'</ul></details>';}).join('')+
      '<h3>Using a fallback</h3><ul>'+t.fallbacks.map(function(x){return '<li><b>'+esc(x.field)+'</b> &middot; '+x.n+' &middot; <span class="muted">'+esc(x.why)+'</span></li>';}).join('')+'</ul>';}
  function render(d){var s=d.stats;renderTodos(d.todos);
    stats.innerHTML='<span><b>'+d.pending.length+'</b> waiting</span><span><b>'+s.submissions_24h+'</b> submissions in 24h</span><span><b>'+s.subscribers+'</b> newsletter sign-ups ('+s.subscribers_24h+' in 24h)</span><span><b>'+s.entries+'</b> live entries</span>';
    if(!d.pending.length){list.innerHTML='<p class="muted">Nothing waiting. All caught up.</p>';return;}
    list.innerHTML=d.pending.map(function(p){var when=new Date(p.created_at).toLocaleString();
      var who=p.email?' &middot; from '+esc(p.email):'';var note=p.note?'<p class="muted">Note: '+esc(p.note)+'</p>':'';
      if(p.kind==='edit')return '<article class="review" data-id="'+p.id+'"><p class="kicker">Edit &middot; '+esc(SECTIONS[p.section]||p.section)+' &middot; '+esc(when)+who+'</p><h3>'+esc((p.current||p.original||{}).name)+'</h3>'+note+imgPrev((p.proposed||{}).image_url||(p.current||{}).image_url,(p.proposed||{}).image_credit||(p.current||{}).image_credit)+diff(p.current||p.original,p.proposed)+'<div class="review-go"><button data-act="approve">Approve</button><button data-act="reject" class="ghost">Reject</button><span class="form-err" hidden></span></div></article>';
      var opts=Object.keys(SECTIONS).map(function(k){return '<option value="'+k+'"'+(k===p.guess.section?' selected':'')+'>'+SECTIONS[k]+'</option>';}).join('');
      return '<article class="review" data-id="'+p.id+'"><p class="kicker">New entry &middot; '+esc(p.proposed.type)+' &middot; '+esc(when)+who+'</p><h3>'+esc(p.proposed.name)+'</h3>'+note+imgPrev(p.proposed.image_url||(p.guess&&p.guess.fields&&p.guess.fields.image_url),p.proposed.image_credit||(p.guess&&p.guess.fields&&p.guess.fields.image_credit))+diff({},p.proposed)+
        '<label>Add to<select class="r-section">'+opts+'</select></label><label>Entry as it will appear (edit before approving)<textarea class="r-fields" rows="8">'+esc(JSON.stringify(p.guess.fields,null,1))+'</textarea></label>'+
        '<div class="review-go"><button data-act="approve">Approve</button><button data-act="reject" class="ghost">Reject</button><span class="form-err" hidden></span></div></article>';}).join('');}
  function load(){return api('/api/admin/pending').then(function(d){login.hidden=true;queue.hidden=false;render(d);});}
  list.addEventListener('click',function(e){var b=e.target.closest('button[data-act]');if(!b)return;var card=b.closest('.review');var er=card.querySelector('.form-err');er.hidden=true;
    var body={id:Number(card.getAttribute('data-id')),action:b.getAttribute('data-act')};
    var ta=card.querySelector('.r-fields');if(ta&&body.action==='approve'){try{body.fields=JSON.parse(ta.value);}catch(x){er.textContent='The entry is not valid JSON.';er.hidden=false;return;}body.section=card.querySelector('.r-section').value;}
    b.disabled=true;api('/api/admin/review',{method:'POST',body:JSON.stringify(body)}).then(load).catch(function(x){er.textContent=x.message;er.hidden=false;b.disabled=false;});});
  login.addEventListener('submit',function(e){e.preventDefault();token=document.getElementById('a-token').value.trim();aerr.hidden=true;
    load().then(function(){sessionStorage.setItem(KEY,token);}).catch(function(x){aerr.textContent=x.message==='Not authorised.'?'Wrong password.':x.message;aerr.hidden=false;});});
  if(token)load().catch(function(){sessionStorage.removeItem(KEY);});
})();
