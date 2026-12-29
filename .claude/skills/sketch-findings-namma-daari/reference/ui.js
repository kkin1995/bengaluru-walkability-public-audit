// Reading copy only. See index.html for embedded fixtures.
const refs=[];
const names=['Home','Category','Confirmation','Success','Public Map','Report Detail'],cats=['No path','Damaged','Blocked','Crossing','Lighting','Other'],kn=['ಕಾಲ್ದಾರಿ ಇಲ್ಲ','ಹಾಳಾದ ದಾರಿ','ಅಡ್ಡಿ','ರಸ್ತೆ ದಾಟುವಿಕೆ','ಬೆಳಕು','ಇತರೆ'],paths=['M3 18h18M7 14l2-10m8 10L15 4M4 4l16 16','M2 17l6-6 4 4 5-8 5 4M2 21h20','M4 20v-6m16 6v-6M2 7h20v7H2zM5 14l4-7m4 7 4-7','M3 5h18M3 19h18M5 9v6m5-6v6m5-6v6m5-6v6','M9 17h6m-5 4h4M9 14C1 4 15-2 18 7q1 3-3 7','M3 12h2m6 0h2m6 0h2','M2 7h5l2-3h6l2 3h5v13H2z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0','M2 4h20v16H2zM3 17l6-6 5 5 3-3 5 5M16 8h1','M12 22Q-4 4 12 2Q28 4 12 22M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0'];
const icon=i=>`<svg aria-hidden=true width=23 height=23 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=1.9 stroke-linecap=round stroke-linejoin=round><path d="${paths[i]}"/></svg>`;
const street=`<svg viewBox="0 0 340 166" role=img aria-label="A tree-lined Bengaluru pavement beside an elevated metro" style="width:100%;border-radius:18px;background:#e4f1ea"><circle cx="246" cy="42" r="26" fill="#ffcc70"/><path fill="#b6d5c5" d="M0 120V64h105v33h18V76h24V56h23v43h20V71h23v30h24V84h57v36Z"/><path fill="#819d92" d="M170 93L340 48v14L170 97M280 71h11v51h-11M209 84h5v36h-5"/><path fill="white" stroke="#214c42" d="M219 78q3-15 12-17l110-33v20Z"/><path stroke="#673e80" stroke-width="4" d="M225 74l115-29"/><path stroke="#274c46" stroke-width="6" stroke-dasharray="10 4" d="M229 67l111-34"/><path fill="#97bf92" d="M0 110h340v56H0z"/><path fill="#778782" d="M174 116h166v50H91z"/><path fill="#fae5ba" d="M145 115h35l-48 51H0z"/><path stroke="#fff" stroke-width="3" d="M226 125l-32 11m-36 13-46 18"/><g fill="#176348"><circle cx="42" cy="48" r="46"/><circle cx="88" cy="49" r="32"/><circle cx="315" cy="89" r="24"/></g><g fill="#43895d"><circle cx="7" cy="66" r="39"/><circle cx="75" cy="25" r="31"/><circle cx="118" cy="79" r="23"/></g><path stroke="#214438" stroke-width="7" fill="none" d="M48 134V45m0 41L17 61m31 11 35-26m32 74V83m199 36V89"/><g stroke="#17382f" stroke-width="5" stroke-linecap="round"><path d="M96 119l-9 24m9-24 13 22M87 103l-8 14m23-15 12 10"/><circle cx="95" cy="87" r="5"/><path stroke="#dc742f" stroke-width="15" d="M95 101v15"/></g><path fill="#fbc551" d="M250 123v-17q0-6 8-6h22l8 15v8Z"/><path fill="#135c42" d="M250 111h35l4 13h-39Z"/><circle cx="258" cy="124" r="5"/><circle cx="282" cy="124" r="5"/></svg>`;
let step,cat,level,note,photo,x,y,verified,detail,id,lang=false,source;
function resetFlow(){cancel11();dispose8();clean8();corp=ward="";layer=false;chosen=0;filterCat=-1;status13=1;if(photo)URL.revokeObjectURL(photo);photo='';source='demo';cat=-1;level=-1;note='';demo10('photo');detail=false;id='ND-'+Math.floor(10000+Math.random()*90000);go(0)}
function compare(){if(smallMap10)setTimeout(()=>smallMap10?.invalidateSize(),80);if(map8)setTimeout(()=>map8?.invalidateSize(),60);document.body.classList.toggle('original');document.getElementById('switch').textContent=document.body.classList.contains('original')?'Redesign':'Original'}
function go(n){cancel11();dispose8();step=n===4?0:n;detail=false;document.body.classList.remove('original');document.getElementById('switch').textContent='Original';if((n===2||n===3)&&cat<0)cat=1;draw();app.scrollTop=0;window.scrollTo(0,0)}
const bi=(a,b)=>lang?b+'<em>'+a+'</em>':a+'<em lang=kn>'+b+'</em>', btn=(a,fn,c='primary',off=false)=>`<button class="${c}" onclick="${fn}" ${off?'disabled':''}>${a}</button>`;
for(const el of [camera,gallery])el.onchange=()=>choosePhoto10(el);
const thumb=()=>photo?`<img class=thumb src="${photo}" alt="Selected photo">`:`<div class=thumb style="overflow:hidden;display:grid;align-items:center">${street}</div>`;
let pin10=null,mode10='photo',scenario10='photo',serial10=0,smallMap10,editMap10,accuracy10;
const sev=['Minor','Moderate','Urgent'],example10=[12.9755,77.606],scenarios10={photo:'Photo GPS',phone:'Phone GPS',missing:'No photo GPS',denied:'Permission denied',weak:'Low accuracy',unavailable:'GPS unavailable',outside:'Outside GBA'};
const district10=p=>p&&areas.find(a=>inside(project([p[1],p[0]]),a));
function pinWard(){return district10(pin10)}
const place=()=>pinWard()?.n.split(' - ').pop()||'Location unconfirmed';
function demo10(s){serial10++;scenario10=mode10=s;accuracy10=s==='weak'?180:s==='phone'?9:null;pin10=s==='outside'?[12.72,77.57]:['weak','photo','phone'].includes(s)?[...example10]:null;verified=['phone','photo'].includes(s)}
function location10(p,mode,accuracy){pin10=p;accuracy10=accuracy;mode10=p&&!pinWard()?'outside':mode;verified=['photo','phone','manual'].includes(mode10)&&!!pinWard();if(step===2)draw()}
async function choosePhoto10(el){
const file=el.files[0];if(!file)return;el.value='';let gen=++serial10;
let src=URL.createObjectURL(file),img=new Image();img.src=src;
try{await img.decode()}catch{URL.revokeObjectURL(src);alert('This image could not be read. Choose another photo.');return}
if(gen!==serial10){URL.revokeObjectURL(src);return}
if(step===0){cat=-1;level=-1;note='';id='ND-'+Math.floor(10000+Math.random()*90000)}if(photo)URL.revokeObjectURL(photo);photo=src;source=el.id;location10(null,'reading');go(1);
let gps;try{gps=await exifr.gps(file)}catch{}
if(gen!==serial10)return;
if(gps&&Number.isFinite(gps.latitude)&&Number.isFinite(gps.longitude)&&Math.abs(gps.latitude)<90&&Math.abs(gps.longitude)<=180&&(gps.latitude||gps.longitude))location10([gps.latitude,gps.longitude],'photo');
else location10(null,source==='camera'?'fresh':'missing')
}
function phone10(){let gen=++serial10;location10(null,'waiting');if(!navigator.geolocation)return location10(null,'unavailable');
navigator.geolocation.getCurrentPosition(({coords:c})=>{if(gen===serial10)location10([c.latitude,c.longitude],c.accuracy>50?'weak':source==='gallery'?'review':'phone',Math.round(c.accuracy))},e=>{if(gen===serial10)location10(null,e.code===1?'denied':'unavailable')},{enableHighAccuracy:true,timeout:10000,maximumAge:0})}
function map10(el,p,zoom,edit=false){
const m=L.map(el,{attributionControl:false,zoomControl:edit,dragging:edit,touchZoom:edit,scrollWheelZoom:edit,doubleClickZoom:edit,keyboard:edit,boxZoom:edit,minZoom:9,maxZoom:19}).setView(p,zoom);
L.control.attribution({prefix:false}).addTo(m);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a target="_blank" href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(m);return m}
function mini10(){let el=document.querySelector('#mini10');if(!el||!pin10||!pinWard())return;smallMap10=map10(el,pin10,mode10==='weak'?15:17);if(accuracy10)L.circle(pin10,{radius:accuracy10,color:'#207459',weight:1}).addTo(smallMap10);L.circleMarker(pin10,{radius:7,color:'white',weight:3,fillColor:'#075b40',fillOpacity:1}).addTo(smallMap10)}
function adjust10(){
serial10++;if(['reading','waiting'].includes(mode10))location10(null,'unavailable');
modal8('Where is the issue?',`<p>Search for a ward, then tap the exact spot or drag the pin.</p><input type=search placeholder="Ward name or number" aria-label="Find ward" oninput="find10(this.value)"><div id=matches10></div><div id=edit10></div><p id=hint10 aria-live=polite></p><button class=secondary id=center10>Place pin at map centre</button><button class=primary id=accept10 disabled>Use this location</button>`);
const initial=pinWard()?pin10:null,m=editMap10=map10('edit10',initial||[12.975,77.59],initial?17:10,true);
let marker,point;const use=document.querySelector('#accept10'),hint=document.querySelector('#hint10');
function setPoint(ll){point=[ll.lat,ll.lng];let a=district10(point);use.disabled=!a;hint.textContent=a?wardText(a)+' · '+point.map(n=>n.toFixed(5)).join(', '):'Outside GBA. Select a spot inside a Bengaluru ward.';
if(marker)marker.setLatLng(ll);else{marker=L.marker(ll,{draggable:true,icon:L.divIcon({className:'pin10',iconSize:[23,23],iconAnchor:[11,11]})}).addTo(m);marker.on('dragend',()=>setPoint(marker.getLatLng()))}}
if(initial)setPoint(L.latLng(initial));else hint.textContent='Tap the map to place your pin.';
m.on('click',e=>setPoint(e.latlng));document.querySelector('#center10').onclick=()=>setPoint(m.getCenter());use.onclick=()=>{if(point&&district10(point)){close8();location10(point,'manual')}};
m.on('wardpick',e=>{if(marker)m.removeLayer(marker);point=marker=null;use.disabled=true;hint.textContent='Zoom in and tap the exact spot.';let a=areas[e.i];m.fitBounds([unproject(a.box),unproject(a.box.slice(2))]);document.querySelector('#matches10').innerHTML=''});
document.querySelector('#sheet8').addEventListener('close',()=>{m.remove();editMap10=null},{once:true})
}
function find10(q){q=q.trim().toLowerCase();let a=areas.filter(a=>(a.n+' '+a.kn+' '+a.c).toLowerCase().includes(q));document.querySelector('#matches10').innerHTML=!q?'':a.map(a=>`<button onclick="editMap10.fire('wardpick',{i:${a.id}})">${esc(a.n)} · ${esc(a.c)}</button>`).join('')||'No ward found. Try another name.'}
function block10(){
let a=pinWard(),labels={reading:['Reading photo location…',''],waiting:['Locating your phone…','You can place a pin instead.'],fresh:['Location needed','Use phone GPS if you’re still at the issue.'],missing:['No location in this photo','Pin where you took the photo. Use phone GPS only if you’re there now.'],denied:['Location permission denied','Place the pin yourself or enable location in your browser and retry.'],unavailable:['Couldn’t get a location','Try again or mark the spot on the map.'],weak:['Approximate location · ±'+accuracy10+' m','Check the pin before publishing.'],review:['Is this where you took the photo?','This pin shows your phone’s current location.'],outside:['Outside GBA coverage','Only locations in Bengaluru’s 369 mapped wards can be published. Check the pin if this looks wrong.']};
let msg=labels[mode10],ready=verified&&a;
return `<div class="card where10 ${ready?'':'alert10'}"><div class=row><div><b>${ready?wardText(a):msg?.[0]||'Check location'}</b><small>${ready?(mode10==='manual'?'Adjusted manually':mode10==='photo'?'Auto-detected · Photo GPS':'Auto-detected · Phone GPS · ±'+accuracy10+' m'):msg?.[1]||''}</small></div>${ready?'<button class=on onclick="adjust10()">Adjust</button>':''}</div>
${a?`<div id=mini10></div><small>${ready?'GBA · Bengaluru '+esc(a.c)+' City Corporation':wardText(a)} · ${pin10.map(v=>v.toFixed(5)).join(', ')}</small>`:''}
${!ready&&mode10!=='reading'?`<div class=row><button class=on onclick="adjust10()">${a?'Check pin':'Place pin'}</button>${!['outside','waiting','review'].includes(mode10)?'<button onclick="phone10()">Use phone GPS</button>':''}</div>`:''}</div>`
}
const descriptions10=['Walkable with care','Difficult to pass or needs a detour','Forced into traffic or immediate danger'],kdesc10=['ಎಚ್ಚರಿಕೆಯಿಂದ ನಡೆಯಬಹುದು','ಹಾದು ಹೋಗಲು ಕಷ್ಟ ಅಥವಾ ಸುತ್ತು ದಾರಿ ಬೇಕು','ರಸ್ತೆಗೆ ಇಳಿಯಬೇಕು ಅಥವಾ ತಕ್ಷಣದ ಅಪಾಯ'];
function confirmation10(top){
app.innerHTML=top+`<div class=row>${thumb()}<b>${bi(cats[cat],kn[cat])}</b><button onclick="go(1)">Edit</button></div>
${block10()}<fieldset class=impact10><legend>${lang?'ನಡೆಯಲು ಎಷ್ಟು ಕಷ್ಟ?':'How hard is it to pass?'}</legend>${sev.map((a,i)=>`<label><input type=radio name=severity value="${i}" ${level===i?'checked':''} onchange="level=${i};enable10()"><span><b>${lang?['ಸಣ್ಣ','ಮಧ್ಯಮ','ತುರ್ತು'][i]:a}</b> <small>${lang?a:['ಸಣ್ಣ','ಮಧ್ಯಮ','ತುರ್ತು'][i]}</small><small class=description10>${lang?kdesc10[i]:descriptions10[i]}</small></span></label>`).join('')}</fieldset>
<label>Note · ಟಿಪ್ಪಣಿ (optional)<textarea rows=1 maxlength=300 placeholder="What should others know?" oninput="note=this.value"></textarea></label><small>Your photo, pin and note will be public. This does not file a GBA complaint.</small><small id=why10 role=status></small>
<button id=publish10 class=primary onclick="if(level>=0&&verified&&pinWard())go(3)">${bi('Publish report','ವರದಿ ಪ್ರಕಟಿಸಿ')}</button>`;
app.querySelector('textarea').value=note;enable10();requestAnimationFrame(mini10)}
function enable10(){let why=document.querySelector('#why10');why.textContent=(!verified||!pinWard())?'Confirm the issue location to publish.':level<0?'Select the walking impact to publish.':'';document.querySelector('#publish10').disabled=!!why.textContent}
const reports=[
[1,1,52,52,'MG Road','Broken slabs near MG Road metro exit','Several loose slabs force pedestrians into the road near the station entrance.',2],
[2,0,73,30,'Church Street','Footpath blocked by parked bikes','Parked bikes leave no room for a wheelchair to pass.',1],
[3,2,32,61,'Kasturba Road','Faded zebra crossing','Road markings were difficult to see from the pavement.',1],
[0,0,82,72,'Brigade Road','Missing pavement at the junction','The path ends before the junction.',2],
[4,1,17,29,'Cubbon Park','Streetlight out by the park gate','The approach to the park is dark after sunset.',1],
[2,2,44,17,'Museum Road','Construction debris on the path','A pile of rubble blocked the walking route.',0],
[1,0,56,82,'Residency Road','Uneven kerb by the bus stop','A raised kerb makes boarding difficult.',1]
];
let chosen=0,filterCat=-1,status13=1;
function totals13(scope){let total=0,resolved=0;reports.forEach((r,i)=>{if((!ward&&!corp)||scope.includes(assigned[i])){total++;if(r[1]===2)resolved++}});return {total,resolved}}
function show13(n){status13=n;if(n===2&&when8==='3')when8='';refresh8();app.querySelector('[data-state="'+n+'"]')?.focus({preventScroll:true})}
function target13(i){let a=assigned[i];ward=a?.id??'';corp=a?.c??'';selected12=true;chosen=i;filterCat=-1;when8='';if(status13)status13=reports[i][1]===2?2:1}

