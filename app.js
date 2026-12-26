'use strict';
const $=(q,root=document)=>root.querySelector(q),$$=(q,root=document)=>Array.from(root.querySelectorAll(q));
const icons={
 qr:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h3v3h-3zm7 0v4h-1m-6 3h3m4 0h-1"/><path d="M6 6.5h1m10 0h1m-12 11h1"/>',
 home:'<path d="M3 10.8 12 3l9 7.8M5 9.8V21h5v-7h4v7h5V9.8"/>',
 cafe:'<path d="M3 8h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Zm14 1h2a3.5 3.5 0 0 1 0 7h-2.5M2 21h17M6 3v2m4-3v3m4-2v2"/>',
 food:'<path d="M2 11h20a10 9 0 0 1-20 0Zm6 9-1 2h10l-1-2M7 11l1-5 12-4M11 11l1-4 10-2M5 10V9c0-2 3-2 3 0v1m4 0V9a1.7 1.7 0 0 1 3 0v1"/>',
 market:'<path d="M5 4h14l3 7a3.3 3.3 0 0 1-5 2 3.7 3.7 0 0 1-5 0 3.7 3.7 0 0 1-5 0 3.3 3.3 0 0 1-5-2ZM4 14v7h16v-7m-11 7v-4h6v4M9 4 7 11m8-7 2 7"/>',
 map:'<path d="M3 6 9 3l6 3 6-3v15l-6 3-6-3-6 3Zm6-3v15m6-12v15"/>',
 places:'<circle cx="4.5" cy="5" r="1.1"/><circle cx="4.5" cy="12" r="1.1"/><circle cx="4.5" cy="19" r="1.1"/><path d="M9 5h12M9 12h12M9 19h12"/>',
 tips:'<path d="M3 5.5c3-2 6.5-2 9 0 2.5-2 6-2 9 0v14c-3-2-6.5-2-9 0-2.5-2-6-2-9 0Zm9 0v14M6 9h3m-3 3h3"/>',
 book:'<path d="M20 3H7a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h13V3M4 18a3 3 0 0 1 3-3h13M9 3v8l2.5-2 2.5 2V3"/>',
 videos:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z" fill="currentColor" stroke-width="1"/>',
 saved:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z"/>',
 search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
 arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',arrowUp:'<path d="M6 18 18 6M7 6h11v11"/>',
 back:'<path d="M20 12H4m7-7-7 7 7 7"/>',pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
 sort:'<path d="M7 4v16m-4-4 4 4 4-4m6 4V4m-4 4 4-4 4 4"/>',
 voice:'<circle cx="9" cy="7" r="3.5"/><path d="M2 21v-2a7 6 0 0 1 14 0v2M17 4c2 2 2 5 0 7m3-9c3 4 3 8 0 12"/>',
 frame:'<path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5"/><circle cx="12" cy="12" r="3"/>',
 locate:'<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.3" fill="currentColor"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',check:'<path d="m4 12 5 5L20 6"/>',
 download:'<path d="M4 15v5h16v-5m-8 0V3m-5 7 5 5 5-5"/>',
 expand:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
 play:'<path d="M6 4v16l13-8Z" fill="currentColor" stroke-width="1.2"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10h2"/>',
 share:'<path d="M6 9H4v12h16V9h-2m-6 6V3m-4 4 4-4 4 4"/>',
 up:'<path d="m5 15 7-7 7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',
 route:'<path d="m12 2 10 10-10 10L2 12Z"/><path d="M9 15v-4h7m-2-2 2 2-2 2"/>',
 refresh:'<path d="M3 11a9 9 0 1 1 2 7M3 5v6h6"/>',
 next:'<path d="m9 5 7 7-7 7"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 chat:'<path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-9l-6 4v-4H3Z"/><path d="M8 8h8m-8 5h6"/>'
};
function iconSVG(k,n=20){return '<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[k]||'')+'</svg>'}
const I=iconSVG,esc=s=>String(s).replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a])),idURL='https://mementoaicompany-lab.github.io/danang-table-map/';
const {places:P,videos:V,guides:G,photos:PH}=window.GUIDE, byId=Object.fromEntries(P.map(p=>[p.id,p])),gt=id=>G.find(g=>g.id===id),HOME=P[0],by=$('#by'),srt=$('#order'),Q=$('#q'),panel=$('#panel'),viewer=$('#viewer');
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[đĐ]/g,'d').replace(/[^ᄀ-ᇿa-z0-9]+/gi,'');
const time=s=>s.split(':').reduce((t,v)=>t*60+Number(v),0);
const watch=(n,ts)=>'https://www.youtube.com/watch?v='+V[n].id+'&t='+time(ts)+'s';
const thumb=n=>'https://i.ytimg.com/vi/'+V[n].id+'/hqdefault.jpg';
const ext=(url,inner,cls='',attr='')=>'<a class="'+cls+'" href="'+esc(url)+'" target="_blank" rel="noopener" '+attr+'>'+inner+'</a>';
const btn=(what,html,cls='',attr='')=>'<button type="button" class="'+cls+'" data-action="'+what+'" '+attr+'>'+html+'</button>';
const got=(view,txt,cls='')=>'<button class="'+cls+'" data-view="'+view+'">'+txt+'</button>';
const imageUrl=k=>window.PACKED?.[k]||'image-'+k+'.jpg';
const catNames={all:'전체',cafe:'카페',food:'맛집',market:'시장'},navs={places:'장소',map:'지도',tips:'현지 팁',videos:'영상',saved:'저장'};
const lang={ko:'한국어',vi:'베트남어',en:'영어'},street=['하얏트','박미안','미케비치','한시장','쩌꼰','호이안','그 외'];
const kv='danang-table-saved-v1';
let saved=[];
try{saved=JSON.parse(localStorage.getItem(kv)||'[]').filter(id=>Object.hasOwn(byId,id));}catch{}
const areas=['전 지역',...street],matchRegion=p=>S.area===0||S.area===7&&!street.includes(p.area)||areas[S.area]===p.area;
const S={view:'places',cat:'all',area:0,by:'all',order:'home',search:'',videoFilter:'other',videoText:'',topicFilter:'all',route:[],round:false,long:false};
const nameOf=n=>V[n].who;
const matches=(n,b)=>b==='all'||(b==='other'&&nameOf(n)!=='뷰모리')||(b==='viet'&&V[n].lang==='vi')||(b==='multi'&&V[n].views>=100000)||(b==='main'&&nameOf(n)==='뷰모리')||b==='ch-'+nameOf(n);
const channels=p=>[...new Set(p.tips.map(t=>nameOf(t[0])))],linksOf=p=>[...new Set(p.tips.map(t=>t[0]))];
const selectedTips=p=>p.tips.filter(t=>matches(t[0],S.by));
const counts=p=>new Set(selectedTips(p).map(t=>nameOf(t[0]))).size;
const scenesOf=n=>P.concat(G.filter(x=>x.tips)).flatMap(p=>p.tips.filter(t=>String(t[0])===String(n)).map(t=>({p,t}))).sort((a,b)=>time(a.t[1])-time(b.t[1]));
const km=p=>p.meters? (p.meters/1000).toFixed(1)+' km':'리조트 안';
const isBase=p=>!p.meters;
const asYT=(t,nm=true)=>btn('watch',I('play',13)+(nm?esc(nameOf(t[0]))+' ':'')+'<time>'+t[1]+'</time>','vidtime','data-n="'+t[0]+'" data-ts="'+t[1]+'" aria-label="'+esc(nameOf(t[0])+' '+t[1]+' 영상 보기')+'"');

