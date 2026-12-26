'use strict';
/* Self-contained cartographic layer. All the base map geometry is in streets.js.
   It uses the Mercator projection from Leaflet. Nothing is sent to a tile server. */
function makeMap(el,onSelect,onScale){
 const map=L.map(el,{attributionControl:false,zoomControl:false,minZoom:11,maxZoom:19,zoomSnap:0.25,zoomDelta:1,scrollWheelZoom:false,doubleClickZoom:true,preferCanvas:true,worldCopyJump:false,maxBounds:[[15.82,108.12],[16.15,108.39]],maxBoundsViscosity:0.99,keyboard:true,markerZoomAnimation:false}).setView([16.043,108.237],12.5);
 L.control.attribution({prefix:false,position:'bottomright'}).addAttribution('<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a> · <a href="https://leafletjs.com/" target="_blank" rel="noopener">Leaflet</a>').addTo(map);
 const palette={water:'#b4e1df',green:'#cbdcc0',terminal:'#deddd4',island:'#f6f0df',sand:'#f9dda5'};
 const projectPairs=arr=>{const out=[]; for(let i=0;i<arr.length;i+=2){const lat=16+arr[i+1]*.00001,lon=108.2+arr[i]*.00001,p=L.CRS.EPSG3857.latLngToPoint({lat,lng:lon},0);out.push(p.x,p.y)}return out};
 function shape(kind,coords,name=''){
  let rings=coords.map(projectPairs);let a=Infinity,b=a,c=-a,d=c;
  for(let ring of rings)for(let i=0;i<ring.length;i+=2){a=Math.min(a,ring[i]);c=Math.max(c,ring[i]);b=Math.min(b,ring[i+1]);d=Math.max(d,ring[i+1]);}
  return {kind,rings,name,a,b,c,d};
 }
 const shapes=['water','island','sand','terminal','green'].flatMap(k=>ATLAS.polys[k].map(r=>shape(k,r)));
 const roads=ATLAS.roads.map(([k,n,co])=>shape(k,[co],n));
 const areaLabels=[
  [16.082,108.206,'HẢI CHÂU',11,13.9],[16.077,108.24,'SƠN TRÀ',11,13.75],[16.0489,108.2396,'MỸ AN',13,14.5],
  [16.0371,108.2077,'HẢI CHÂU',12,14.5],[16.0055,108.246,'오행산',11,15.3],[16.014,108.283,'논느억 해변',12,15],[16.059,108.262,'미케 해변',11.8,14.5],
  [16.0539,108.1985,'다낭 공항',11,15.4],[16.0611,108.2266,'용다리',13,15.3],[16.0745,108.2264,'한강교',14,15.5],
  [16.03,108.2288,'Sông Hàn',12.5,15],[16.08,108.2265,'한강',13,15],[16.0537,108.2247,'한강',14,15.6],
  [15.913,108.304,'안방 해변',11,14],[15.864,108.337,'Sông Thu Bồn',11,14.5],[15.8783,108.3293,'HỘI AN',11,15.3],[16.067,108.217,'다낭 시내',11,12.3],
  [15.955,108.247,'ĐIỆN BÀN',11,13.25],[16.092,108.285,'선짜 반도',11,13.99],[16.03,108.244,'박미안',13,15],
  [16.103,108.228,'다낭만',11,14],[16.057,108.2513,'미케 해변',14.6,16.25],[15.877,108.312,'호이안',12.5,14.5]
 ];
 const VectorMap=L.GridLayer.extend({
  createTile:function(coords){
   const c=document.createElement('canvas'),size=512,z=coords.z,r=Math.min(2,window.devicePixelRatio||1);
   c.width=c.height=size*r;const ctx=c.getContext('2d');ctx.scale(r,r);
   const X=size*coords.x,Y=size*coords.y,F=Math.pow(2,z);
   const inRect=v=>v.a*F<X+size+30&&v.c*F>X-30&&v.b*F<Y+size+30&&v.d*F>Y-30;
   ctx.fillStyle='#f1eddf';ctx.fillRect(0,0,size,size);
   ctx.lineJoin='round';ctx.lineCap='round';
   function trace(v,close){
    for(let a of v.rings){
     ctx.moveTo(a[0]*F-X,a[1]*F-Y);for(let i=2;i<a.length;i+=2)ctx.lineTo(a[i]*F-X,a[i+1]*F-Y);
     if(close)ctx.closePath()
    }
   }
   for(let v of shapes)if(inRect(v)){ctx.beginPath();trace(v,true);ctx.fillStyle=palette[v.kind];ctx.fill('evenodd')}
   const showRoads=roads.filter(v=>inRect(v)&&(v.kind>=1||z>=13)&&(v.kind>1||z>=12));
   const scale=Math.pow(1.64,z-14);
   let width=[1.8,2.7,3.4,4,4.4].map(w=>Math.max(.62,scale*w));
   for(let g=0;g<=4;g++){
    ctx.beginPath();for(let v of showRoads)if(v.kind===g)trace(v,false);
    if(z>=14&&g>=1){ctx.lineWidth=width[g]+1.4;ctx.strokeStyle='#d8d4c8';ctx.stroke()}
    ctx.lineWidth=width[g];ctx.strokeStyle=g>2?'#fff8df':'rgba(255,255,252,.96)';ctx.stroke();
   }
   ctx.textAlign='center';ctx.textBaseline='middle';
   if(z>=15){
    let used=[],names=new Set();
    ctx.font='550 '+(z>16?12:10)+'px Table, Arial, sans-serif';
    for(let v of showRoads.slice().reverse()){
     if(!v.name||names.has(v.name)||(v.kind<1&&z<16))continue;
     let q=v.rings[0],seg,largest=0;
     for(let i=2;i<q.length;i+=2){
      let a=q[i-2]*F-X,b=q[i-1]*F-Y,u=q[i]*F-X,vv=q[i+1]*F-Y;
      let dx=u-a,dy=vv-b,len=Math.hypot(dx,dy);
      if(len<25||len<largest)continue;
      let low=0,high=1;
      for(const [start,step] of [[a,dx],[b,dy]]){
       if(Math.abs(step)<0.00001){if(start<0||start>size)high=-1;continue}
       let p=-start/step,e=(size-start)/step;
       low=Math.max(Math.min(p,e),low);high=Math.min(Math.max(p,e),high)
      }
      if(high<=low||(high-low)*len<largest)continue;
      largest=(high-low)*len;seg=[a+(low+high)/2*dx,b+(low+high)/2*dy,Math.atan2(dy,dx)];
     }
     if(!seg)continue;
     const [x,y,angle]=seg,w=ctx.measureText(v.name).width;
     if(w+14>largest||used.some(([a,b])=>Math.hypot(a-x,b-y)<w*.7+16))continue;
     used.push([x,y]);names.add(v.name);
     ctx.save();ctx.translate(x,y);ctx.rotate(Math.cos(angle)<0?angle+Math.PI:angle);
     ctx.strokeStyle='#fcfbf5';ctx.lineWidth=3;ctx.strokeText(v.name,0,0);ctx.fillStyle='#706f65';ctx.fillText(v.name,0,0);ctx.restore();
    }
   }
   return c
  }
 });
 new VectorMap({tileSize:512,noWrap:true,updateWhenIdle:false,keepBuffer:1,opacity:1}).addTo(map);
 let items=[],selection=null,home=null,userLocation=null,active=null;
 const labels=L.layerGroup().addTo(map),marks=L.layerGroup().addTo(map);
 function marker(latlng,html,cls,name,z,onClick,size=40){
  const icon=L.divIcon({className:cls,html,iconSize:[size,size],iconAnchor:[size/2,size/2]});
  let m=L.marker(latlng,{icon,keyboard:!!onClick,interactive:!!onClick,title:name,riseOnHover:true,zIndexOffset:z,autoPanOnFocus:false});
  m.addTo(onClick?marks:labels);
  const e=m.getElement();
  if(onClick){e.setAttribute('aria-label',name);e.setAttribute('role','button');m.on('click',function(e){L.DomEvent.stopPropagation(e);onClick()});e.addEventListener('keydown',e=>{if(e.key===' '){e.preventDefault();onClick()}})}
  else if(e)e.setAttribute('aria-hidden','true');
  return m
 }
 const xy=p=>L.latLng(p.lat,p.lng);
 function draw(){
  labels.clearLayers();marks.clearLayers();
  const z=map.getZoom();
  let P=map.getCenter(),screen=map.getSize(),f=(p)=>map.latLngToContainerPoint(p);
  const hit=(a,b,lim)=>Math.abs(a.x-b.x)<lim&&Math.abs(a.y-b.y)<lim;
  const points=items.filter(p=>!p.id.startsWith('hotel'));
  const cluster=points.map(p=>({pos:f(xy(p)),list:[p]}));
  // Merge the closest groups first so a chain of cafes never swallows a district across the river.
  const dist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
  const rightBank=p=>p.lng>108.228;
  const small=screen.x<485;
  const minGap=small?37:44;
  while(cluster.length>1){
   let best=Infinity, pair=null;
   for(let i=0;i<cluster.length-1;i++)for(let j=i+1;j<cluster.length;j++){
    const a=cluster[i],b=cluster[j],d=dist(a.pos,b.pos);
    if(d>=minGap)continue;
    let beyond=rightBank(a.list[0])!==rightBank(b.list[0]);
    const priority=d+(beyond?25:0)+(a.list[0].area===b.list[0].area?0:7);
    if(priority<best){best=priority;pair=[i,j]}
   }
   if(!pair)break;
   const [i,j]=pair,a=cluster[i],b=cluster[j];
   a.pos=a.pos.multiplyBy(a.list.length).add(b.pos.multiplyBy(b.list.length)).divideBy(a.list.length+b.list.length);
   a.list=a.list.concat(b.list);cluster.splice(j,1);
  }
  let blockers=[];
  let visible=0;
  const homeP=f(xy(home));
  const groups=cluster.map(g=>({list:g.list,pos:g.pos,pt:map.containerPointToLatLng(g.pos)}));
  groups.sort((a,b)=>b.list.length-a.list.length);
  for(let {list,pos,pt} of groups){
   if(pos.x<-70||pos.y<-70||pos.x>screen.x+70||pos.y>screen.y+70)continue;
   const count=list.length;
   if(pos.x>0&&pos.y>0&&pos.x<screen.x&&pos.y<screen.y)visible+=count;
   let p=list[0];const chosen=list.some(s=>s.id===selection);
   const key=chosen?' highlighted':'';
   const common=new Set(list.map(x=>x.cat));const classColor=common.size===1?p.cat:'mixed';
   const district={};list.forEach(x=>district[x.area]=(district[x.area]||0)+1);
   let main=Object.entries(district).sort((a,b)=>b[1]-a[1])[0][0];
   let canLabel=z>=15.5&&count===1||count>=3||chosen;
   const label=count===1?p.name:main;
   const half=Math.min(86,Math.max(23,label.length*6.3+9));
   const options=[['above',pos.x,pos.y-35],['below',pos.x,pos.y+35],['left',pos.x-half-24,pos.y],['right',pos.x+half+24,pos.y]];
   const collision=(x,y,w,h)=>Math.abs(x)<w&&Math.abs(y)<h;
   let labelPos=options.find(([how,x,y])=>{
    if(x-half<4||x+half>screen.x-4||y<15||y>screen.y-27)return false;
    if((x-half<210&&y<64)||(x+half>screen.x-61&&y<228))return false;
    if(groups.some(o=>o.list!==list&&collision(o.pos.x-x,o.pos.y-y,half+23,33))||blockers.some(q=>collision(q.x-x,q.y-y,half+q.w+4,26))||collision(x-homeP.x,y-homeP.y-12,half+34,43))return false;
    return true;
   });
   canLabel=canLabel&&labelPos;
   let pill=canLabel?'<span class="pinlabel '+labelPos[0]+'">'+label+'</span>':'';
   if(canLabel)blockers.push({x:labelPos[1],y:labelPos[2],w:half});
   if(count===1){
    let i=marker(xy(p),'<span class="symbol '+p.cat+'">'+iconSVG(p.cat,18)+'</span>'+pill,'pin'+key,p.name+' 정보',chosen?2000:300,()=>{selection=p.id;onSelect([p]);mark(p.id);if(pos.y>screen.y-205)map.panBy([0,Math.max(0,pos.y-Math.max(98,screen.y-210))],{animate:false})});
    i.getElement().dataset.key=p.id;
   }else{
    let i=marker(pt,'<span class="many '+classColor+'">'+count+'</span>'+pill,'pin'+key,main+' 부근 '+count+'개 장소 확대',chosen?2000:500,()=>{
     if(z>=18.25||list.every(a=>a.lng===p.lng&&a.lat===p.lat)){onSelect(list);return}
     onSelect([]);let bounds=L.latLngBounds(list.map(xy));let newZ=Math.min(19,Math.max(z+1.25,map.getBoundsZoom(bounds,false,L.point(120,180))));
     map.setView(bounds.getCenter(),newZ,{animate:false});
    },46);
    i.getElement().dataset.key=list.map(p=>p.id).join(' ')
   }
  }
  const hotel=items.filter(p=>p.id.startsWith('hotel'));
  marker(xy(home),'<span class="homePin">'+iconSVG('home',20)+'</span><span class="pinlabel below">하얏트</span>','pin basepin','하얏트 리젠시 다낭',1000,()=>{selection='hotelcafe';onSelect(hotel.length?hotel:GUIDE.places.filter(p=>p.id.startsWith('hotel')))},42);
  if(map.getBounds().contains(xy(home)))visible+=hotel.length;
  if(userLocation)marker(userLocation,'<span class="localDot"></span>','locationMarker','현재 위치',1400,null,25);
  for(let [lat,lon,name,mi,mx] of areaLabels){
   if(z<mi||z>mx)continue;
   const pos=f([lat,lon]);
   if(pos.x<39||pos.x>screen.x-39||pos.y<14||pos.y>screen.y-23||pos.x<232&&pos.y<59||pos.x>screen.x-87&&pos.y<230)continue;
   if(groups.some(g=>hit(pos,g.pos,56))||hit(pos,homeP,42)||blockers.some(g=>hit(pos,g,44)))continue;
   marker([lat,lon],'<span>'+name+'</span>','maplabel '+(/해변|Sông|한강$|다낭만/.test(name)?'ocean':''),name,-800,null,0)
  }
  const perPixel=map.distance(P,map.containerPointToLatLng(f(P).add([1,0]))),bar=perPixel*65,ex=Math.pow(10,Math.floor(Math.log10(bar))),u=[1,2,5].filter(q=>q*ex<=bar).pop()*ex;
  onScale(u,u/perPixel,visible);
 }
 function fit(bounds){
  if(!bounds.length)return;
  map.fitBounds(L.latLngBounds(bounds.map(xy)),{paddingTopLeft:[55,80],paddingBottomRight:[78,58],maxZoom:16.5,animate:false});
 }
 function adjust(mode='city'){
  const away=items.filter(p=>!p.id.startsWith('hotel'));
  const all=mode==='city'?items.filter(p=>p.area!=='호이안'):items;
  if(mode==='home')map.setView(xy(home),14.8,{animate:false});
  else if(!away.length)map.setView(xy(home),14.5,{animate:false});
  else if(!all.length)fit(items);
  else fit(all)
 }
 function mark(id){selection=id;el.querySelectorAll('.pin[data-key]').forEach(m=>m.classList.toggle('highlighted',m.dataset.key.split(' ').includes(id)))}
 function setView(rows,mode){
  home=GUIDE.places.find(x=>x.id==='hotelfood');items=rows;map.invalidateSize({pan:false});
  if(mode)adjust(mode);
  draw()
 }
 function focus(p){
  selection=p.id;map.setView(xy(p),17.25,{animate:false});if(map.getSize().y<490)map.panBy([0,Math.round(map.getSize().y*.19)],{animate:false});draw();onSelect([p])
 }
 map.on('moveend',()=>{if(home)draw()});
 map.on('click',()=>{mark('');onSelect([])});
 return {setView,mark,adjust,focus,zoom:d=>map.setZoom(map.getZoom()+d,{animate:false}),resize:()=>map.invalidateSize({pan:false}),locate(pos){userLocation=pos;map.setView(pos,15,{animate:false});draw()},close:()=>{onSelect([]);mark('')},fit};
}