const states=['Reported','Still there','Resolved','Partial'],symbols=['!','↻','✓','½'],badge=s=>`<span class="status t${s}">${states[s]}</span>`;
const town=`<svg viewBox="0 0 340 315" preserveAspectRatio="none" aria-label="Illustrative central Bengaluru street map"><defs><pattern id="blocks" width="52" height="43" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)"><rect width="52" height="43" fill="#faf9f3"/><rect width="48" height="39" rx="4" fill="#e6e3da"/><path d="M18 0v39M18 24h30" stroke="#f4f2eb" stroke-width="3"/></pattern></defs><rect width="340" height="315" fill="url(#blocks)"/><path fill="#b9dcb7" d="M0 0h95l20 81-40 70L0 181Z"/><path fill="#c8e2be" d="M0 230l73-31 22 74-89 42Z M220 4l61 30-15 24-62-30Z"/><path fill="none" stroke="#fffefa" stroke-width="11" d="M0 202L340 126M92 0l37 127 39 188M242 0l48 315M0 126L340 60M0 291l340-60M18 0l130 315M199 0l22 315"/><path stroke="#f6c777" stroke-width="7" d="M0 202L340 126M242 0l48 315"/><path d="M0 212l340-76" stroke="#79599b" stroke-width="3" stroke-dasharray="7 3"/><g font-family="system-ui" font-size="11" font-weight="600" fill="#435749" stroke="#fffdf5" stroke-width="3" paint-order="stroke"><text x="11" y="50">Cubbon Park</text><text transform="translate(141 104) rotate(-11)">Church Street</text><text transform="translate(193 155) rotate(-12)">MG Road</text><text transform="translate(219 277) rotate(-9)">Residency Rd</text><text transform="translate(303 154) rotate(81)">Brigade Rd</text><text x="38" y="226">Kasturba Rd</text></g><rect x="8" y="282" width="90" height="23" rx="7" fill="white"/><text x="17" y="297" font-size="11" fill="#45574e">Sample map</text></svg>`;
const slabs=`<svg viewBox="0 0 320 142" role=img aria-label="Illustration of cracked paving slabs beside a tree"><rect width="320" height="142" fill="#b5d3be"/><path fill="#758487" d="M192 24h128v118H174Z"/><path stroke="#faf5df" stroke-width="4" d="M236 39l14 15m18 18 38 38"/><path fill="#d5c8ae" d="M104 22h91l78 120H0Z"/><path stroke="#faf4de" stroke-width="8" d="M196 23l78 120"/><path stroke="#887f71" stroke-width="2" fill="none" d="M55 83h181M81 50h133M149 22l4 120M109 142l10-59 12-33"/><path fill="#554d42" d="M129 50l36 9-5 8 30 16-9 20 26 39h-19l-18-38 9-18-27-18 6-7Z"/><path fill="#746957" d="M30 0h35l-5 68 17 14H12l21-20Z"/><g fill="#387859"><circle cx="8" cy="6" r="47"/><circle cx="77" cy="1" r="32"/><circle cx="295" cy="1" r="37"/></g></svg>`;
const rowReport=i=>{let [c,s,,,streetName,title]=reports[i];return `<button class="card result" onclick="chosen=${i};go(5)"><div class=row><span>${cats[c]} · ${streetName}</span>${badge(s)}</div><small>${title}</small><small>${wardText(assigned[i])}</small><div style="color:#075f41;margin-top:7px">View report →</div></button>`};
let corp='',ward='',layer=false,imported=false;
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const project=([lon,lat])=>[(lon+180)/360,(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2];
function bounds(pts){let a=Infinity,b=Infinity,c=-Infinity,d=-Infinity;for(let [x,y] of pts){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}return [a,b,c,d]}
function area(c,n,polys,i){
let shape=polys.map(poly=>poly.map(r=>r.map(project))),box=bounds(shape.flat(2));
if(!c||!n||!box.every(Number.isFinite)||box[0]>=box[2]||box[1]>=box[3])throw Error('Missing ward geometry, name or corporation');
return {c,n,shape,box,id:String(i)}
}
const areas=[].map(([c,n,p,kn],i)=>({...area(c,n,p,i),kn}));
reports.push([0,0,0,0,'Hebbal','Footpath ends near the bus stop','Walking space ends before the stop.',1],[2,1,0,0,'Whitefield','Blocked walking route','Parked vehicles block the pavement.',1],[1,0,0,0,'Jayanagar','Broken paving stones','Loose stones near the crossing.',1],[3,2,0,0,'Rajajinagar','Crossing repainted','A resident reported fresh crossing markings.',0]);
const points=[[77.606,12.9755],[77.604,12.9744],[77.596,12.972],[77.607,12.97],[77.592,12.978],[77.604,12.971],[77.602,12.966],[77.591,13.04],[77.75,12.968],[77.584,12.9],[77.542,12.993]].map(project);
function inside([x,y],a){let [l,t,r,b]=a.box;if(x<l||x>r||y<t||y>b)return false;
return a.shape.some(poly=>{let hit=false;for(let ring of poly)for(let i=0,j=ring.length-1;i<ring.length;j=i++){let [u,v]=ring[i],[m,n]=ring[j];if((v>y)!=(n>y)&&x<(m-u)*(y-v)/(n-v)+u)hit=!hit}return hit})}
let assigned=points.map(p=>areas.find(a=>inside(p,a)));
const unproject=([x,y])=>[Math.atan(Math.sinh(Math.PI*(1-2*y)))*180/Math.PI,x*360-180];
let map8,view8,marks8,polys8,when8='',loc8,active8=[],page8=[],obs9=reports.map(()=>[]),photos9=[],draft9,filterTime=['Last 7 days','Last 30 days','Last 90 days','Over 30 days · uncleared'],age8=[47,4,35,105,62,28,14,8,3,52,96];
const dates8=age8.map(d=>Date.now()-d*86400000),originalState=reports.map(r=>r[1]),latest8=i=>obs9[i][0]?.date??(originalState[i]?dates8[i]+(age8[i]-2)*86400000:dates8[i]),code8=i=>i?'ND-20'+i:'018F1A2B-3C4D';
const days8=t=>Math.floor((Date.now()-t)/86400000),ago8=t=>days8(t)?days8(t)+'d ago':'Today',date8=t=>new Date(t).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const geo8=()=>areas.filter(a=>(!corp||a.c===corp)&&(!ward||ward===a.id));
function matching8(scope){return reports.map((r,i)=>i).filter(i=>(!corp&&!ward||scope.includes(assigned[i]))&&(filterCat<0||reports[i][0]===filterCat)&&(!status13||(reports[i][1]===2)===(status13===2))&&(!when8||(when8==='3'?days8(dates8[i])>30&&reports[i][1]!==2:days8(dates8[i])<[7,30,90][+when8])))}
function dispose8(){if(map8){view8=[map8.getCenter(),map8.getZoom()];map8.remove();map8=null}}
function clean8(){selected12=false;corp=ward=when8='';filterCat=-1;status13=1;view8=null;chosen=0}
function refresh8(fit=false){if(fit)selected12=false;cancel11();dispose8();if(fit)view8=null;draw()}
function clear8(){cancel11();dispose8();clean8();draw()}
function modal8(title,html){const d=document.querySelector('#sheet8');d.innerHTML=`<div class=row><h2 id=modTitle>${title}</h2><button aria-label="Close" onclick="close8()">✕</button></div>${html}`;if(!d.open)d.showModal();d.scrollTop=0}
function close8(){document.querySelector('#sheet8').close()}
function options8(arr,val,all){return '<option value="">'+all+'</option>'+arr.map(([id,text])=>`<option value="${esc(id)}" ${String(id)===String(val)?'selected':''}>${esc(text)}</option>`).join('')}
const index8=arr=>arr.map((a,i)=>[i,a]),corps8=[...new Set(areas.map(a=>a.c))].sort().map(c=>[c,c]);
function wards8(c,w){return options8(areas.filter(a=>!c||a.c===c).sort((a,b)=>a.n.localeCompare(b.n,'en',{numeric:true})).map(a=>[a.id,a.n+(c?'':' · '+a.c)]),w,'All wards')}
function filters8(){cancel11();update11();modal8('Filter reports',`<form class=fields onsubmit="event.preventDefault();apply8(this)"><label>City corporation<select name=city onchange="this.form.district.innerHTML=wards8(this.value,'')">${options8(corps8,corp,'All corporations')}</select></label><label>Ward<select name=district onchange="if(this.value)this.form.city.value=areas[+this.value].c">${wards8(corp,ward)}</select></label>${[['cat','Category',cats,filterCat],['time8','First reported',filterTime,when8]].map(([n,t,a,v])=>`<label>${t}<select name="${n}">${options8(index8(a),v,'All')}</select></label>`).join('')}<div class=row><button type=button onclick="close8();clear8()">Clear all</button><button style="width:64%" class=primary>Apply filters</button></div></form>`)}
function apply8(f){let fit=corp!==f.city.value||ward!==f.district.value;corp=f.city.value;ward=f.district.value;filterCat=f.cat.value===''?-1:+f.cat.value;when8=f.time8.value;if(when8==='3')status13=1;close8();refresh8(fit)}
function search8(){cancel11();update11();modal8('Find a place or report','<input type=search aria-label="Search map" placeholder="Ward, street, landmark or ID" oninput="results8(this.value)"><div id=results8></div><small>Search ward names in English or Kannada, and places mentioned in sample reports.</small>');document.querySelector('#sheet8 input').focus();results8('')}
function results8(q){const match=s=>s.toLowerCase().includes(q.trim().toLowerCase()),rows=[];
reports.forEach((r,i)=>{if(match([code8(i),r[4],r[5],r[6]].join(' ')))rows.push(`<button onclick="jump8(${i})">${r[4]} · ${cats[r[0]]}<small>${r[5]} · ${code8(i)}</small></button>`)});
areas.forEach(a=>{if(match(a.n+' '+a.kn+' '+a.c+' Ward '+a.n))rows.push(`<button onclick="choose8('${a.id}',true)">${esc(a.n)}<small>${esc(a.kn)} · ${esc(a.c)}</small></button>`)});
document.querySelector('#results8').innerHTML=rows.join('')||'<p>No match. Try a ward name or number.</p>'}
function jump8(i){close8();dispose8();target13(i);view8=[unproject(points[i]),17];draw()}
function choose8(id,search=false){if(search){close8();clean8()}corp=areas[+id].c;ward=id;refresh8(true)}
function chip8(s,fn){return s?`<button aria-label="Remove ${esc(s)}" onclick="${fn}">${esc(s)} ×</button>`:''}
function notice8(s){let t=document.querySelector('#notice8');if(t){t.textContent=s;clearTimeout(t.timer);t.timer=setTimeout(()=>t.textContent='',4500)}}
let selected12=false;let locating11=false,request11=0,why11='',myWard11='',old11=0;
function cancel11(){request11++;locating11=false;why11=''}
function locate8(){
const token=++request11;locating11=true;why11='';update11();
function fail(message){if(token!==request11)return;locating11=false;why11=message;update11()}
if(!navigator.geolocation)return fail('GPS unavailable. Search for your ward.');
navigator.geolocation.getCurrentPosition(({coords})=>{
if(token!==request11||step!==0)return;
const pt=[coords.latitude,coords.longitude],district=district10(pt);
if(!district)return fail('Outside Bengaluru’s mapped wards. Search by name.');
if(coords.accuracy>500)return fail('Location too broad. Search for your ward.');
dispose8();clean8();loc8=pt;myWard11=ward=district.id;corp=district.c;layer=true;locating11=false;why11='';draw()
},e=>fail(e.code===1?'Location off. Find your ward by name.':'Couldn’t locate you. Search or try again.'),{timeout:9500,maximumAge:60000,enableHighAccuracy:true})
}
function update11(){let el=document.querySelector('#context11');if(el)el.textContent=locating11?'Finding your ward…':why11||context11()}
function context11(){return ward?(ward===myWard11?'Your ward · ':'')+'Ward '+areas[+ward].n.split(' - ')[0]+' · '+corp+' Corporation':corp?'Bengaluru · '+geo8().length+' wards':'Search a ward or use your location'}
function report11(){cancel11();modal8(lang?'ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ':'Report an issue',`<div class=fields><p>Photograph the footpath. You’ll confirm the location before publishing.</p>${btn(bi(icon(6)+' Take a photo','ಫೋಟೋ ತೆಗೆಯಿರಿ'),'close8();camera.click()')}${btn(bi(icon(7)+' Use a saved photo','ಉಳಿಸಿದ ಫೋಟೋ ಬಳಸಿ'),'close8();gallery.click()','secondary')}<small>No login required · This demo keeps photos in this tab.</small></div>`)}
function original11(i){old11=i;ref.src=refs[i];ref.alt='Original '+names[i];document.querySelectorAll('#oldchoice button').forEach((b,n)=>b.classList.toggle('on',n===+!!i))}
function landing11(chips){
let place=ward?(lang?areas[+ward].kn:areas[+ward].n.split(' - ').slice(1).join(' - ')||areas[+ward].n):corp?'Bengaluru '+corp:'Bengaluru';
let {total,resolved}=totals13(geo8());
return `<div class=maphead><div class=row><b class=brand><span class=mark>${icon(8)}</span>Namma ದಾರಿ</b><button class=on onclick="lang=!lang;refresh8()">${lang?'English':'ಕನ್ನಡ'}</button></div>
<div class=summary11 aria-live=polite><h1><strong>${total}</strong> <span>${lang?'ವರದಿಗಳು':(total===1?'report':'reports')+' in'} <b>${esc(place)}</b></span></h1><div class=sub13><b>${resolved} ${lang?'ಪರಿಹರಿಸಲಾಗಿದೆ':'resolved'}</b><small id=context11>${esc(locating11?'Finding your ward…':why11||context11())}</small></div></div>
<div class=row><button class=searchLaunch onclick="search8()">⌕  ${lang?'ವಾರ್ಡ್ ಹುಡುಕಿ':'Search ward or place'}</button><button class=filterLaunch onclick="filters8()">Filters${chips?' · '+(chips.match(/<button/g)||[]).length:''}</button></div>
${chips?'<div class=chips>'+chips+'</div>':''}
<div class=row><button role=switch aria-checked="${layer}" class=wardSwitch onclick="layer=!layer;this.setAttribute('aria-checked',layer);paint8()"><i></i>Ward boundaries</button><button onclick="locate8()" style="color:#075e45">◎ My ward</button><button onclick="clear8()">Reset</button></div></div>`}
function publicMap(){
let scope=geo8();active8=matching8(scope);if(!active8.includes(chosen)){selected12=false;if(active8.length)chosen=active8[0]}
let chips=chip8(cats[filterCat],'filterCat=-1;refresh8()')+chip8(filterTime[when8],"when8='';refresh8()");
app.innerHTML=`${landing11(chips)}
<div class=bar13 role=group aria-label="Report status">${['All','Unresolved','Resolved'].map((t,i)=>`<button data-state="${i}" aria-pressed="${status13===i}" onclick="show13(${i})">${t}</button>`).join('')}</div><div class=mapBody><div id=canvas8 aria-label="Public map of Bengaluru"></div><button class=loc onclick="key12()">Map key</button><div id=notice8 role=status></div></div>
<div class=mapfoot><div id=card8 aria-live=polite></div>${btn(icon(6)+(lang?'ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ':'Report an issue'),'report11()')}</div>`;
requestAnimationFrame(()=>{if(step!==0||map8||!document.querySelector('#canvas8'))return;
let m=map8=L.map('canvas8',{zoomSnap:.1,maxZoom:19,minZoom:9,attributionControl:false,preferCanvas:true});L.control.attribution({prefix:false}).addTo(m);
let tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(m);
tiles.once('tileerror',()=>notice8('Some street tiles are unavailable. Check your connection.'));
marks8=L.layerGroup().addTo(m);polys8=L.layerGroup().addTo(m);
if(view8)m.setView(...view8);else m.fitBounds(scope.flatMap(a=>[unproject(a.box),unproject(a.box.slice(2))]),{padding:[17,17]});
if(loc8&&myWard11===ward)L.circleMarker(loc8,{radius:7,color:'white',fillColor:'#175ccc',fillOpacity:1}).addTo(m);
m.on('dragstart',()=>{if(locating11){cancel11();update11()}});m.on('moveend',paint8);paint8();
})}
function paint8(){
let m=map8;if(!m)return;marks8.clearLayers();polys8.clearLayers();let viewport=m.getBounds();page8=active8.filter(i=>viewport.contains(unproject(points[i])));if(!page8.includes(chosen))selected12=false;
let groups=[];for(let i of page8){let p=m.latLngToContainerPoint(unproject(points[i])),g=groups.find(g=>g.p.distanceTo(p)<39);if(g)g.items.push(i);else groups.push({p,items:[i]})}
let labels=[];if(layer)for(let a of geo8()){
let bb=L.latLngBounds(unproject(a.box),unproject(a.box.slice(2)));if(!bb.intersects(viewport))continue;
let poly=L.polygon(a.shape.map(p=>p.map(r=>r.map(unproject))),{color:'#106b4d',weight:ward?2.6:1.3,fillOpacity:ward?.1:.035}).addTo(polys8);
poly.on('click',()=>{if(!ward)choose8(a.id)});let center=bb.getCenter(),pt=m.latLngToContainerPoint(center),name=a.n.split(' - ').pop(),w=3*name.length+8;
if(viewport.contains(center)&&(ward||m.getZoom()>12)&&!groups.some(g=>g.p.distanceTo(pt)<34)&&!labels.some(([p,r])=>Math.abs(p.x-pt.x)<w+r&&Math.abs(p.y-pt.y)<20)){labels.push([pt,w]);L.tooltip({permanent:true,className:'wlabel',direction:'center',opacity:1}).setLatLng(center).setContent(esc(name)).addTo(polys8)}
else poly.bindTooltip(esc(a.n+' · '+a.kn),{sticky:true})}
for(let {items:g} of groups){let i=g.includes(chosen)?chosen:g[0],multi=g.length>1,s=reports[i][1],title=multi?'Zoom to '+g.length+' reports':reports[i][4]+' · '+states[s];let marker=L.marker(unproject(points[g[0]]),{title,alt:title,icon:L.divIcon({className:'dot8 '+(multi?'cluster':'k'+s)+(selected12&&g.includes(chosen)?' picked':''),html:multi?g.length:symbols[s],iconSize:multi?[36,36]:[32,32]})}).addTo(marks8);marker.getElement().setAttribute('aria-label',title);
marker.on('click',()=>{if(multi&&m.getZoom()<19)m.fitBounds(g.map(j=>unproject(points[j])),{padding:[48,48],maxZoom:19});else{selected12=true;chosen=multi?g[(g.indexOf(chosen)+1)%g.length]:i;paint8()}})}
let slot=document.querySelector('#card8'),r=reports[chosen];
if(selected12&&page8.includes(chosen)){
slot.innerHTML=`<div class=compact12><button onclick="go(5)" class=read12><b>${cats[r[0]]} · ${r[4]}</b><span>${badge(r[1])} View report</span></button><button aria-label="Dismiss report" onclick="selected12=false;paint8()">×</button></div>`;
}else{
let empty=!active8.length,filtered=totals13(geo8()).total>0||filterCat>=0||when8!=='';
let title=lang?'ನಿಮ್ಮ ಬಡಾವಣೆಯನ್ನು ನಡೆಗೆ ಸುಗಮಗೊಳಿಸಿ':'Make your neighbourhood easier to walk.';
let body=lang?'ಕಾಲ್ದಾರಿಯ ಸಮಸ್ಯೆಯನ್ನು ಫೋಟೋ ಮೂಲಕ ವರದಿ ಮಾಡಿ.':'Spot a barrier? Add a photo so neighbours can see it too.';
if(empty&&!filtered){title='Be the first to report here.';body='A photo of a blocked or broken footpath helps others spot the problem.'}
if(!page8.length&&(!empty||filtered)){title=empty?'No matching reports.':'No reports in this view.';body=empty?'<button onclick="filterCat=-1;when8=String();show13(0)">Show all reports here</button>':'<button onclick="refresh8(true)">Show reports on map</button>'}
slot.innerHTML=`<div class=invite12><b>${title}</b><small>${body}</small></div>`
}}
function key12(){modal8('Map key',`<div class="key guide12">${['Reported','Still there','Resolved','Partially fixed'].map((v,i)=>`<span><i class="s${i}">${symbols[i]}</i>${v}</span>`).join('')}</div><p>Resolved means a resident reported the issue cleared. Partially fixed issues remain unresolved. Tap a number to zoom in or a single marker to open its report.</p>`)}

function wardText(a){return a?'Ward '+esc(a.n)+' · '+esc(a.c):'Outside mapped wards'}
function accountability(){
const district=step===5?assigned[chosen]:pinWard();
const group=(label,sub,roles)=>`<details class="roles"><summary><span>${label}<small>${sub}</small></span></summary><dl>${roles.map(([title,description])=>`<dt>${title}</dt><dd>${description}</dd>`).join('')}</dl></details>`;
return `<section class="owners" aria-label="Public accountability">
<div class=lead><div class=row><div><div class=eyebrow>ENGINEERING · WARD LEVEL</div><h2>Ward Engineer</h2></div><span class=pinbadge>${icon(8)}</span></div><div>Assistant Engineer or Junior Engineer</div><p>Officer name pending verification</p><small>${wardText(district)}<br>Road ownership and officer details need verification.</small></div>
${group('Engineering','Subdivision, division and zone',[
['Assistant Executive Engineer','Subdivision · Local remit unverified'],
['Executive Engineer','Division · Officer name unverified'],
['Chief Engineer','Zone · Officer name unverified'],
['Scope','These are engineering roles to check for this street. Reporting lines vary by corporation.']])}
${group('Administration','City corporation and GBA',[
['Assistant Revenue Officer','May help monitor footpath encroachments where local orders apply.'],
['Joint Commissioner','Zone · Jurisdiction unverified'],
['Additional Commissioner (Development)','City corporation · Officer name unverified'],
['City Corporation Commissioner','Responsible for maintaining streets controlled by the corporation.'],
['GBA Chief Commissioner','M. Maheshwar Rao · Can issue directions and decide matters involving streets across corporations.'],
['GBA Chairperson','Chief Minister of Karnataka']])}
${group('Elected representatives','Councillor, mayor, MLA and MP',[
['Ward councillor','Municipal elections pending'],
['Mayor and Deputy Mayor','Awaiting the new council’s vote'],
['Constituency examples','The following names illustrate the design. Their constituencies have not been matched to this pin.'],
['MLA · Rizwan Arshad','Shivajinagar · Assembly 162'],
['MP · P. C. Mohan','Bangalore Central · Lok Sabha']])}
</section>`}
function history9(i){
let a=[{date:dates8[i],status:0,note:reports[i][6],sample:i===0}];
if(originalState[i])a.unshift({date:dates8[i]+(age8[i]-2)*86400000,status:originalState[i],later:i===0,note:originalState[i]===2?'A resident reported the issue cleared.':'A resident reported the issue still present.'});
return [...obs9[i],...a]}
function evidence9(h){return h.photo?`<img alt="Resident follow-up" src="${h.photo}">`:h.sample?slabs:h.later?slabs.replace('</svg>','<path fill="#273b3355" d="M0 0h50L170 142H0Z"/><path stroke="#493825" stroke-width="3" d="M174 105l-26 12-8 21"/></svg>'):''}
function enlarge9(n){modal8('Observation evidence','<div class=zoom9>'+evidence9(history9(chosen)[n])+'</div>')}
function observe9(){modal8('What did you see?',`<form class=fields onsubmit="event.preventDefault();add9(this)"><small>${reports[chosen][4]} · ${wardText(assigned[chosen])}</small><label>Current condition<select required name=condition><option value="">Choose one</option><option value=1>Still there</option><option value=3>Partially fixed</option><option value=2>Cleared</option></select></label><label>Recent photo<input name=proof required type=file accept="image/*" onchange="check9(this)"></label><img hidden id=preview9 style="max-height:140px;max-width:100%" alt="Selected evidence"><label>Note (optional)<textarea name=comment maxlength=300 rows=2 placeholder="What has changed?"></textarea></label><small>In the live app your photo and note would be public. This demo keeps them in this tab.</small><button class=primary disabled id=save9>Add observation</button></form>`)}
function check9(input){let p=document.querySelector('#preview9'),b=document.querySelector('#save9');b.disabled=true;p.hidden=true;input.setCustomValidity('');if(!input.files.length)return;p.onload=()=>{b.disabled=false;p.hidden=false};p.onerror=()=>{input.setCustomValidity('Please choose a readable image.');input.reportValidity()};p.src=URL.createObjectURL(input.files[0])}
function add9(f){let status=+f.condition.value;obs9[chosen].unshift({status,date:Date.now(),note:f.comment.value.trim(),photo:document.querySelector('#preview9').src});reports[chosen][1]=status;if(status13)status13=status===2?2:1;if(status===2&&when8==='3')when8='';close8();draw();app.scrollTop=0;window.scrollTo(0,0)}
function url9(){return location.href.split('#')[0]+'#report-'+code8(chosen)}
async function copy9(b){try{await navigator.clipboard.writeText(url9());b.textContent='Link copied ✓'}catch{prompt('Copy this preview link',url9())}}
function share9(){modal8('Share report',`<div class=fields><b>${reports[chosen][5]}</b><small>${wardText(assigned[chosen])} · ${code8(chosen)}</small><small>This preview link works where this prototype is available. Local observations and photos stay in this tab.</small>${navigator.share?btn('Share via…','native9()'):''}${btn('Copy preview link','copy9(this)','secondary')}${btn('Copy report ID','copyCode(this)','secondary')}</div>`)}
async function native9(){try{await navigator.share({title:'Namma Daari',text:reports[chosen][5],url:url9()})}catch(e){if(e.name!=='AbortError')prompt('Copy preview link',url9())}}
function reportPage(){
let [c,s,,,road,title,desc,l]=reports[chosen],h=history9(chosen),t=h[0],age=days8(dates8[chosen]);
app.innerHTML=`<div class=row><button onclick="go(4)">← Map</button><small>${code8(chosen)}</small><button class=on onclick="share9()">Share ↗</button></div><div class=row><small>${cats[c]} · ${sev[l]} severity</small>${badge(s)}</div><h2>${title}</h2><b>${road} · ${wardText(assigned[chosen])}</b>
<div class=age9><b>${age} days since first report</b><small>Last observed ${ago8(t.date).toLowerCase()} · ${h.length} observation${h.length===1?'':'s'}</small><small>${s===2?'Cleared according to a resident. No independent confirmation.':s===0?'Original report only. Current condition unknown.':'Latest condition reported by a resident.'}</small></div>
${evidence9(h.at(-1))&&evidence9(t)&&h.length>1?`<div class=pair9><button onclick="enlarge9(${h.length-1})">${evidence9(h.at(-1))}<small>Original · ${ago8(h.at(-1).date)}</small></button><button onclick="enlarge9(0)">${evidence9(t)}<small>Latest · ${ago8(t.date)}</small></button></div><small>${t.photo?'Sample illustration and local photo':'Sample illustrations'} · Tap to enlarge</small>`:t.photo?`<button class=evidence onclick="enlarge9(0)">${evidence9(t)}<small>Latest photo · Tap to enlarge</small></button>`:''}<p>${desc}</p>
${btn(bi('+ Add observation','ಮಾಹಿತಿ ಸೇರಿಸಿ'),'observe9()')}
${accountability()}
<div class=log9><h2>${bi('Community observations','ಸಮುದಾಯದ ಗಮನಿಕೆಗಳು')}</h2>
${h.map((o,n)=>`<article class=item9><div class=row><b>${n===h.length-1?'First report':states[o.status]}</b><small>${date8(o.date)}</small></div>${o.note?'<p>'+esc(o.note)+'</p>':''}${evidence9(o)?`<button aria-label="Enlarge evidence" onclick="enlarge9(${n})">${evidence9(o)}</button>`:''}<small>${o.photo?'Resident photo · Local preview':o.sample||o.later?'Illustration · Sample report':'Sample entry · No photo available'}</small></article>`).join('')}</div>
<details class=card><summary>Sources and scope</summary><p><a href="https://updates.bbmpgov.in/v1/api/file/835746023571-City%20Corp%20Contact%20Details.pdf" target="_blank" rel="noopener">Corporation directory · Dec 2025</a> · <a href="https://nammaward.in/wardpulse/bengaluru-central-sets-engineer-duties-for-roads-and-footpaths-from-september-1" target="_blank" rel="noopener">Bengaluru Central ward duties</a> · <a href="https://www.newindianexpress.com/cities/bengaluru/2026/Apr/29/bengaluru-east-city-corporation-braces-for-flood-management" target="_blank" rel="noopener">Bengaluru East subdivision example</a></p><p>Municipal roles, sections 9, 77, 103 and 197–199 of the <a href="https://indiacode.gov.in/server/api/core/bitstreams/fddb33e7-b5e3-40b5-9ff1-d274de327607/content" target="_blank" rel="noopener">Greater Bengaluru Governance Act</a>.</p><p><a target="_blank" rel="noopener" href="https://kla.kar.nic.in/assembly/member/16thWhosWho.pdf#page=345">Karnataka Assembly</a> · <a href="https://sansad.in/ls/members/biography/4321" target="_blank" rel="noopener">Lok Sabha</a> · <a href="https://indianexpress.com/article/cities/bangalore/gba-civic-polls-february-22-march-12-supreme-court-11010340/" target="_blank" rel="noopener">Election update</a></p><small><a href="https://english.varthabharati.in/karnataka/gba-recovers-422-crore-in-pending-property-tax-dues-from-over-35-lakh-cases-in-bengaluru-2300689" target="_blank" rel="noopener">GBA Chief Commissioner · Dec 2026</a><br>Sample reports and observations. No agency has received these reports.</small></details>
${btn('Show on map','showPin9()','secondary')}`}
function showPin9(){selected12=true;if(!matching8(geo8()).includes(chosen))target13(chosen);view8=[unproject(points[chosen]),17];go(4)}
function route9(){let i=reports.findIndex((r,i)=>location.hash==='#report-'+code8(i));if(i>=0){target13(i);view8=[unproject(points[i]),16];go(5)}else if(location.hash==='#map'){go(0);locate8()}}
async function copyCode(b){let code=chosen===0?'018F1A2B-3C4D':'ND-20'+chosen;try{await navigator.clipboard.writeText(code);b.textContent='Copied ✓'}catch{prompt('Copy report ID',code)}}
function draw(){
if(smallMap10){smallMap10.remove();smallMap10=null}
document.querySelector('#scenarios').innerHTML=step===2&&!photo?`<label id=scenarioBar>Preview location<select aria-label="Preview location" onchange="demo10(this.value);draw()">${Object.entries(scenarios10).map(([k,t])=>`<option value="${k}" ${scenario10===k?'selected':''}>${t}</option>`).join('')}</select></label>`:'';

app.classList.toggle('civic',step>=4);
if(step===0)publicMap();if(step===5)reportPage();

app.classList.toggle("confirm",step===2);app.classList.toggle("geoApp",step===0);document.querySelector('#oldchoice').innerHTML=step===0?'<button onclick="original11(0)">Original home</button><button onclick="original11(4)">Original map</button>':'';
ref.src=refs[step];ref.alt='Original '+names[step];document.querySelector('nav').innerHTML=names.map((n,i)=>i===4?'':`<button class="${step===i?'on':''}" onclick="if(${i}===3&&(!verified||level<0)&&photo){go(2)}else go(${i})">${i===5?5:i+1} ${i===0?'Home + Map':n}</button>`).join('');if(step===0)original11(old11);
let top=`<div class=row><button aria-label="Back" onclick="go(${step-1})">← Back</button><span class=eyebrow>STEP ${step} OF 2</span></div>`;
if(step===1)app.innerHTML=top+`<div class="row card">${thumb()}<b>${photo?'Photo ready':'Sample image'}</b><button onclick="report11()">Change</button></div><h2>${bi('What’s the issue?','ಏನು ಸಮಸ್ಯೆ?')}</h2><div class=grid>${cats.map((c,i)=>`<button class="card ${cat===i?'chosen':''}" aria-pressed="${cat===i}" onclick="cat=${i};draw()"><div class=row>${icon(i)}${cat===i?'✓':''}</div>${bi(c,kn[i])}</button>`).join('')}</div><small>Choose the main issue. You can add details next.</small><div class=push>${btn(bi('Continue →','ಮುಂದುವರಿಸಿ'),'go(2)','primary',cat<0)}</div>`;
if(step===2)confirmation10(top);
if(step===3){app.innerHTML=`<div class=row><b class=brand>Namma ದಾರಿ</b><span class=eyebrow>DEMO RECEIPT</span></div>`+(detail?`<button onclick="detail=false;draw()">← Back to receipt</button><h2>${cats[cat]} · ${place()}</h2>${photo?'<img style="max-height:175px;object-fit:contain" src="'+photo+'" alt="Report photo">':street}<div id=mini10></div><b>${sev[level]||"Moderate"} · ${id}</b><p id=message style="overflow-wrap:anywhere"></p><div class=banner><b>Citizen report · Just now</b><br>This preview shows how your observation would appear publicly.</div>${accountability()}`:`<div class="center push"><span style="display:inline-block;background:#d9f3df;color:#086346;font-size:46px;width:80px;line-height:80px;border-radius:50%">✓</span></div><h2 class=center>${bi('Report published','ವರದಿ ಪ್ರಕಟಿಸಲಾಗಿದೆ')}</h2><p class=center>Thank you for helping make Bengaluru a walkable city.</p><div class=card><div class=row>${thumb()}<b>${cats[cat]} · ${place()}<em>${sev[level]||"Moderate"} severity</em></b></div><hr style="border:1px solid #e6eee8"><div class=row><b>${id}</b><button class=on onclick="copyID(this)">Copy ID</button></div></div><div class=banner><b>A public record</b><br>Namma Daari documents street conditions and identifies the responsible offices. Publishing here does not file a GBA complaint.</div><div class=push>${btn(bi('View my report →','ನನ್ನ ವರದಿ ನೋಡಿ'),'detail=true;draw();app.scrollTop=0')}</div>`)+btn('Report another','resetFlow();report11()','secondary')+btn('Back to neighbourhood map','go(0)','on');if(detail){document.getElementById('message').textContent=note;requestAnimationFrame(mini10)}}
}
async function copyID(b){try{await navigator.clipboard.writeText(id);b.textContent='Copied ✓'}catch{prompt('Copy report ID',id)}}
resetFlow();if(location.hash==="#confirm")go(2);else if(location.hash.startsWith('#report-'))route9();else locate8();window.addEventListener('hashchange',route9)