function destination(p){return p.lat+','+p.lng}
const tripURL=(route,mode='driving',origin=HOME,round=false)=>{
 let stops=route.slice();if(round)stops.push(HOME);const dest=stops.pop();
 let args={api:1,destination:destination(dest),travelmode:mode};
 if(origin)args.origin=destination(origin);
 if(stops.length)args.waypoints=stops.map(destination).join('|');
 return 'https://www.google.com/maps/dir/?'+new URLSearchParams(args)
};
const GMark='<span class="gMark" aria-hidden="true">G</span>';
const saveBtn=(p,title=false)=>btn('save',I('saved',21)+(title?(saved.includes(p.id)?'저장됨':'저장'):''),'save'+(saved.includes(p.id)?' on':''),'data-id="'+p.id+'" aria-label="'+esc(p.name)+' 저장" aria-pressed="'+saved.includes(p.id)+'"');
const fmt=n=>Number(n).toLocaleString('ko-KR');
let geo,showing=[],modalPath=[],refreshFrame,toastTimer;
function tell(message){
 const t=$('#toast');clearTimeout(toastTimer);t.hidden=false;t.textContent=message;
 if(viewer.open)viewer.appendChild(t);else if(panel.open)panel.appendChild(t);else document.body.appendChild(t);
 toastTimer=setTimeout(()=>{t.hidden=true;document.body.appendChild(t)},2600)
}
async function copy(s,what){
 try{await navigator.clipboard.writeText(s);tell(what+' 복사했어요.')}
 catch{
  let field=document.createElement('textarea');field.style='position:fixed;left:-9999px;top:0';field.value=s;(viewer.open?viewer:panel.open?panel:document.body).append(field);field.select();
  let yes=false;try{yes=document.execCommand('copy')}catch{}field.remove();
  if(yes)tell(what+' 복사했어요.');else prompt('길게 눌러 복사하세요.',s);
 }
}
function setNav(){
 $('#nav').innerHTML=Object.entries(navs).map(([v,name])=>'<a href="#'+v+'" data-view="'+v+'" class="navLink" '+(v===S.view?'aria-current="page"':'')+'>'+I(v,20)+'<span>'+name+'</span>'+(v==='saved'&&saved.length?'<span class="saveN">'+saved.length+'</span>':'')+'</a>').join('');
}
function init(){
 getRoute();
 $$('[data-icon]').forEach(sp=>sp.innerHTML=I(sp.dataset.icon));
 const groups=[...new Set(Object.values(V).map(x=>x.who).filter(x=>x!=='뷰모리'))].sort((a,b)=>a.localeCompare(b,'ko'));
 by.innerHTML='<option value="all">모든 채널</option><option value="other">뷰모리 외</option><option value="main">뷰모리만</option><option value="viet">베트남어 채널</option><option value="multi">조회 10만 이상</option><optgroup label="채널 선택">'+groups.map(c=>'<option value="ch-'+esc(c)+'">'+esc(c)+'</option>').join('')+'</optgroup>';
 by.onchange=()=>{S.by=by.value;update(true)};
 srt.onchange=()=>{S.order=srt.value;update(false)};
 Q.oninput=()=>{S.search=Q.value;update(true)};Q.onkeydown=e=>{if(e.key==='Enter'){Q.blur();if(showing.length===1)openDetail('p',showing[0].id)}};
 $('#finder').addEventListener('submit',e=>e.preventDefault());
 for(let p of P){
   p.tokens=norm([p.name,p.vn,p.dish,p.extra,p.lead,p.addr,p.area,p.note,catNames[p.cat],p.tips.map(t=>[V[t[0]].ch,nameOf(t[0]),t[2],t[3]].join(' ')).join(' ')].join(' '));
 }
 window.addEventListener('hashchange',onHash);
 matchMedia('(max-width: 850px)').addEventListener('change',()=>{if(geo)requestAnimationFrame(()=>update(true))});
 window.addEventListener('storage',e=>{if(e.key===kv||e.key===routeKey){try{saved=JSON.parse(localStorage.getItem(kv)||'[]').filter(k=>inBook(k));getRoute();setNav();if(S.view==='saved'||S.view==='places'||S.view==='map')update(false)}catch{}}});
 onHash()
}
function filtered(){
 let terms=S.search.trim().split(/\s+/).map(norm).filter(Boolean);
 let res=P.filter(p=>(S.view!=='saved'||saved.includes(p.id))&&matchRegion(p)&&p.tips.some(t=>matches(t[0],S.by))&&terms.every(w=>p.tokens.includes(w)));
 const key=norm(S.search);
 if(key){
  const exact=res.filter(p=>[p.name,p.vn].some(a=>norm(a)===key));
  const byName=res.filter(p=>[p.name,p.vn].some(a=>norm(a).includes(key)));
  if(exact.length)res=exact;
  else if(byName.length)res=byName;
 }
 const nums={all:0,cafe:0,food:0,market:0};res.forEach(p=>{nums.all++;nums[p.cat]++});
 if(S.cat!=='all')res=res.filter(p=>p.cat===S.cat);
 const recent=p=>selectedTips(p).map(t=>V[t[0]].date).sort().pop();
 if(S.order==='top')res.sort((a,b)=>counts(b)-counts(a)||a.meters-b.meters);
 if(S.order==='date')res.sort((a,b)=>recent(b).localeCompare(recent(a)));
 if(S.order==='alpha')res.sort((a,b)=>a.name.localeCompare(b.name,'ko'));
 return [res,nums]
}
function placeRow(p){
 const tips=selectedTips(p),who=[...new Set(tips.map(t=>nameOf(t[0])))];
 const spot=tips.includes(p.tips[p.featured])?p.tips[p.featured]:tips[0];
 const tag=who.length>1?' <span class="muted">외 '+(who.length-1)+'팀</span>':'';
 return '<article class="placeRow" data-place="'+p.id+'">'+
 '<button class="rowMain" data-action="place" data-id="'+p.id+'"><span class="shape '+p.cat+'">'+I(p.cat,22)+'</span><span class="rowText"><span class="rowMeta"><span>'+p.area+'</span><i></i>'+p.dish+'</span><b>'+p.name+'</b><span class="lead">'+(S.by==='all'?p.lead:spot[2])+'</span>'+(S.long?'<span class="snip">'+esc(spot[3])+'</span>':'')+'</span></button>'+
 '<div class="rSave">'+saveBtn(p)+'<span class="dist">'+km(p)+'</span></div>'+
 '<div class="rowBase"><span class="timeGroup">'+asYT(spot)+tag+'</span><span class="rowActions">'+btn('pin',I('pin',15)+'지도','low','data-id="'+p.id+'" aria-label="'+p.name+' 지도에서 보기"')+ext(isBase(p)?p.map:tripURL([p]),I('route',15)+(isBase(p)?'위치':'길찾기'),'low','aria-label="'+p.name+' Google 지도 '+(isBase(p)?'위치':'길찾기')+'"')+'</span></div></article>'
}
function update(fit=true){
 if(!['places','map','saved'].includes(S.view))return;
 const [res,num]=filtered();showing=res;
 const savedView=S.view==='saved',big=S.view==='map';
 $('#cats').innerHTML=Object.entries(catNames).map(([key,title])=>btn('cat',(key!=='all'?I(key,18):'')+title+'<em>'+num[key]+'</em>','catBtn','data-cat="'+key+'" aria-pressed="'+(S.cat===key)+'"')).join('');
 const rail=$('#areas');const left=rail.scrollLeft;
 rail.innerHTML=areas.map((reg,i)=>btn('area',reg,'areaBtn','data-area="'+i+'" aria-pressed="'+(i===S.area)+'"')).join('');rail.scrollLeft=left;
 Q.value=S.search;by.value=S.by;srt.value=S.order;
 const active=S.by!=='all'||S.cat!=='all'||S.area!==0||S.search;
 const title=big?'지도에 표시한 곳':savedView?'내가 저장한 곳':S.area?areas[S.area]+'에서 고르기':S.search?'검색 결과':S.cat==='cafe'?'카페와 디저트':S.cat==='food'?'한 끼 먹을 곳':S.cat==='market'?'시장에서 찾은 맛':'장소 둘러보기';
 $('#listTitle').innerHTML='<div><h2>'+esc(title)+' <span>'+res.length+'</span></h2>'+'<span class="listActs">'+(active?btn('clear',I('refresh',15)+'초기화','low'):'')+(res.length?btn('showmore',I('book',15)+(S.long?'요약만':'팁 펼치기'),'toggleLong','aria-pressed="'+S.long+'"'):'')+'</span></div><p>'+(savedView?'이 브라우저에만 저장돼요.':'하얏트 리젠시 다낭 기준 · 예상 차량 거리')+'</p>';
 $('#routeBox').innerHTML=savedView?routeBuilder():'';
 $('#entries').innerHTML=res.map(placeRow).join('')||'<div class="noMatch">'+I(savedView?'saved':'search',35)+'<h3>'+(savedView&&!saved.length?'가고 싶은 곳을 저장해 보세요.':'조건에 맞는 장소가 없어요.')+'</h3><p>'+(savedView&&!saved.length?'가게 이름 옆의 책갈피를 누르면 여기에 모여요.':'지역이나 채널을 바꾸거나 검색어를 줄여 보세요.')+'</p>'+(savedView&&!saved.length?got('places','장소 둘러보기','primary'):btn('clear','전체 다시 보기','primary'))+'</div>';
 $('#catEnd').innerHTML=!big&&!savedView&&res.length?'<p>어떤 맛인지 감이 안 온다면</p>'+got('tips','현지 팁 '+G.length+'편 읽기 '+I('arrow',17),'quietLink'):'';
 const opts='<button data-action="resetmap" class="compactGuide" aria-label="현재 검색 결과 보기">전체 보기</button>';
 $('#maphead').innerHTML=(!S.area&&res.some(p=>p.area==='호이안')&&res.some(p=>p.area!=='호이안')?btn('regionMap','다낭','quickRegion','data-region="city"')+btn('regionMap','호이안','quickRegion','data-region="hoi"'):'')+opts;
 if(!savedView)$('#mapShell').classList.remove('expanded');
 $('#mapMode').innerHTML=I(big?'places':'expand',16)+(big?'목록 보기':'큰 지도');$('#mapMode').dataset.view=big?'places':'map';
 if(savedView&&$('#mapShell').classList.contains('expanded'))$('#mapMode').innerHTML=I('minus',16)+'작게 보기';
 if(!$('.mapIntro'))$('#mapShell').insertAdjacentHTML('beforeend','<div class="mapIntro">'+btn('baseMap',GMark+'숙소 주변 Google 지도 '+I('arrowUp',14),'baseGoogle')+'<span>숫자를 누르면 가게가 나뉘어요.</span></div>');
 const shell=$('#mapShell');
 shell.hidden=savedView&&!saved.length;
 $('#mapExport').disabled=!res.length;
 $$('.placeRow').forEach(row=>{
   row.onmouseenter=()=>{if(matchMedia('(hover:hover)').matches&&geo)geo.mark(row.dataset.place)};
   row.onmouseleave=()=>{if(geo)geo.mark('')};
 });
 if(!shell.hidden){
  if(!geo)geo=makeMap($('#mapCanvas'),peek,(units,width,visible)=>{$('#kmGuide').innerHTML='<span style="width:'+Math.max(18,width)+'px"></span>'+(units>=1000?(units/1000)+' km':units+' m')+'<i></i><b>'+visible+'개 표시</b>'});
  if(fit)geo.close();
  const mode=fit?((!S.area&&res.some(p=>p.area==='호이안')&&res.length>12&&!savedView&&!S.search)?'city':'all'):null;
  geo.setView(res,mode);
  if(refreshFrame)cancelAnimationFrame(refreshFrame);
  refreshFrame=requestAnimationFrame(()=>{geo.resize()});
 }
}
function peek(rows){
 const box=$('#mapPeek');box.hidden=!rows.length;
 box.innerHTML=!rows.length?'':btn('unpin',I('close',17),'peekClose','aria-label="지도 안내 닫기"')+
 rows.map(p=>'<div class="peekLine"><button data-action="place" data-id="'+p.id+'"><span class="rowMeta">'+p.area+' · '+km(p)+'</span><b>'+p.name+' '+I('next',16)+'</b><small>'+p.dish+'</small></button>'+saveBtn(p)+'</div>').join('')+
 (rows.length===1?'<div class="peekLinks">'+btn('place','영상과 팁 '+I('arrow',16),'secondary','data-id="'+rows[0].id+'"')+ext(isBase(rows[0])?rows[0].map:tripURL(rows),'Google 지도 '+I('arrowUp',16),'primary')+'</div>':'');
}
function toPin(p){
 dismissDetail(true);
 if(!(S.view==='saved'&&saved.includes(p.id))&&(!['places','map'].includes(S.view)||matchMedia('(max-width: 850px)').matches)){navigate('map',true)}
 if(!showing.some(x=>x.id===p.id)){reset();update(true)}
 if(!geo)return;
 $('#mapShell').scrollIntoView({behavior:'instant',block:'nearest'});geo.resize();geo.focus(p);
}
function reset(){S.area=0;S.by='all';S.cat='all';S.search='';S.order='home';$('#areas').scrollLeft=0}
function toggleSave(id){
 let has=saved.includes(id);saved=has?saved.filter(k=>k!==id):[...saved,id];
 S.route=S.route.filter(k=>saved.includes(k));keepRoute();
 let persisted=true;
 try{localStorage.setItem(kv,JSON.stringify(saved))}catch{persisted=false}
 $$('button.save[data-id="'+id+'"]').forEach(b=>{b.outerHTML=saveBtn(byId[id],b.textContent.trim().length>0)});
 setNav();
 if(S.view==='saved'){update(true);if(!saved.length)peek([])}
 tell(persisted?(byId[id].name+(has?' · 저장 해제':' · 저장했어요')):'이 창에서만 기억할 수 있어요.')
}
// Permanent indices for shared links. Add new IDs only at the end.
const shareIndex='hotelcafe hotelfood utvan nu dogs roost forest bac ladies umm cay congan viet dung chao ken donald an casa lang cua trinhfood phudat mua do nhang long blue ge bone cau com bep house tk bhen reply bun phoco nia anthoi lu ut cong hue langio han boulevard mlem trinh thai kaldi akopi green banh xine cotien pi baduong cho xoi hon milk huan xiu sum bale mot faifo morning'.split(' ');
const inBook=id=>Object.hasOwn(byId,id);
const routeKey='danang-table-route-v1';
function getRoute(){
 try{
  const [ids,round]=JSON.parse(localStorage.getItem(routeKey)||'[[],false]');
  S.route=Array.from(new Set(ids.filter(id=>saved.includes(id)&&inBook(id)&&!isBase(byId[id])))).slice(0,3);
  S.round=!!round&&S.route.length>0;
 }catch{S.route=[];S.round=false}
}
function keepRoute(){try{localStorage.setItem(routeKey,JSON.stringify([S.route,S.round]))}catch{}}
function makeLink(ids,stops=[],round=false){
 const enc=list=>list.map(id=>String(shareIndex.indexOf(id)).padStart(2,'0')).join('');
 if(!ids.length)return idURL;
 return idURL+'#pick/'+enc(ids)+(stops.length?'.'+enc(stops)+(round?'r':''):'')
}
function decodeLink(code){
 const m=/^((?:[0-9]{2}){1,70})(?:\.((?:[0-9]{2}){1,3})(r)?)?$/.exec(code||'');
 if(!m)return;
 const dec=s=>Array.from(new Set((s?.match(/../g)||[]).map(k=>shareIndex[Number(k)])));
 const ids=dec(m[1]),route=dec(m[2]);
 if(!ids.every(inBook)||!route.every(k=>ids.includes(k)&&!isBase(byId[k])))return;
 return {ids,route,round:!!m[3]}
}
function takeLinks(){
 if(!saved.length)return '';
 return '<div class="travelLink">'+btn('carry',I('qr',18)+'저장한 '+saved.length+'곳 옮기기','low')+'<span>QR · 링크</span></div>'
}
function routeNote(group){
 if(!group?.route.length)return '';
 return '<div class="routeNote"><b>함께 담은 경로</b><p>'+['하얏트',...group.route.map(k=>esc(byId[k].name)),...(group.round?['하얏트']:[])].join(' → ')+'</p></div>';
}
function carryPage(whole=false){
 const group=whole?{ids:[],route:[],round:false}:{ids:saved,route:S.route,round:S.round},num=group.ids.length;
 const link=makeLink(group.ids,group.route,group.round),qr=qrcode(0,'M');qr.addData(link);qr.make();
 const title=num?'저장한 '+num+'곳 옮기기':'휴대폰에서 열기';
 const sub=num?'휴대폰 카메라로 QR을 찍거나 링크를 보내세요. 받은 분은 장소를 살펴본 뒤 저장할 수 있어요.':'휴대폰 카메라로 QR을 찍으면 다낭식탁이 열려요. 첫 화면을 다 불러온 뒤 브라우저에 북마크해 두세요.';
 const display=qr.createSvgTag({cellSize:5,scalable:true,title:'다낭식탁 '+title+' QR 코드'});
 pane(title,closeBar('다낭식탁',false)+'<div class="inset article sending"><p class="eyebrow">ĐÀ NẴNG &nbsp; / &nbsp; MOBILE</p><h2 id="detailTitle">'+title+'</h2><p class="summary">'+sub+'</p><div class="qrBox">'+display+'</div>'+routeNote(group)+btn('copyLink',I('copy',17)+(num?'장소 목록 링크 복사':'여행서 링크 복사'),'primary wide','data-copy="'+esc(link)+'"')+
 '<p class="hint">'+(num?'링크를 가진 사람은 지금 고른 장소와 경로를 볼 수 있어요. 나중에 바꾼 내용은 새 링크로 보내주세요.':'장소를 골랐다면 저장 메뉴에서 목록을 한 번에 옮길 수 있어요.')+'</p></div>','mobilePaper')
}
function receivePage(code){
 const group=decodeLink(code);if(!group)return false;
 const {ids,route}=group,missing=ids.filter(k=>!saved.includes(k));
 const action=missing.length?(route.length?'장소 추가하고 경로 가져오기':'내 저장에 '+missing.length+'곳 추가'):(route.length?'이 경로 가져오기':'저장한 곳 보기');
 pane('함께 고른 장소',closeBar('다낭식탁')+'<div class="inset article receiving"><p class="eyebrow">ĐÀ NẴNG &nbsp; / &nbsp; PICKS</p><h2 id="detailTitle">함께 고른 '+ids.length+'곳</h2><p class="summary">'+(missing.length?'기존 목록은 그대로 두고 새 장소만 추가해요.':'이미 내 목록에 모두 저장한 곳이에요.')+(route.length?' 가져오면 현재 길찾기가 아래 경로로 바뀌어요.':'')+'</p>'+routeNote(group)+btn('take',action+' '+I('arrow',17),'primary wide','data-code="'+esc(code)+'"')+
 '<section class="sentSpots">'+ids.map(id=>{let p=byId[id];return '<div class="nearRow">'+btn('place',I(p.cat,18)+'<span>'+esc(p.name)+'<small>'+esc(p.area)+' · '+esc(p.dish)+'</small></span>','nearPlace','data-id="'+id+'"')+'<span>'+km(p)+'</span></div>'}).join('')+'</section></div>');
 return true;
}
function importList(code){
 const group=decodeLink(code);if(!group)return;
 saved=Array.from(new Set([...saved,...group.ids]));
 if(group.route.length){S.route=group.route;S.round=group.round;keepRoute()}
 let done=true;try{localStorage.setItem(kv,JSON.stringify(saved))}catch{done=false}
 history.replaceState({base:'saved'},'','#saved');reset();navigate('saved');
 tell(done?'저장한 목록을 열었어요.':'이 창에서만 기억할 수 있어요.')
}
function orderLine(p){
 const [ko,vi]=p.request;
 return '<details class="askHere"><summary>'+I('chat',18)+'베트남어 주문·요청 예문 '+I('next',16)+'</summary><div>'+btn('copy','<span><b lang="vi">'+esc(vi)+'</b><small>'+esc(ko)+'</small></span>'+I('copy',18),'phrase','data-copy="'+esc(vi)+'" aria-label="'+esc(ko)+' 베트남어 복사"')+'<div class="askFoot"><small>누르면 베트남어가 복사돼요.</small>'+btn('phrases','다른 표현 '+I('next',14),'low')+'</div></div></details>';
}


function routeBuilder(){
 let ids=saved.filter(k=>byId[k].meters>0);
 if(!ids.length)return takeLinks();
 let marks=S.route,available=ids.filter(id=>!marks.includes(id));
 let add=marks.length<3&&available.length?'<label class="addStop">'+I('plus',16)+'<select id="newstop" aria-label="경유지 추가"><option value="">저장한 장소 추가</option>'+available.map(id=>'<option value="'+id+'">'+byId[id].name+'</option>').join('')+'</select></label>':'';
 return takeLinks()+'<div class="routing"><div class="rhead"><h3>'+I('route',17)+' 내 길찾기</h3><span>'+marks.length+' / 3</span></div><p>숙소를 출발해 들를 곳을 차례로 골라보세요.</p><div class="rstop"><i>'+I('home',14)+'</i>하얏트 리젠시 다낭</div>'+marks.map((id,j)=>'<div class="rstop"><i>'+(j+1)+'</i><span>'+byId[id].name+'</span>'+[['up','위로',!j],['down','아래로',j===marks.length-1],['del','빼기',false]].map(([k,n,off])=>btn('step',I(k==='del'?'close':k,16),'step','data-step="'+k+'" data-idx="'+j+'" aria-label="'+byId[id].name+' '+n+'" '+(off?'disabled':''))).join('')+'</div>').join('')+add+
 (marks.length?'<label class="return"><input type="checkbox" id="round" '+(S.round?'checked':'')+'> 마지막에 하얏트로 돌아오기</label>'+ext(tripURL(marks.map(k=>byId[k]),'driving',HOME,S.round),'Google 지도에서 경로 열기 '+I('arrowUp',16),'primary wide')+'<small>앱에서 경유지와 순서가 맞는지 확인하세요.</small>':'')+'</div>'
}


const toastEl=$('#toast'),mainTitle=document.title;
const unique=a=>[...new Set(a)];
const vs=Object.keys(V);
const videoStats=n=>lang[V[n].lang]+' · '+V[n].date+' · 조회 '+fmt(V[n].views)+'회';
const sceneRows=g=>g.parts?g.parts.map(q=>({p:byId[q.id],t:byId[q.id].tips[q.idx],intro:q.intro})):g.tips.map(t=>({t}));
function baseImg(k,cls=''){return '<img src="'+imageUrl(k)+'" alt="'+esc(PH[k].caption)+'" class="'+cls+'" loading="lazy">'}
const ytPic=n=>'<img class="film" src="'+thumb(n)+'" loading="lazy" referrerpolicy="no-referrer" alt="">';
const extraIcon=(k,act,lab)=>btn(act,I(k,20),'square','aria-label="'+lab+'" title="'+lab+'"');
const mkfilter=(what,k,t,now)=>btn(what,esc(t),'chip','data-value="'+esc(k)+'" aria-pressed="'+(k===now)+'"');
const playSlot=(n,ts,caption='')=>btn('watch',ytPic(n)+'<span class="visPlay">'+I('play',23)+'</span><span class="tcode">'+esc(ts)+'</span>'+(caption?'<span class="filmText">'+esc(caption)+'</span>':''),'preview','data-n="'+n+'" data-ts="'+ts+'" aria-label="'+esc(V[n].who+' '+ts+'부터 보기')+'"');
const creator=(n,extra='')=>btn('source',I('videos',17)+esc(V[n].who)+extra+I('next',14),'creator','data-n="'+n+'" aria-label="'+esc(V[n].who)+' 영상과 장면 목록"');
function openVideo(n,ts){
 const v=V[n];if(!v||!/^\d+:\d\d$/.test(ts))return;
 if(!v.embed||location.protocol==='file:'){
  window.open(watch(n,ts),'_blank','noopener');return
 }
 document.body.append(toastEl);
 const src='https://www.youtube-nocookie.com/embed/'+v.id+'?start='+time(ts)+'&playsinline=1&rel=0&autoplay=1&hl=ko&cc_lang_pref=ko';
 viewer.innerHTML='<div class="toolbar"><b id="viewTitle">'+I('videos',20)+esc(v.who)+' · '+esc(ts)+'부터</b>'+extraIcon('close','vclose','영상 닫기')+'</div><div class="frame"><iframe title="'+esc(v.title)+'" src="'+src+'" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><div class="playerText"><div><b>'+esc(v.title)+'</b><p>'+esc(videoStats(n))+'</p></div>'+ext(watch(n,ts),'YouTube에서 보기 '+I('arrowUp',16),'primary')+'</div><p class="hint">재생이 제한되거나 광고 뒤에 처음부터 시작하면 위 링크로 같은 장면을 여세요.</p>';
 if(!viewer.open)viewer.showModal();
}
function stop(){if(viewer.open)viewer.close();document.body.append(toastEl);viewer.replaceChildren()}
function crow(t,p=null,intro='',type='place'){
 const [n,ts,heading,body]=t,v=V[n];
 let link='';
 if(p)link=btn(p.cat?'place':'guide',p.cat?I(p.cat,16)+esc(p.name):I('book',16)+esc(p.title),'toSpot','data-id="'+p.id+'"');
 return '<article class="cTip" data-channel="'+esc(v.who)+'">'+
 (intro?'<div class="sectionCue">'+esc(intro)+'</div>':'')+
 '<div class="cHead">'+(type==='video'?link:creator(n))+'<span class="thin"></span>'+asYT(t,false)+'</div>'+
 '<h4>'+esc(heading)+'</h4><p>'+esc(body)+'</p>'+
 '<div class="cMeta">'+(type==='guide'&&link?link:'<span>'+(type==='video'?'':esc(lang[v.lang]+' · '+v.date))+'</span>')+
 ext(watch(n,ts),'원본 '+ts+' '+I('arrowUp',13),'direct')+'</div></article>'
}
function closeBar(name,share=true){
 return '<div class="toolbar"><span>'+(modalPath.length>1?btn('prev',I('back',18)+' 이전','previous'):I('book',18)+esc(name))+'</span><div>'+(share?extraIcon('share','share','현재 페이지 링크 복사'):'')+extraIcon('close','close','닫기')+'</div></div>'
}
function pane(title,body,kind='solo'){
 document.body.append(toastEl);panel.className=kind;panel.innerHTML=body;
 if(!panel.open)panel.showModal();
 panel.scrollTop=0;
 const head=$('#detailTitle');if(head){head.tabIndex=-1;head.focus({preventScroll:true})}
 document.title=title+' · 다낭식탁';
}
function hav(a,b){
 let d=Math.PI/180;
 return Math.asin(Math.sqrt(Math.sin((a.lat-b.lat)*d/2)**2+Math.cos(a.lat*d)*Math.cos(b.lat*d)*Math.sin((a.lng-b.lng)*d/2)**2))*12742000
}
function near(p){
 const list=P.filter(x=>x.id!==p.id&&x.meters!==0).sort((a,b)=>hav(p,a)-hav(p,b));
 const opposite=list.filter(x=>x.cat!==p.cat),pick=unique([list[0],opposite[0],list[1],opposite[1]]).slice(0,3);
 return '<section class="near"><h3>가까운 다른 곳</h3><p class="hint">이곳에서 직선거리예요. 강이나 큰길을 건너는지 지도를 확인하세요.</p>'+pick.map(x=>{
  const d=hav(p,x),dist=d<30?'약 30 m 이내':d>=1000?(d/1000).toFixed(1)+' km':Math.round(d/10)*10+' m';
  return '<div class="nearRow">'+btn('place',I(x.cat,18)+'<span>'+esc(x.name)+'<small>'+esc(x.dish)+'</small></span>','nearPlace','data-id="'+x.id+'"')+ext(tripURL([x],'walking',p),dist+' '+I('arrowUp',14),'walk','aria-label="'+x.name+' 도보 길찾기"')+'</div>'
 }).join('')+'</section>'
}
function placeDetail(p){
 let shown=selectedTips(p);if(!shown.length)shown=p.tips;
 const t=shown.includes(p.tips[p.featured])?p.tips[p.featured]:shown[0];
 const people=channels(p),active=unique(shown.map(t=>nameOf(t[0])));
 const choices=people.length===1?'':'<div class="rail cList" aria-label="후기 작성자">'+mkfilter('person','all','전체 '+p.tips.length,active.length===people.length?'all':'')+people.map(c=>mkfilter('person',c,c,active.length===1?active[0]:'')).join('')+'</div>';
 const [label,...more]=(p.note||'').split(' | ');
 const compare=(p.also||[]).map(id=>btn('place',esc(byId[id].name)+' '+I('next',14),'low','data-id="'+id+'"')).join('')+(isBase(p)?btn('guide','리조트 이용 팁 '+I('next',14),'low','data-id="resort"'):'');
 const note=p.note?'<aside class="insight"><strong>'+esc(more.length?label:'여행 메모')+'</strong><p>'+esc(more.length?more.join(' '):label)+'</p>'+(p.reference?ext(p.reference[1],esc(p.reference[0])+' '+I('arrowUp',14),'reference'):'')+(compare?'<div class="seeAlso">'+compare+'</div>':'')+'</aside>':'';
 let side='<section class="dSide"><div class="dLabel">'+I(p.cat,17)+' '+catNames[p.cat]+' · '+esc(p.area)+'<i></i>'+esc(km(p))+'</div><div class="titleLine"><h2 id="detailTitle">'+esc(p.name)+'</h2>'+saveBtn(p,true)+'</div><p class="dvn" lang="vi">'+esc(p.vn)+'</p><p class="dLead">'+esc(p.lead)+'</p>'+
 '<div class="address">'+I('pin',17)+'<span lang="vi">'+esc(p.addr)+'</span>'+btn('copy',I('copy',16),'copy','data-copy="'+esc(p.vn+', '+p.addr+(p.area==='호이안'?', Hội An':', Đà Nẵng'))+'" aria-label="상호와 주소 복사"')+'</div>'+
 '<div class="links">'+ext(p.map,GMark+'Google 지도 '+I('arrowUp',15),'primary')+btn('pin',I('map',17)+'지도 핀','secondary','data-id="'+p.id+'"')+'</div>'+
 (!isBase(p)?'<div class="routes">'+ext(tripURL([p]),I('route',16)+'하얏트에서 출발 '+I('arrowUp',13),'low')+ext(tripURL([p],'driving',null),I('locate',15)+'현재 위치에서 '+I('arrowUp',13),'low')+'</div>':btn('baseMap',I('pin',16)+'숙소 주변 Google 지도 열기','low baseLink'))+
 orderLine(p)+'<div class="featureVideo">'+playSlot(t[0],t[1],nameOf(t[0]))+'<div><small>썸네일은 영상 전체 기준이에요.</small>'+ext(watch(t[0],t[1]),'원본 '+I('arrowUp',13),'direct')+'</div></div>'+note+'</section>';
 let article='<section class="dBody"><div class="storyHead"><p>FIELD NOTES</p><h3>영상 속 팁 <em id="tipN">'+shown.length+'</em></h3><p class="hint">시간을 누르면 해당 장면이 열려요. 가격과 운영은 방문 당시 기준이에요.</p>'+choices+'</div><div id="tipsOf" data-id="'+p.id+'">'+shown.map(t=>crow(t)).join('')+'</div>'+near(p)+'</section>';
 pane(p.name,closeBar('장소 이야기')+'<div class="twoPane">'+side+article+'</div>','widePanel')
}
function photoCredit(k){
 let v=PH[k];return '<p class="credit">'+ext(v.url,esc(v.caption)+' · '+esc(v.author))+' &nbsp;'+ext(v.link,esc(v.license))+'</p>'
}
function inlinePicture(id,i){
 const k=({coffee:{2:'egg4'},boat:{1:'boats'},hoian:{1:'lamp'},views:{2:'old4'}})[id]?.[i];
 return k?'<figure class="breakPic">'+baseImg(k)+photoCredit(k)+'</figure>':'';
}
function guideDetail(g){
 const rows=sceneRows(g);
 let links=g.links?'<div class="guideLinks">'+g.links.map(([n,u])=>ext(u,esc(n)+' '+I('arrowUp',15),'secondary')).join('')+'</div>':'';
 let spots=g.ids?'<div class="guideLinks">'+g.ids.map(id=>btn('place',I(byId[id].cat,16)+esc(byId[id].name),'secondary','data-id="'+id+'"')).join('')+'</div>':'';
 let next=G[(G.indexOf(g)+1)%G.length];
 pane(g.title,closeBar('현지 팁')+'<div class="inset article"><p class="eyebrow">'+esc(g.label)+'</p><h2 id="detailTitle">'+esc(g.title)+'</h2><p class="summary">'+esc(g.desc)+'</p><figure>'+baseImg(g.photo)+photoCredit(g.photo)+'</figure>'+(g.aside?'<aside class="insight"><strong>'+esc(g.asideTitle||'그랩 공식 안내')+'</strong><p>'+esc(g.aside)+'</p></aside>':'')+links+(g.request?orderLine(g):'')+
 rows.map(({p,t,intro},i)=>crow(t,p,intro,'guide')+inlinePicture(g.id,i)).join('')+spots+
 (['ride','habits','shopping','hoian'].includes(g.id)?btn('phrases',I('chat',17)+'베트남어 주문장','phraseBtn'):'')+
 '<div class="readNext"><span>다음 이야기</span>'+btn('guide',esc(next.title)+' '+I('arrow',19),'quietLink','data-id="'+next.id+'"')+'</div></div>');
}
function videoDetail(n){
 const v=V[n],ss=scenesOf(n);
 pane(v.title,closeBar('영상 목차')+'<div class="inset article"><p class="eyebrow">'+esc(v.ch)+'</p><h2 id="detailTitle">'+esc(v.title)+'</h2><p class="summary">'+videoStats(n)+'</p>'+playSlot(n,ss.length?ss[0].t[1]:'00:00')+'<p class="original">'+ext(watch(n,'00:00'),esc(v.orig)+' '+I('arrowUp',14))+'</p><p class="hint">'+(v.auto?'자동 생성 자막 참고 · ':'')+(v.embed?'':'사이트 내 재생 제한 · YouTube에서 열려요. ')+'아래 장소 이름을 누르면 지도와 다른 후기를 볼 수 있어요.</p><h3 class="topics">담아 둔 장면 '+ss.length+'</h3>'+ss.map(({p,t})=>crow(t,p,'','video')).join('')+'</div>');
}


const vf=[['other','뷰모리 외'],['viet','베트남어'],['multi','조회 10만 이상'],['main','뷰모리'],['all','전체']];
function videoPage(){
 const root=$('#reader');
 root.innerHTML='<div class="sectionHeader"><p class="eyebrow">VIDEO INDEX &nbsp; / &nbsp; 40</p><h1>영상으로 찾기<span class="period">.</span></h1><p>32개 채널의 영상 40편에서 주문법과 자리, 아쉬웠던 점까지 골랐어요.<br> 제목을 누르면 장소별 장면이 시간순으로 펼쳐져요.</p></div>'+
 '<div class="videoControls"><div id="vf" class="rail"></div><label class="find">'+I('search',19)+'<input id="vq" type="search" aria-label="영상 검색" placeholder="채널, 장소, 메뉴 검색" value="'+esc(S.videoText)+'" autocomplete="off"></label></div><p class="hint" id="vcount"></p><div class="clips" id="clips"></div>';
 $('#vq').oninput=e=>{S.videoText=e.target.value;filterClips()};filterClips()
}
function filterClips(){
 let tab=$('#vf'),x=tab.scrollLeft;
 tab.innerHTML=vf.map(([k,n])=>mkfilter('vfilter',k,n+' '+vs.filter(v=>matches(v,k)).length,S.videoFilter)).join('');tab.scrollLeft=x;
 let words=S.videoText.split(/\s+/).map(norm).filter(Boolean);
 const list=vs.filter(n=>matches(n,S.videoFilter)&&(!words.length||words.every(w=>norm([V[n].who,V[n].ch,V[n].title,V[n].orig,scenesOf(n).map(q=>[q.p.name,q.p.vn,q.p.title,q.t[2],q.t[3]].join(' ')).join(' ')].join(' ')).includes(w)))).sort((a,b)=>V[b].views-V[a].views);
 $('#vcount').textContent=list.length+'편 · 조회수 높은 순 · 2026.12.26 조사 기준';
 $('#clips').innerHTML=list.map(n=>{
  const v=V[n],ss=scenesOf(n),places=unique(ss.map(q=>q.p.name||q.p.title));
  return '<article class="clip">'+playSlot(n,ss.length?ss[0].t[1]:'00:00')+'<button class="clipDesc" data-action="source" data-n="'+n+'"><span class="clipName">'+esc(v.who)+' <i></i> '+lang[v.lang]+'</span><b>'+esc(v.title)+'</b><small>'+esc(v.date)+' · 조회 '+fmt(v.views)+'회</small><span class="clipMeta">'+esc(places.slice(0,3).join(' · '))+(places.length>3?' 외 '+(places.length-3)+'곳':'')+'</span><span class="goStory">장면 '+ss.length+'개 보기 '+I('arrow',16)+'</span></button></article>'
 }).join('')||'<div class="noMatch"><h3>검색 결과가 없어요.</h3>'+btn('vclear','영상 전체 보기','primary')+'</div>'
}
function tipsPage(){
 $('#reader').innerHTML='<div class="sectionHeader"><p class="eyebrow">TABLE TALK &nbsp; / &nbsp; '+G.length+'</p><h1>동네에서 배운 한 수<span class="period">.</span></h1><p>골목에서 메뉴를 고르고, 시장에서 자리를 잡고, 첫 입을 먹기까지.<br> 장소를 옮겨 가며 같은 주제로 여러 사람의 팁을 읽어보세요.</p></div>'+
 '<div class="tipNav"><div class="rail" id="tf"></div>'+btn('phrases',I('chat',18)+'베트남어 주문장 '+I('arrowUp',15),'phraseBtn')+'</div><div id="gCards" class="stories"></div>';filterStories();
}
function filterStories(){
 const opts=[['all','전체'],['other','뷰모리 외 포함'],['viet','베트남어 영상 포함'],['main','뷰모리 포함']];
 let tab=$('#tf'),x=tab.scrollLeft;
 tab.innerHTML=opts.map(([key,n])=>mkfilter('gfilter',key,n,S.topicFilter)).join('');tab.scrollLeft=x;
 $('#gCards').innerHTML=G.map((g,i)=>{
  const entries=sceneRows(g),names=unique(entries.map(e=>nameOf(e.t[0])));
  if(!entries.some(row=>matches(row.t[0],S.topicFilter)))return '';
  return '<article class="story"><button data-action="guide" data-id="'+g.id+'"><span class="storyPhoto">'+baseImg(g.photo)+'<span>'+String(i+1).padStart(2,'0')+'</span></span><span class="storyInfo"><span class="eyebrow">'+esc(g.label)+'</span><b>'+esc(g.title)+'</b><span class="gDesc">'+esc(g.desc)+'</span><span class="storyBy">'+I('videos',17)+esc(names.slice(0,2).join(' · '))+(names.length>2?' 외 '+(names.length-2)+'팀':'')+I('arrow',16)+'</span></span></button></article>'
 }).join('')
}
const phrases=[
 ['자리 잡기',[['두 명이에요. 창가 자리가 있나요?','Bọn mình có hai người. Có bàn gần cửa sổ không ạ?'],['위층에 앉아도 될까요?','Mình ngồi trên lầu được không ạ?'],['얼마나 기다려야 해요?','Mình phải đợi khoảng bao lâu ạ?']]],
 ['커피와 과일',[['연유를 조금만 넣어 주세요.','Cho mình ít sữa đặc thôi ạ.'],['시럽은 따로 주실래요?','Cho mình xin si rô để riêng được không ạ?'],['얼음을 적게 넣어 주세요.','Cho mình ít đá thôi ạ.'],['커피가 들어가나요?','Món này có cà phê không ạ?']]],
 ['식당에서',[['사진 속 음식 하나 부탁해요.','Cho mình một phần món trong hình này ạ.'],['맵지 않게 해 주세요. 고추는 따로 주세요.','Làm không cay giúp mình nhé. Cho mình xin ớt để riêng ạ.'],['고수는 빼 주세요.','Không cho rau mùi giúp mình nhé.'],['이 음식에 새우나 건새우, 새우젓이 들어가나요?','Món này có tôm, tôm khô hoặc mắm tôm không ạ?'],['국물과 소스에는 어떤 재료를 쓰나요?','Nước dùng và nước chấm có những nguyên liệu gì ạ?']]],
 ['시장과 계산',[['이건 한 개에 얼마예요?','Cái này bao nhiêu tiền một cái ạ?'],['이 가격은 1kg 기준인가요?','Giá này là cho một ký phải không ạ?'],['포장해 주세요.','Cho mình mang về ạ.'],['계산서 부탁해요.','Cho mình xin hóa đơn ạ.']]]
];
function phrasePage(){
 pane('베트남어 주문장',closeBar('현지 팁')+'<div class="inset article"><p class="eyebrow">XIN CHÀO</p><h2 id="detailTitle">베트남어 주문장</h2><p class="summary">한 줄씩 눌러 복사하거나 가게에 화면을 보여주세요. 여행서에서 따로 준비한 표현이에요.</p>'+phrases.map(([topic,pairs])=>'<section class="phraseBlock"><h3>'+topic+'</h3>'+pairs.map(([kr,vi])=>btn('copy','<span><b lang="vi">'+esc(vi)+'</b><small>'+kr+'</small></span>'+I('copy',18),'phrase','data-copy="'+esc(vi)+'"')).join('')+'</section>').join('')+'</div>')
}
function infoPage(){
 const ttl=vs.reduce((sum,n)=>sum+scenesOf(n).length,0),cnt=vs.filter(n=>V[n].who!=='뷰모리').reduce((sum,n)=>sum+scenesOf(n).length,0);
 const refs=(url,label)=>ext(url,label+' '+I('arrowUp',14),'reference');
 const section=(n,descr)=>'<h3 class="topics">'+n+'</h3><p>'+descr+'</p>';
 const credits=Object.keys(PH).map(k=>'<li>'+photoCredit(k)+'</li>').join('');
 const local=s=>window.PACKED?s.startsWith('LICENSE')?idURL+s:s:s;
 pane('이 여행서에 대하여',closeBar('읽는 법과 출처')+'<div class="inset article about"><p class="eyebrow">ĐÀ NẴNG &nbsp; / &nbsp; HỘI AN</p><h2 id="detailTitle">다낭, 한 잔과 한 끼</h2><p class="summary">하얏트 리젠시 다낭에서 출발하는 두 사람을 위해 만든 카페와 식당 안내서예요.</p>'+
 '<div class="statRow"><div><b>70</b>장소 항목</div><div><b>32</b>채널</div><div><b>'+ttl+'</b>영상 속 팁</div></div>'+
 section('어떤 영상을 골랐나요?', '2026년 12월 26일을 기준으로 최근 2년 안에 공개된 영상 40편을 참고했어요. 그중 조회수 10만 회 이상이 21편이에요. 영상에 지점과 주문법이 구체적으로 나오는지, 다른 후기와 비교할 수 있는지도 함께 봤어요. 뷰모리 외 31개 채널에서 '+cnt+'개 장면을 골랐고, 베트남어 영상도 10편 포함했어요.')+
 '<div class="guideLinks">'+btn('phone',I('qr',16)+'휴대폰에서 열기','secondary')+btn('source','뷰모리 원본 장면 '+I('next',16),'secondary','data-n="0"')+got('videos','전체 영상 목록 '+I('arrow',16),'secondary')+'</div>'+
 section('인용과 편집 기준','공개 영상의 자막과 설명란, 제공된 챕터를 바탕으로 한국어로 간추렸어요. 원래 표현은 옆의 영상 시간에서 확인할 수 있어요. 자동 자막과 번역에는 지명이나 숫자 오류가 있을 수 있어요. 재생 시간은 해당 대목에 들어가는 지점이라 설명이 몇 초 뒤에 시작되기도 해요. 제목과 소제목, 근처 장소, 여행 메모는 따로 편집했어요. 베트남어 주문장과 가게별 예문은 직접 만든 표현이에요. 변경과 추가가 가능한지는 가게에 물어보세요.')+
 '<p>방문 당시의 식사 가격과 대기 경험을 담았어요. 광고·초대·제휴가 포함된 영상이 있을 수 있어요. 주문 전 현장 가격표와 재료를, 이동 전 실제 영업 여부를 확인하세요. 언어 표시는 영상의 언어를 뜻해요.</p>'+
 section('핀과 거리는 이렇게 읽어요','시내와 호이안은 큰 지도 왼쪽 위에서 바꿀 수 있어요. 숫자 원을 누르면 가까운 가게들이 나뉘어요. 청록색 집은 하얏트예요. 리조트 안 식사와 커피를 따로 다뤄 70개 항목을 69개 위치로 표시했어요. 검색 결과에 없어도 숙소 핀은 유지돼요.')+
 '<p>하얏트부터의 거리는 '+refs('https://project-osrm.org/','OSRM')+' 차량 경로 추정치예요. 지도는 주요 도로와 해안선을 간추려 그렸어요. 가게 위치는 영상 설명란의 지도와 상호, 주소를 기준으로 잡았어요. 시장과 노점은 주변을 가리키기도 해요. 실제 이동은 Google 지도에서 가게 이름, 출입구, 일방통행과 도로 상황을 확인하세요.</p>'+
 section('Google 지도에 옮기는 법','큰 지도 밑에서 ‘내 지도용 KML’을 누르면 선택한 조건의 장소가 파일로 저장돼요. 데스크톱 '+refs('https://www.google.com/mymaps','Google 내 지도')+'에서 새 지도 만들기, 레이어의 가져오기를 차례로 누르고 파일을 고르세요. '+refs('https://support.google.com/mymaps/answer/3024836?hl=ko','가져오기 도움말'))+
 section('저장과 오프라인 이용','책갈피와 길찾기는 지금 쓰는 브라우저에 저장돼요. ‘저장’에서 ‘저장한 곳 옮기기’를 누르면 QR이나 링크로 휴대폰에 보낼 수 있어요. 링크를 연 뒤 추가를 누르면 기존 목록에 합쳐져요. 같은 브라우저에서 처음 한 번 불러온 뒤엔 글과 기본 지도를 오프라인에서도 이용할 수 있어요. 캐시 용량과 브라우저 설정에 따라 보관 기간은 달라져요. YouTube 재생과 Google 길찾기에는 인터넷이 필요해요. 영상 2편과 로컬 파일의 영상은 YouTube 원본으로 열려요.')+
 '<p>내 위치는 버튼을 누르고 허용했을 때 이 지도 안에서만 표시해요. 썸네일과 동영상은 YouTube에서 불러와요. 영상 화면에 재생 제한이 있으면 원본을 눌러주세요.</p>'+
 section('그림과 글꼴','표지는 Higgsfield로 만든 다낭의 풍경화예요. 본문은 '+refs('https://noonnu.cc/font_page/694','눈누에서 고른 Pretendard')+', 제목은 Noto Serif KR을 사용했어요. 이 여행서에 필요한 글자만 추려 담았어요. ')+
 '<p>'+refs(local('LICENSE-font.txt'),'본문 글꼴 OFL')+' &nbsp; '+refs(local('LICENSE-serif.txt'),'제목 글꼴 OFL')+' &nbsp; '+refs('https://github.com/kazuhikoarase/qrcode-generator','QR Code Generator · MIT')+'</p>'+
 section('지도와 사진','지도 데이터 © '+refs('https://www.openstreetmap.org/copyright','OpenStreetMap 기여자')+' · '+refs('https://opendatacommons.org/licenses/odbl/1-0/','ODbL 1.0')+' · '+refs('https://leafletjs.com/','Leaflet')+' '+refs(local('LICENSE-map.txt'),'라이선스')+'. '+refs('https://github.com/mementoaicompany-lab/danang-table-map/blob/main/streets.js','배경 지형 데이터')+'는 ODbL 1.0으로 공유해요.')+
 '<p>사진은 음식과 동네를 소개하기 위한 자료예요. 각 업소는 영상과 원본 링크에서 확인하세요. Wikimedia Commons 출처와 라이선스를 표시했고 크기와 화면 비율을 조정했어요. 각 사진의 원래 라이선스가 적용돼요.</p><details><summary>사진별 출처 '+Object.keys(PH).length+'건</summary><ul class="photoSources">'+credits+'</ul></details></div>');
}


function kml(rows){
 const xml=(s)=>esc(s).replace(/&#39;/g,'&apos;');
 const styles=Object.entries({cafe:'ff9c5618',food:'ff3451cc',market:'ff1469a2',hotel:'ff5a6814'}).map(([c,color])=>'<Style id="'+c+'"><IconStyle><color>'+color+'</color><scale>1.12</scale><Icon><href>https://maps.google.com/mapfiles/kml/pushpin/wht-pushpin.png</href></Icon></IconStyle></Style>').join('');
 const folders=Object.entries({hotel:'출발점 · 하얏트 리젠시 다낭',cafe:'카페',food:'맛집',market:'시장'}).map(([c,label])=>{
  let items=c==='hotel'?[HOME]:rows.filter(p=>!isBase(p)&&p.cat===c);
  if(!items.length)return '';
  return '<Folder><name>'+label+'</name>'+items.map(p=>{
   const ps=isBase(p)?P.filter(isBase):[p];
   const description=[p.vn,p.addr,km(p),...ps.flatMap(x=>{const t=x.tips[x.featured];return [x.name+' · '+x.dish,idURL+'#p/'+x.id,t[2]+' · '+V[t[0]].who+' '+t[1],watch(t[0],t[1])]}),p.map].join('\n');
   return '<Placemark><name>'+xml(isBase(p)?'하얏트 리젠시 다낭':p.name)+'</name><description>'+xml(description)+'</description><styleUrl>#'+c+'</styleUrl><Point><coordinates>'+p.lng+','+p.lat+',0</coordinates></Point></Placemark>'
  }).join('')+'</Folder>'
 }).join('');
 return '<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>다낭식탁 · 하얏트에서 한 잔과 한 끼</name>'+styles+folders+'</Document></kml>'
}
function exportKml(){
 if(!showing.length)return;
 const href=URL.createObjectURL(new Blob([kml(showing)],{type:'application/vnd.google-earth.kml+xml'})),a=document.createElement('a');
 a.href=href;a.download='다낭식탁_'+(S.view==='saved'?'저장':catNames[S.cat])+'_지도.kml';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),30000);
 tell('컴퓨터에서 Google 내 지도 → 가져오기로 열어보세요.')
}
function locateMe(){
 if(!navigator.geolocation||!isSecureContext)return tell('위치 기능을 쓰려면 온라인 여행서를 열어주세요.');
 tell('내 위치를 확인하는 중이에요.');
 navigator.geolocation.getCurrentPosition(({coords:c})=>{
  if(c.latitude<15.82||c.latitude>16.15||c.longitude<108.12||c.longitude>108.39){tell('다낭과 호이안 지도 범위 밖에 있어요.');return}
  geo.close();geo.locate([c.latitude,c.longitude]);tell('파란 점이 내 위치예요.')
 },()=>tell('위치를 가져올 수 없어요. 브라우저 권한을 확인하세요.'),{timeout:10000,maximumAge:45000})
}
function repaintRoute(){ keepRoute(); $('#routeBox').innerHTML=routeBuilder() }
function baseMapPage(){
 const src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3835.009627922059!2d108.26419790000001!3d16.013014300000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x314210cf6a42c159%3A0xaeb535cc2b736240!2z7ZWY7JaP7Yq4IOumrOygoOyLnCDri6Trgq0g66as7KGw7Yq4IOyVpCDsiqTtjIw!5e0!3m2!1sko!2skr!4v1798250083691!5m2!1sko!2skr';
 pane('하얏트 주변 지도',closeBar('Google 지도')+'<div class="inset article"><p class="eyebrow">HYATT REGENCY DANANG</p><h2 id="detailTitle">리조트 주변 둘러보기</h2><p class="summary">5 Trường Sa, Ngũ Hành Sơn, Đà Nẵng</p><iframe class="gFrame" title="하얏트 리젠시 다낭과 주변 Google 지도" width="600" height="450" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" src="'+src+'"></iframe><div class="guideLinks">'+ext(HOME.map,'Google 지도에서 열기 '+I('arrowUp',16),'primary')+ext(tripURL([HOME],'driving',null),I('route',16)+'숙소로 돌아가기','secondary')+'</div><p class="hint">주변 Google 지도에는 인터넷이 필요해요. 닫으면 저장된 여행서의 지도를 볼 수 있어요.</p><div class="guideLinks">'+btn('place',I('food',17)+'하얏트 조식당','secondary','data-id="hotelfood"')+btn('place',I('cafe',17)+'숙소 커피','secondary','data-id="hotelcafe"')+'</div></div>');
}
function present(hash){
 const [kind,id]=hash.split('/');
 if(kind==='hyatt')baseMapPage();
 else if(kind==='phone')carryPage(true);
 else if(kind==='carry')carryPage(false);
 else if(kind==='pick')return hash==='pick/'+id&&receivePage(id);
 else if(kind==='p'&&Object.hasOwn(byId,id))placeDetail(byId[id]);
 else if(kind==='g'&&gt(id))guideDetail(gt(id));
 else if(kind==='v'&&Object.hasOwn(V,id))videoDetail(id);
 else if(kind==='phrases')phrasePage();
 else if(kind==='info')infoPage();
 else return false;
 return true
}
let drawn=false;
function showView(view,repaint=true){
 if(!Object.hasOwn(navs,view))view='places';
 const old=S.view;
 if(view!==old&&[old,view].includes('saved'))reset();
 S.view=view;drawn=true;
 document.body.dataset.view=view;setNav();
 $('#intro').hidden=view!=='places';
 const reads=['tips','videos'].includes(view);
 $('#discover').hidden=reads;$('#reader').hidden=!reads;
 if(reads){if(view==='tips')tipsPage();else videoPage()}
 else if(repaint||!geo)update(true);
 document.title=view==='places'?mainTitle:navs[view]+' · 다낭식탁';
}
function dismissDetail(replace=false){
 stop();
 if(panel.open)panel.close();
 document.body.append(toastEl);panel.replaceChildren();modalPath=[];
 document.title=S.view==='places'?mainTitle:navs[S.view]+' · 다낭식탁';
 if(replace)history.replaceState({base:S.view},'', '#'+S.view)
}
function navigate(view,noJump=false){
 dismissDetail(false);
 if(location.hash!=='#'+view)history.pushState({base:view},'','#'+view);
 showView(view);
 if(!noJump)window.scrollTo(0,0)
}
function openDetail(kind,id){
 const hash=kind+(id!==undefined?'/'+id:'');
 if(modalPath.at(-1)===hash)return;
 if(viewer.open)stop();
 history.pushState({base:S.view},'', '#'+hash);
 modalPath.push(hash);present(hash)
}
function onHash(){
 const hash=location.hash.slice(1)||'places';
 const category=/^list\/(cafe|food|market)$/.exec(hash);
 if(category){
  dismissDetail();reset();showView('places',false);S.cat=category[1];S.long=true;update();
  history.replaceState({base:'places'},'','#places');
  const jump=()=>{if(S.view==='places'&&!panel.open)$('#discover').scrollIntoView({block:'start',behavior:'instant'})};
  document.fonts.ready.then(()=>requestAnimationFrame(jump));return
 }
 const film=/^films\/(main|other|all|multi|viet)$/.exec(hash);
 if(film){
  dismissDetail();S.videoFilter=film[1];S.videoText='';showView('videos');history.replaceState({base:'videos'},'','#videos');
  const rail=$('#vf'),chosen=rail?.querySelector('[aria-pressed=true]');
  if(rail&&chosen)rail.scrollLeft=Math.max(0,chosen.offsetLeft-rail.offsetLeft-14);
  window.scrollTo(0,0);return
 }
 if(hash==='main'){if(!drawn)showView('places');$('#main').focus();return}
 if(Object.hasOwn(navs,hash)){
  const closeOnly=panel.open&&hash===S.view;dismissDetail(false);
  if(!closeOnly||!drawn)showView(hash);
  return
 }
 if(!drawn)showView(history.state?.base||(hash.startsWith('v/')?'videos':hash.startsWith('g/')||hash==='phrases'?'tips':'places'));
 const idx=modalPath.lastIndexOf(hash);
 if(idx<0)modalPath.push(hash);else modalPath.length=idx+1;
 stop();if(!present(hash)){dismissDetail(true);showView(S.view)}
}
function doBack(){
 if(viewer.open)stop();
 else if(modalPath.length>1)history.back();
 else dismissDetail(true)
}

function activate(a,b){
 const d=b.dataset,id=d.id,p=byId[id],v=d.value;
 switch(a){
 case 'showmore':S.long=!S.long;update(false);break;
 case 'cat':S.cat=d.cat;update();break;
 case 'area':S.area=+d.area;update();$('#areas [aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'});break;
 case 'info':openDetail('info');break;
 case 'baseMap':openDetail('hyatt');break;
 case 'phone':openDetail('phone');break;
 case 'carry':openDetail('carry');break;
 case 'take':importList(d.code);break;
 case 'copyLink':copy(d.copy,'링크를');break;
 case 'clear':reset();update();break;
 case 'search':if(!['places','map'].includes(S.view))navigate('places');Q.focus({preventScroll:true});$('#finder').scrollIntoView({block:'start'});break;
 case 'place':openDetail('p',id);break;
 case 'source':openDetail('v',d.n);break;
 case 'guide':openDetail('g',id);break;
 case 'phrases':openDetail('phrases');break;
 case 'watch':openVideo(d.n,d.ts);break;
 case 'save':toggleSave(id);break;
 case 'pin':toPin(p);break;
 case 'copy':copy(d.copy,'문구를');break;
 case 'share':copy(idURL+location.hash,'여행서 링크를');break;
 case 'close':dismissDetail(true);break;
 case 'vclose':stop();break;
 case 'prev':doBack();break;
 case 'vfilter':S.videoFilter=v;filterClips();break;
 case 'gfilter':S.topicFilter=v;filterStories();break;
 case 'vclear':S.videoFilter='all';S.videoText='';videoPage();break;
 case 'person':{
   let box=$('#tipsOf'),sel=byId[box.dataset.id].tips.filter(t=>v==='all'||nameOf(t[0])===v);
   $$('.cList button').forEach(k=>k.setAttribute('aria-pressed',String(b===k)));
   $('#tipN').textContent=sel.length;box.innerHTML=sel.map(t=>crow(t)).join('');
   const t=sel[0],slot=$('.featureVideo');
   $('.preview',slot).outerHTML=playSlot(t[0],t[1],nameOf(t[0]));
   $('.direct',slot).href=watch(t[0],t[1]);break;
 }
 case 'resetmap':geo.close();geo.adjust('all');break;
 case 'regionMap':geo.close();geo.fit(showing.filter(p=>d.region==='hoi'?p.area==='호이안':p.area!=='호이안'));break;
 case 'home':geo.close();geo.adjust('home');break;
 case 'locate':locateMe();break;
 case 'zoomIn':geo.zoom(1);break;
 case 'zoomOut':geo.zoom(-1);break;
 case 'unpin':geo.close();break;
 case 'export':exportKml();break;
 case 'step':{
  const i=Number(d.idx),j=i+(d.step==='up'?-1:1);
  if(d.step==='del')S.route.splice(i,1);
  else if(j>=0&&j<S.route.length)[S.route[j],S.route[i]]=[S.route[i],S.route[j]];
  repaintRoute();break;
 }
 }
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button[data-view],a[data-view],button[data-action],a.brand');
 if(!b||b.disabled||b.tagName==='A'&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return;
 e.preventDefault();
 if(b.classList.contains('brand')){reset();navigate('places');return}
 if(b.dataset.view){
  if(b.id==='mapMode'&&S.view==='saved'){
   const wide=$('#mapShell').classList.toggle('expanded');
   b.innerHTML=I(wide?'minus':'expand',16)+(wide?'작게 보기':'큰 지도');
   if(geo){geo.resize();geo.adjust('all')}
   $('#mapShell').scrollIntoView({block:'nearest'});return;
  }
  if(b.dataset.view==='videos'&&panel.open){S.videoFilter='all';S.videoText=''}
  navigate(b.dataset.view);return
 }
 activate(b.dataset.action,b)
});
document.addEventListener('change',e=>{
 let t=e.target;
 if(t.id==='newstop'&&t.value&&!S.route.includes(t.value)&&S.route.length<3){S.route.push(t.value);repaintRoute()}
 if(t.id==='round'){S.round=t.checked;repaintRoute()}
});
document.addEventListener('error',e=>{
 let t=e.target;if(t.classList&&t.classList.contains('film')){t.hidden=true;const parent=t.closest('.preview');if(parent)parent.classList.add('fallback')}
},true);
[viewer,panel].forEach(el=>{
 el.addEventListener('cancel',e=>{e.preventDefault();if(el===viewer)stop();else dismissDetail(true)});
 el.addEventListener('click',e=>{if(e.target!==el)return;const r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){if(el===viewer)stop();else dismissDetail(true)}})
});
init();
if(!window.PACKED&&['http:','https:'].includes(location.protocol)&&'serviceWorker' in navigator){
 window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{}))
}

