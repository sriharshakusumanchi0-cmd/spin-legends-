const $=id=>document.getElementById(id),PI=Math.PI;
/* ---------- data ---------- */
const BEYS=[
{n:'Grand Ketos',role:'DEFENSE',body:0xaab2c4,acc:0x4658d0,face:0x1fa3d8,wheel:0x3a3228,tip:0xc02020,lobes:3,emo:'\u{1F988}',m:1.25,atk:.9,def:1.25,dr:1.7,ac:22,sp:'Bulwark Pulse: shockwave knocks rival away'},
{n:'L-Drago Destructor',role:'BALANCE',body:0x3b3d4a,acc:0xc01830,face:0x1a2a8a,wheel:0x23236e,tip:0x2a2a8a,lobes:3,emo:'\u{1F981}',m:1,atk:1.05,def:1,dr:1.8,ac:26,sp:'Vortex Drain: pulls rival in and steals spin'},
{n:'Meteo L-Drago',role:'ATTACK',body:0xe6e8f0,acc:0xa01030,face:0x1a46c8,wheel:0x1a2a8a,tip:0x1a2a8a,lobes:4,emo:'\u{1F409}',m:.85,atk:1.25,def:.8,dr:2,ac:30,sp:'Meteor Rush: faster, harder hits for 2.5s'}];
const STS=[{n:'Classic Arena',R:9,k:1,pk:[0,PI],pw:.2,vo:9,col:0x3a6cff},{n:'Extreme Arena',R:9.5,k:1.5,pk:[0,PI/2,PI,PI*1.5],pw:.17,vo:7,col:0xff3a4a},{n:'Energy Arena',R:8.6,k:1.15,pk:[PI/3,PI,PI*5/3],pw:.2,vo:8,col:0x3affb0}];
const RC=1.2,H=(r,S)=>.05*S.k*r*r;
let sets={snd:1,hq:1},prof={n:'Blader'+(100+Math.random()*899|0),w:0,l:0,b:0};
try{Object.assign(prof,JSON.parse(localStorage.getItem('sl_p')||'{}'));Object.assign(sets,JSON.parse(localStorage.getItem('sl_s')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('sl_p',JSON.stringify(prof));localStorage.setItem('sl_s',JSON.stringify(sets))}catch(e){}};
/* ---------- three setup ---------- */
const rd=new THREE.WebGLRenderer({canvas:$('cv'),antialias:true});rd.toneMapping=THREE.ACESFilmicToneMapping;rd.toneMappingExposure=1.15;rd.shadowMap.enabled=true;rd.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x070a18);scene.fog=new THREE.Fog(0x070a18,90,220);
const cam=new THREE.PerspectiveCamera(40,1,.5,200);
function rs(){rd.setPixelRatio(sets.hq?Math.min(devicePixelRatio,2):1);rd.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener('resize',rs);rs();
scene.add(new THREE.AmbientLight(0x8890c0,.9));
const dl=new THREE.DirectionalLight(0xfff2dd,2.2);dl.position.set(7,18,9);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);Object.assign(dl.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:50});dl.shadow.bias=-.0005;scene.add(dl);const hl=new THREE.PointLight(0xffa040,0,22);scene.add(hl);const sp1=new THREE.SpotLight(0x5599ff,120,60,.6,.6);sp1.position.set(-14,16,-6);scene.add(sp1);const sp2=new THREE.SpotLight(0xff5577,120,60,.6,.6);sp2.position.set(14,16,6);scene.add(sp2);
const pl1=new THREE.PointLight(0x4cf,40,30);pl1.position.set(-6,6,-4);scene.add(pl1);
const pl2=new THREE.PointLight(0xf35,40,30);pl2.position.set(6,6,4);scene.add(pl2);
const env=(()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#cfe');g.addColorStop(.5,'#345');g.addColorStop(1,'#112');x.fillStyle=g;x.fillRect(0,0,256,128);x.fillStyle='#fff';x.fillRect(30,20,50,8);x.fillRect(160,30,70,6);const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;return t})();
scene.environment=env;
const M=(c,m=.95,r=.25)=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r,envMapIntensity:1.2});
/* ---------- bey model ---------- */
const MP=(c,m=.95,r=.2,cc=.7)=>new THREE.MeshPhysicalMaterial({color:c,metalness:m,roughness:r,clearcoat:cc,clearcoatRoughness:.12,envMapIntensity:1.7});
const EM=(c,i=1.2)=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i,metalness:.3,roughness:.4});
function mk(t){const d=BEYS[t],g=new THREE.Group(),b=new THREE.Group();g.add(b);
const Z=[{sw:.85,n:3,rim:1,teeth:12,spk:0,claw:0,h:.34},{sw:.55,n:3,rim:0,teeth:6,spk:6,claw:0,h:.4},{sw:.4,n:4,rim:1,teeth:3,spk:0,claw:1,h:.32}][t];
const put=(m,x=0,y=0,z=0)=>{m.position.set(x,y,z);b.add(m);return m};
put(new THREE.Mesh(new THREE.LatheGeometry([[.12,0],[.72,0],[.82,.1],[.87,.2],[.8,Z.h],[.5,Z.h+.07],[.28,Z.h+.04],[.12,Z.h-.04]].map(q=>new THREE.Vector2(q[0],q[1])),56),MP(d.body)),0,.05,0);
const T=[1.18*Math.cos(Z.sw),1.18*Math.sin(Z.sw)],sh=new THREE.Shape();sh.moveTo(.4,-.14);sh.quadraticCurveTo(.95,-.28,T[0],T[1]);sh.quadraticCurveTo(.78,.3,.4,.2);sh.closePath();
const bg=new THREE.ExtrudeGeometry(sh,{depth:.26,bevelEnabled:true,bevelSize:.025,bevelThickness:.03,bevelSegments:2});
for(let i=0;i<Z.n;i++){const q=new THREE.Group();q.rotation.y=i*2*PI/Z.n;
const l=new THREE.Mesh(bg,MP(d.acc,.85,.22));l.rotation.x=-PI/2;l.position.y=.1;q.add(l);
const l2=new THREE.Mesh(bg,MP(d.body,1,.12));l2.rotation.x=-PI/2;l2.position.y=.03;l2.scale.set(1.03,1.03,.4);q.add(l2);
if(Z.claw){const cg=new THREE.Group();cg.position.set(T[0],.3,-T[1]);cg.rotation.y=Z.sw;const c=new THREE.Mesh(new THREE.ConeGeometry(.12,.45,10),MP(0xe86a1a,.7,.25));c.rotation.z=-PI/2;cg.add(c);q.add(cg)}
b.add(q)}
for(let i=0;i<Z.spk;i++){const q=new THREE.Group();q.rotation.y=i*2*PI/Z.spk+PI/Z.spk;const c=new THREE.Mesh(new THREE.ConeGeometry(.09,.4,8),MP(0xd8dce8,1,.1));c.rotation.z=-PI/2;c.position.set(.95,.22,0);q.add(c);b.add(q)}
if(Z.rim){const r=new THREE.Mesh(new THREE.TorusGeometry(.82,.075,12,56),MP(d.body,1,.1));r.rotation.x=PI/2;put(r,0,.2,0)}
const inl=new THREE.Mesh(new THREE.TorusGeometry(.56,.035,8,48),EM(d.acc,.9));inl.rotation.x=PI/2;put(inl,0,Z.h+.08,0);
put(new THREE.Mesh(new THREE.CylinderGeometry(.55,.6,.16,32),MP(d.wheel,.8,.35)),0,-.06,0);
for(let i=0;i<Z.teeth;i++){const q=new THREE.Group(),big=t==2;q.rotation.y=i*2*PI/Z.teeth;const m=new THREE.Mesh(new THREE.BoxGeometry(big?.55:.2,.12,big?.2:.14),MP(t==0?0x15130f:0x2a3ad0,.8,.3));m.position.set(big?.7:.62,-.08,0);q.add(m);b.add(q)}
const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d'),c='#'+d.face.toString(16).padStart(6,'0'),gr=x.createRadialGradient(128,128,10,128,128,128);gr.addColorStop(0,'#fff');gr.addColorStop(.4,c);gr.addColorStop(1,'#000');x.fillStyle=gr;x.fillRect(0,0,256,256);x.font='150px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(d.emo,128,138);
put(new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,.14,6),[MP(d.face,.9,.15),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(cv),metalness:.4,roughness:.3}),MP(d.face)]),0,.47,0);
const fr=new THREE.Mesh(new THREE.TorusGeometry(.36,.035,8,6),MP(0xe8ecf4,1,.1));fr.rotation.x=PI/2;put(fr,0,.5,0);
const tp=new THREE.Mesh(new THREE.ConeGeometry(.2,.42,16),MP(d.tip,.6,.25));tp.rotation.x=PI;put(tp,0,-.3,0);
g.traverse(o=>{if(o.isMesh)o.castShadow=true});
const gl=new THREE.Mesh(new THREE.CircleGeometry(1.3,40),new THREE.MeshBasicMaterial({color:d.acc,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));gl.rotation.x=-PI/2;gl.position.y=-.55;g.add(gl);
g.userData={b};g.scale.setScalar(1.25);return g}
/* ---------- stadiums ---------- */
const stad=STS.map(S=>{const g=new THREE.Group(),pts=[],hw=H(S.R,S);
for(let r=0;r<=S.R+.3;r+=.3)pts.push(new THREE.Vector2(r,H(r,S)));pts.push(new THREE.Vector2(S.R+.6,hw+.5),new THREE.Vector2(S.R+1.3,hw+.55));
const bowl=new THREE.Mesh(new THREE.LatheGeometry(pts,96),new THREE.MeshPhysicalMaterial({color:0x232c4a,metalness:.9,roughness:.28,clearcoat:.8,envMapIntensity:1.5,side:THREE.DoubleSide}));bowl.receiveShadow=true;g.add(bowl);
for(const f of[.2,.4,.6,.8]){const r=S.R*f,t=new THREE.Mesh(new THREE.TorusGeometry(r,.05,8,96),EM(S.col,.8));t.rotation.x=PI/2;t.position.y=H(r,S)+.03;g.add(t)}
for(let i=0;i<3;i++){const sp=new THREE.Mesh(new THREE.BoxGeometry(S.R*.5,.03,.14),EM(S.col,.6));sp.rotation.y=i*PI/3;sp.position.y=.05;g.add(sp)}
const cd=new THREE.Mesh(new THREE.CircleGeometry(2,40),new THREE.MeshBasicMaterial({color:S.col,transparent:true,opacity:S===STS[2]?.4:.15}));cd.rotation.x=-PI/2;cd.position.y=.04;g.add(cd);
const n=S.pk.length;
for(let i=0;i<n;i++){const a0=S.pk[i]+S.pw,a1=S.pk[(i+1)%n]-S.pw+(i==n-1?2*PI:0);
const ge=new THREE.TorusGeometry(S.R+.45,.5,14,48,a1-a0);ge.rotateZ(a0);const w=new THREE.Mesh(ge,MP(0x2b3558,.95,.25));w.rotation.x=PI/2;w.position.y=hw+.5;w.castShadow=true;g.add(w);
const ge2=new THREE.TorusGeometry(S.R+.45,.1,8,48,a1-a0);ge2.rotateZ(a0);const rl=new THREE.Mesh(ge2,EM(S.col,1.5));rl.rotation.x=PI/2;rl.position.y=hw+1;g.add(rl);
const pk=new THREE.Mesh(new THREE.BoxGeometry(1.6,.5,S.pw*2*S.R),new THREE.MeshBasicMaterial({color:0x020204}));pk.position.set(Math.cos(S.pk[i])*(S.R+.9),hw+.1,Math.sin(S.pk[i])*(S.R+.9));pk.rotation.y=-S.pk[i];g.add(pk);
const pr=new THREE.Mesh(new THREE.BoxGeometry(.15,.15,S.pw*2*S.R+.3),EM(0xff2233,1.6));pr.position.set(Math.cos(S.pk[i])*(S.R+.3),hw+.4,Math.sin(S.pk[i])*(S.R+.3));pr.rotation.y=-S.pk[i];g.add(pr)}
const pf=new THREE.Mesh(new THREE.CylinderGeometry(S.R+5,S.R+5.6,1,72),MP(0x10142a,.9,.4));pf.position.y=-.9;pf.receiveShadow=true;g.add(pf);
const ne=new THREE.Mesh(new THREE.TorusGeometry(S.R+5.2,.08,8,96),EM(S.col,1.6));ne.rotation.x=PI/2;ne.position.y=-.4;g.add(ne);
for(let i=0;i<6;i++){const a=i*PI/3+.5,c=new THREE.Mesh(new THREE.BoxGeometry(.8,3.2,.8),MP(0x1a2040,.9,.3)),tp=new THREE.Mesh(new THREE.BoxGeometry(.5,.2,.5),EM(S.col,2));c.position.set(Math.cos(a)*(S.R+3.6),1,Math.sin(a)*(S.R+3.6));tp.position.set(c.position.x,2.7,c.position.z);g.add(c,tp)}
g.visible=false;scene.add(g);return g});
function dmgText(x,y,z,t,c){const v=new THREE.Vector3(x,y,z).project(cam);if(v.z>1)return;const e=document.createElement('div');e.className='dn';e.textContent=t;e.style.cssText=`left:${(v.x+1)/2*innerWidth}px;top:${(1-v.y)/2*innerHeight}px;color:${c}`;document.body.appendChild(e);setTimeout(()=>e.remove(),900)}
function hurt(i){const b=$('h'+i).parentNode;b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),180);if(i==me){const f=$('fl');f.style.opacity=.55;setTimeout(()=>f.style.opacity=0,120)}}
const pip=n=>'<span class="pp">'+'\u25CF'.repeat(n)+'\u25CB'.repeat(2-n)+'</span>';
/* ---------- fx ---------- */
const NP=160,pg=new THREE.BufferGeometry(),pp=new Float32Array(NP*3).fill(-99),pv=new Float32Array(NP*3),pl=new Float32Array(NP);
pg.setAttribute('position',new THREE.BufferAttribute(pp,3));const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xffd070,size:.22,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));pts.frustumCulled=false;scene.add(pts);let pi=0;
function spark(x,y,z,n,sp=6){for(let k=0;k<n;k++){const i=pi++%NP,a=Math.random()*2*PI;pp.set([x,y,z],i*3);pv.set([Math.cos(a)*sp*Math.random(),Math.random()*sp*.8,Math.sin(a)*sp*Math.random()],i*3);pl[i]=.6}}
const rings=[];function ring(x,y,z,c,sz=6){const m=new THREE.Mesh(new THREE.RingGeometry(.8,1,40),new THREE.MeshBasicMaterial({color:c,transparent:true,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(x,y+.2,z);m.userData={t:0,sz};scene.add(m);rings.push(m)}
function fxStep(dt){hl.intensity*=Math.pow(.0005,dt);for(let i=0;i<NP;i++)if(pl[i]>0){pl[i]-=dt;pv[i*3+1]-=14*dt;for(let k=0;k<3;k++)pp[i*3+k]+=pv[i*3+k]*dt;if(pl[i]<=0)pp[i*3+1]=-99}pg.attributes.position.needsUpdate=true;
for(let i=rings.length-1;i>=0;i--){const m=rings[i];m.userData.t+=dt*2.2;m.scale.setScalar(1+m.userData.t*m.userData.sz);m.material.opacity=Math.max(0,1-m.userData.t);if(m.userData.t>=1){scene.remove(m);m.geometry.dispose();m.material.dispose();rings.splice(i,1)}}}
let AC;function snd(f,d,t='sine',v=.15,s=0){if(!sets.snd)return;try{AC=AC||new AudioContext();const T=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=t;o.frequency.setValueAtTime(f,T);if(s)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+s),T+d);g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.001,T+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(T+d)}catch(e){}}
let shake=0,zm=0,zs=0;
function fx(e){const S=cfg?STS[cfg.st]:STS[0],y=(x,z)=>H(Math.min(Math.hypot(x,z),S.R),S)+.5;
switch(e[0]){case'h':spark(e[1],y(e[1],e[2]),e[2],10+e[3]*2,4+e[3]);snd(220+e[3]*20,.14,'square',.18,-120);snd(90,.2,'sawtooth',.2,-40);if(e[3]>6)zm=1;shake=Math.min(.9,.15+e[3]*.07);hl.position.set(e[1],4,e[2]);hl.intensity=60+e[3]*12;view.forEach(v=>v.hv=Math.max(v.hv||0,e[3]*.6));ring(e[1],y(e[1],e[2]),e[2],0xffc060,2+e[3]*.25);if(e[4]>0){dmgText(e[1],y(e[1],e[2])+1,e[2],'-'+Math.round(e[4]),e[5]==me?'#ff4a3a':'#ffd36a');hurt(e[5]);if(view[e[5]])view[e[5]].fl=1}break;
case'd':ring(e[1],y(e[1],e[2]),e[2],0xff5a3a,3.5);spark(e[1],y(e[1],e[2]),e[2],14,7);snd(300,.22,'sawtooth',.1,500);break;case's':ring(e[2],y(e[2],e[3]),e[3],[0x4cf,0xf46,0xfb3][e[1]],e[1]==0?7:5);snd(120,.5,'sawtooth',.2,500);shake=.5;break;
case'c':snd(520,.15,'square',.12);break;case'g':view.forEach(v=>{if(v.x!==undefined){ring(v.x,y(v.x,v.z),v.z,0x66ccff,5);spark(v.x,y(v.x,v.z),v.z,25,8)}});shake=.5;snd(900,.5,'square',.15,300);break;case'w':snd(300,.8,'triangle',.2,-200);shake=.6;break;case'm':dmgText(e[1],y(e[1],e[2])+1,e[2],'MISS -4','#9ab');snd(160,.2,'triangle',.1,-80);break;case'x':spark(e[1],y(e[1],e[2]),e[2],70,13);ring(e[1],y(e[1],e[2]),e[2],0xff3030,9);dmgText(e[1],y(e[1],e[2])+1.5,e[2],'KNOCKOUT!','#ff4a3a');shake=1.1;zm=1;snd(70,.9,'sawtooth',.3,-30);break;case'k':snd(100,.3,'sawtooth',.1,-50)}}
/* ---------- state ---------- */
let mode='menu',cfg=null,sim=null,me=0,isHost=false,bot=false,room=null,peerG=null,code='',lob=null,colI=prof.b|0,bm=[],view=[{},{}],tgt=null,pkt=null,rmH=0,rmG=0,doneRep=0,t0=0,netT=0,sendT=0;
const IN={a:0,d:0,s:0},J={x:0,y:0},K={l:0,r:0,u:0,d:0};let netIn={x:0,z:0,a:0,d:0,s:0},showM=null;
const scr=id=>{document.querySelectorAll('.scr').forEach(e=>e.hidden=e.id!=id);};
function go(id){mode=id=='menu'||id=='col'||id=='mp'||id=='set'?'menu':mode;scr(id);setShow()}
function setShow(){if(showM){scene.remove(showM);showM=null}const col=!$('col').hidden;if(mode!=='menu'&&!col)return;showM=mk(col?colI:prof.b);scene.add(showM);stad.forEach((s,i)=>s.visible=i==0)}
/* ---------- menu ---------- */
function upProf(){$('nm').value=prof.n;$('prof').innerHTML='';$('prof').textContent=`Wins ${prof.w} | Losses ${prof.l} | Bey: ${BEYS[prof.b].n}`}
$('nm').oninput=e=>{prof.n=e.target.value.slice(0,12)||'Blader';save()};
document.querySelectorAll('.back').forEach(b=>b.onclick=()=>{upProf();go('menu')});
$('bMp').onclick=()=>{$('mpm').textContent='';$('jbox').style.display='none';go('mp')};$('bJr').onclick=()=>{const b=$('jbox'),o=b.style.display=='flex';b.style.display=o?'none':'flex';if(!o)$('jc').focus()};$('bCol').onclick=()=>{go('col');colUI()};$('bSet').onclick=()=>{go('set');setUI()};
function colUI(){const d=BEYS[colI];$('cn').textContent=d.n+' \u2022 '+d.role;$('cs').innerHTML=`<small>Mass ${d.m} | Attack ${d.atk} | Defense ${d.def} | Speed ${d.ac}<br>${d.sp}</small>`;$('cu').textContent=prof.b==colI?'SELECTED':'USE THIS';setShow()}
$('cp').onclick=()=>{colI=(colI+2)%3;colUI()};$('cx').onclick=()=>{colI=(colI+1)%3;colUI()};$('cu').onclick=()=>{prof.b=colI;save();colUI()};
function setUI(){$('sSnd').textContent='SOUND: '+(sets.snd?'ON':'OFF');$('sHq').textContent='GRAPHICS: '+(sets.hq?'HIGH':'LOW (faster)')}
$('sSnd').onclick=()=>{sets.snd^=1;save();setUI()};$('sHq').onclick=()=>{sets.hq^=1;save();setUI();rs()};
/* ---------- networking / lobby ---------- */
const TOP=['hello','pick','inp','rm','lob','start','st','bye'];
async function connect(c){const r=window.claude&&await claude.use('room');if(!r)throw 0;room=await r.join('SL'+c);code=c;
room.on('hello',m=>{if(m.isMe||!isHost)return;if(!peerG||peerG==m.peer){peerG=m.peer;lob.gn=String(m.data.n).slice(0,12);lob.gb=m.data.b|0;sendLob()}});
room.on('pick',m=>{if(m.isMe||!isHost||m.peer!=peerG)return;lob.gb=m.data.b|0;sendLob()});
room.on('inp',m=>{if(m.isMe||!isHost||m.peer!=peerG)return;const d=m.data;netIn={x:+d.x||0,z:+d.z||0,a:d.a|0,d:d.d|0,s:d.s|0}});
room.on('rm',m=>{if(m.isMe||!isHost||m.peer!=peerG)return;rmG=1;tryRm()});
room.on('lob',m=>{if(m.isMe||isHost)return;lob=m.data;if(mode!=='game')lobUI(),scr('lobby'),clearInterval(hi)});
room.on('start',m=>{if(m.isMe||isHost)return;beginMatch(m.data)});
room.on('st',m=>{if(m.isMe||isHost)return;gotPkt(m.data)});
room.on('bye',m=>{if(m.isMe)return;if(isHost){peerG=null;lob.gn=null;if(mode=='game')quit('Opponent left');else{sendLob()}}else quit('Host left the room')})}
let hi;const em=(t,d)=>{room&&room.emit(t,d).catch(()=>{})};
$('bCr').onclick=async()=>{const c=Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random()*24|0]).join('');try{isHost=true;me=0;bot=false;peerG=null;lob={hn:prof.n,hb:prof.b,gn:null,gb:prof.b,st:0};await connect(c);lobUI();scr('lobby')}catch(e){$('mpm').textContent='Multiplayer room not available here (viewer must be signed in).'}};
$('bJn').onclick=async()=>{const c=$('jc').value.trim().toUpperCase();if(c.length<3)return;try{isHost=false;me=1;bot=false;await connect(c);$('mpm').textContent='Joining...';let n=0;const hl=()=>{em('hello',{n:prof.n,b:prof.b});if(++n>12){clearInterval(hi);$('mpm').textContent='Room not found or host offline.'}};clearInterval(hi);hi=setInterval(hl,1200);hl()}catch(e){$('mpm').textContent='Multiplayer room not available here (viewer must be signed in).'}};
$('bBot').onclick=()=>{isHost=true;bot=true;me=0;room=null;beginMatch({st:0,b:[prof.b,(prof.b+1+(Math.random()*2|0))%3],n:[prof.n,'BOT'],bt:1})};
function sendLob(){lobUI();em('lob',lob)}
function lobUI(){$('code').textContent=code;$('ppl').textContent=`${lob.hn} (host): ${BEYS[lob.hb].n}   VS   ${lob.gn?lob.gn+': '+BEYS[lob.gb].n:'waiting for opponent...'}`;
$('pick').innerHTML='';BEYS.forEach((d,i)=>{const b=document.createElement('button');b.className='card'+((isHost?lob.hb:lob.gb)==i?' on':'');b.textContent=d.n;b.onclick=()=>{if(isHost){lob.hb=i;sendLob()}else{lob.gb=i;em('pick',{b:i});lobUI()}prof.b=i;save()};$('pick').appendChild(b)});
$('stp').innerHTML='';STS.forEach((s,i)=>{const b=document.createElement('button');b.className='card'+(lob.st==i?' on':'');b.textContent=s.n;b.disabled=!isHost;b.onclick=()=>{lob.st=i;sendLob()};$('stp').appendChild(b)});
$('bStart').hidden=!isHost;$('bStart').disabled=!lob.gn}
$('bStart').onclick=()=>{const c={st:lob.st,b:[lob.hb,lob.gb],n:[lob.hn,lob.gn]};em('start',c);beginMatch(c)};
$('bLeave').onclick=()=>quit();
function quit(m){em('bye');try{room&&room.leave&&room.leave()}catch(e){}room=null;mode='menu';sim=null;clearInterval(hi);clearBeys();$('hud').hidden=true;upProf();go('menu');if(m){go('mp');$('mpm').textContent=m}}
$('lv').onclick=()=>quit();$('bMenu').onclick=()=>quit();
$('bRm').onclick=()=>{$('bRm').textContent='WAITING...';if(isHost){rmH=1;tryRm()}else em('rm')};
function tryRm(){if(rmH&&(rmG||bot)){const c=cfg;em('start',c);beginMatch(c)}}
/* ---------- match setup ---------- */
function clearBeys(){bm.forEach(b=>scene.remove(b));bm=[]}
function beginMatch(c){cfg=c;mode='game';scr('none');$('hud').hidden=false;$('end').hidden=true;$('bRm').textContent='REMATCH';rmH=rmG=0;doneRep=0;clearInterval(hi);
if(showM){scene.remove(showM);showM=null}stad.forEach((s,i)=>s.visible=i==c.st);clearBeys();bm=[mk(c.b[0]),mk(c.b[1])];bm.forEach(b=>scene.add(b));
$('n0').textContent=c.n[0];$('n1').textContent=c.n[1];$('bS').classList.remove('rdy');
view=[{x:0,z:3.6,sp:100,hp:100,spec:0,fy:0,ang:0},{x:0,z:-3.6,sp:100,hp:100,spec:0,fy:0,ang:0}];tgt=null;pkt=null;
if(isHost){sim={ph:'cd',t:3.4,cn:4,sc:[0,0],r:1,ev:[],msg:'',over:0,B:null};round()}
cam.position.set(0,14,18);t0=0}
function round(){const o=sim.B;sim.B=[0,1].map(i=>({t:cfg.b[i],x:0,z:i?-3.6:3.6,vx:i?2.5:-2.5,vz:0,sp:100,hp:100,hit:0,br:0,dash:0,dc:0,spec:25,ru:0,fy:0,out:0,la:o?o[i].la:0,ls:o?o[i].ls:0}));sim.ph='cd';sim.t=3.4;sim.cn=4;sim.msg='ROUND '+sim.r;sim.ev.push(['k'])}
/* ---------- input ---------- */
function myIn(){const y=0,c=Math.cos(y),s=Math.sin(y),jx=J.x+K.r-K.l,jy=J.y+K.u-K.d;return{x:c*jx-s*jy,z:-s*jx-c*jy,a:IN.a,d:IN.d,s:IN.s}}
const jy=$('joy');let jid=null;function mv(e){const r=jy.getBoundingClientRect();let dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);const m=r.width*.4,l=Math.hypot(dx,dy);if(l>m){dx*=m/l;dy*=m/l}J.x=dx/m;J.y=-dy/m;$('knob').style.transform=`translate(${dx}px,${dy}px)`}
jy.onpointerdown=e=>{jid=e.pointerId;jy.setPointerCapture(jid);mv(e)};jy.onpointermove=e=>{if(e.pointerId==jid)mv(e)};
const jup=e=>{if(e.pointerId==jid){jid=null;J.x=J.y=0;$('knob').style.transform=''}};jy.onpointerup=jy.onpointercancel=jup;
$('bA').onpointerdown=()=>IN.a++;$('bS').onpointerdown=()=>IN.s++;$('bD').onpointerdown=()=>IN.d=1;$('bD').onpointerup=$('bD').onpointerleave=$('bD').onpointercancel=()=>IN.d=0;
const KM={KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d'};
addEventListener('keydown',e=>{if(mode!=='game'||e.repeat)return;if(KM[e.code])K[KM[e.code]]=1;else if(e.code=='Space'||e.code=='KeyJ')IN.a++;else if(e.code=='ShiftLeft'||e.code=='ShiftRight'||e.code=='KeyK')IN.d=1;else if(e.code=='KeyL'||e.code=='KeyE')IN.s++;else return;e.preventDefault()});
addEventListener('keyup',e=>{if(KM[e.code])K[KM[e.code]]=0;if(e.code=='ShiftLeft'||e.code=='ShiftRight'||e.code=='KeyK')IN.d=0});
/* ---------- host simulation ---------- */
const ad=(a,b)=>{let d=a-b;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;return d};
const mass=b=>BEYS[b.t].m*(b.br?2.4:1),atkM=b=>BEYS[b.t].atk*(b.dash>0?1.4:1)*(b.ru>0?1.6:1),defM=b=>BEYS[b.t].def*(b.br?2:1);
function special(b,o){const d=BEYS[b.t],dx=o.x-b.x,dz=o.z-b.z,l=Math.hypot(dx,dz)||1;b.spec=0;b.sp-=10;sim.ev.push(['s',b.t,b.x,b.z]);const hit=(h,s)=>{o.hp-=h;o.sp-=s;sim.ev.push(['h',r2(o.x),r2(o.z),8,h,sim.B.indexOf(o)])};
if(b.t==0&&l<5.5){o.vx+=dx/l*18;o.vz+=dz/l*18;hit(14,10)}
else if(b.t==1&&l<6.5){o.vx-=dx/l*10;o.vz-=dz/l*10;hit(8,10);b.sp=Math.min(100,b.sp+8)}
else if(b.t==2)b.ru=2.5}
function act(b,o,opp){if(b.out)return;if(o.a>b.la){b.la=o.a;if(b.dc<=0&&b.sp>6){let x=o.x,z=o.z,l=Math.hypot(x,z);if(l<.2){x=opp.x-b.x;z=opp.z-b.z;l=Math.hypot(x,z)||1}b.vx=x/l*17;b.vz=z/l*17;b.dash=.35;b.dc=1.8;b.sp-=3;b.hit=0;sim.ev.push(['d',b.x,b.z])}}
b.br=o.d?1:0;if(o.s>b.ls){b.ls=o.s;if(b.spec>=100)special(b,opp)}}
function move(b,o,dt,S){const d=BEYS[b.t];let x=0,z=0;if(!b.out&&sim.ph=='play'){x=o.x;z=o.z;const l=Math.hypot(x,z);if(l>1){x/=l;z/=l}}
const ac=d.ac*(b.br?.45:1)*(b.ru>0?1.6:1);b.vx+=(x*ac-S.k*2.4*b.x)*dt;b.vz+=(z*ac-S.k*2.4*b.z)*dt;const f=Math.exp(-.55*dt);b.vx*=f;b.vz*=f;const cu=.3*(b.sp/100),ox=b.vx;b.vx+=-b.vz*cu*dt;b.vz+=ox*cu*dt;
const mx=b.dash>0?21:12*(b.ru>0?1.4:1),s=Math.hypot(b.vx,b.vz);if(s>mx&&!b.out){b.vx*=mx/s;b.vz*=mx/s}
b.x+=b.vx*dt;b.z+=b.vz*dt;if(sim.ph=='play'||b.out!=='spin'){}
const wd=b.dash>0;b.dash=Math.max(0,b.dash-dt);if(wd&&b.dash==0&&!b.hit&&!b.out&&sim.ph=='play'){b.sp-=4;sim.ev.push(['m',r2(b.x),r2(b.z)])}b.dc=Math.max(0,b.dc-dt);b.ru=Math.max(0,b.ru-dt);
if(!b.out){b.sp-=(d.dr+(b.br?3:0)+s*.12)*dt;b.spec=Math.min(100,b.spec+2.5*dt+(S===STS[2]&&Math.hypot(b.x,b.z)<2?9*dt:0))}
else if(b.out!=='spin'&&b.out!=='ko')b.fy+=9*dt}
function bounds(b,S){if(b.out)return;const r=Math.hypot(b.x,b.z);if(r<=S.R)return;const a=Math.atan2(b.z,b.x),nx=b.x/r,nz=b.z/r,rv=b.vx*nx+b.vz*nz;
if(S.pk.some(p=>Math.abs(ad(a,p))<S.pw)){if(r>S.R+.3){b.out='pocket';sim.ev.push(['k'])}return}
if(rv>S.vo){b.out='ring';return}
if(rv>0){b.vx-=1.6*rv*nx;b.vz-=1.6*rv*nz;if(rv>2.5){const q=rv/6,hd=q*q*4;b.sp-=rv*.25+q*q*2;b.hp-=hd;sim.ev.push(['h',r2(b.x),r2(b.z),Math.min(10,rv*.6),Math.round(hd),sim.B.indexOf(b)])}}b.x=nx*S.R;b.z=nz*S.R}
function collide(){const[A,B]=sim.B;if(A.out||B.out)return;const dx=B.x-A.x,dz=B.z-A.z,d=Math.hypot(dx,dz);if(d>=RC*2||d<1e-4)return;const nx=dx/d,nz=dz/d,mA=mass(A),mB=mass(B),vn=(B.vx-A.vx)*nx+(B.vz-A.vz)*nz,ov=RC*2-d;
A.x-=nx*ov*mB/(mA+mB);A.z-=nz*ov*mB/(mA+mB);B.x+=nx*ov*mA/(mA+mB);B.z+=nz*ov*mA/(mA+mB);
if(vn<0){const sA=A.vx*nx+A.vz*nz,sB=-(B.vx*nx+B.vz*nz),j=-1.9*vn/(1/mA+1/mB);A.vx-=j*nx/mA;A.vz-=j*nz/mA;B.vx+=j*nx/mB;B.vz+=j*nz/mB;const cl=-vn,sa=Math.max(0,sA),sb=Math.max(0,sB),tt=sa+sb||1,mx=(A.x+B.x)/2,mz=(A.z+B.z)/2;[[A,B,sa],[B,A,sb]].forEach(([hi,lo,s])=>{const f=s/tt;if(f<.08)return;const dm=cl*.7*atkM(hi)/defM(lo)*f,hd=cl*.9*atkM(hi)/defM(lo)*f;lo.sp-=dm+(lo.br?1.5*f:0);lo.hp-=hd;if(hi.dash>0)hi.hit=1;hi.spec=Math.min(100,hi.spec+dm*1.2);lo.spec=Math.min(100,lo.spec+dm*.6);sim.ev.push(['h',r2(mx),r2(mz),Math.min(10,cl),Math.round(hd),sim.B.indexOf(lo)])})}}
let ba=0,bs=0;function botIn(){const[A,B]=sim.B;let dx=A.x-B.x,dz=A.z-B.z,d=Math.hypot(dx,dz)||1,x=dx/d,z=dz/d;const r=Math.hypot(B.x,B.z);if(r>6){x=-B.x/r;z=-B.z/r}
if(d<4.5&&B.dc<=0&&Math.random()<.025&&r<6)ba++;if(B.spec>=100&&Math.random()<.04)bs++;return{x:x*.85,z:z*.85,a:ba,d:A.dash>0&&d<3.5?1:0,s:bs}}
const RT={ring:'RING OUT',pocket:'POCKET FINISH',spin:'SPIN FINISH',ko:'KNOCKOUT'};
function step(dt){const s=sim,S=STS[cfg.st],B=s.B;
if(s.ph=='cd'){s.t-=dt;const n=Math.ceil(s.t);if(n!==s.cn&&n>=1&&n<=3){s.cn=n;s.ev.push(['c',n]);s.msg=String(n)}if(s.t<=0){s.ph='play';s.t=0;s.msg='LET IT RIP!';s.ev.push(['g'])}B.forEach(b=>{b.x=b.x;});return}
const I=[myIn(),bot?botIn():netIn];
if(s.ph=='play'){s.t+=dt;if(s.t>1)s.msg='';act(B[0],I[0],B[1]);act(B[1],I[1],B[0])}
B.forEach((b,i)=>move(b,I[i],dt,S));if(s.ph=='play'){collide();B.forEach(b=>bounds(b,S));B.forEach(b=>{if(!b.out&&b.hp<=0){b.hp=0;b.out='ko';sim.ev.push(['x',r2(b.x),r2(b.z)])}else if(!b.out&&b.sp<=0){b.sp=0;b.out='spin'}});
const L=B.map(b=>!!b.out);if(L[0]||L[1]){let w=L[0]&&L[1]?(B[0].sp+B[0].hp>=B[1].sp+B[1].hp?0:1):(L[0]?1:0);const lo=B[1-w];s.sc[w]++;s.ph='end';s.t=3.2;s.msg=cfg.n[w]+' WINS - '+RT[lo.out];s.w=w;s.rs=lo.out;s.ev.push(['w']);if(s.sc[w]>=2)s.over=1}}
else if(s.ph=='end'){s.t-=dt;if(s.t<=0){if(s.over){s.ph='over'}else{s.r++;round()}}}}
/* ---------- packets ---------- */
const r2=v=>Math.round(v*100)/100;
function mkPkt(){const s=sim;return{p:s.ph,t:r2(s.t),r:s.r,sc:s.sc,m:s.msg,o:s.over,w:s.w,e:s.ev,b:s.B.map(b=>[r2(b.x),r2(b.z),r2(b.vx),r2(b.vz),r2(b.sp),b.br,b.dash>0?1:0,Math.round(b.spec),b.ru>0?1:0,r2(b.fy),b.out?1:0,b.dc>0?1:0,r2(b.hp)])}}
function gotPkt(p){pkt=p;p.e.forEach(fx);const f=p.b.map(a=>({x:a[0],z:a[1],vx:a[2],vz:a[3],sp:a[4],br:a[5],da:a[6],spec:a[7],ru:a[8],fy:a[9],out:a[10],dc:a[11],hp:a[12]}));if(!tgt){tgt=f;view=f.map(o=>({...o,ang:0}))}else tgt=f}
/* ---------- render loop ---------- */
let last=performance.now(),acc=0;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;t0+=dt;
if(mode=='game'){const S=STS[cfg.st];let P;
if(isHost&&sim){acc+=dt;while(acc>=1/60){step(1/60);acc-=1/60}sendT+=dt;if(sendT>=.066){sendT=0;P=mkPkt();if(room)em('st',P);sim.ev.forEach(fx);sim.ev.length=0}
sim.B.forEach((b,i)=>Object.assign(view[i],{x:b.x,z:b.z,vx:b.vx,vz:b.vz,sp:b.sp,hp:b.hp,br:b.br,da:b.dash>0,spec:b.spec,ru:b.ru,fy:b.fy,out:b.out,dc:b.dc}));P={p:sim.ph,t:sim.t,r:sim.r,sc:sim.sc,m:sim.msg,o:sim.over,w:sim.w,rs:sim.rs}}
else if(!isHost&&tgt){P=pkt;view.forEach((v,i)=>{const t=tgt[i],k=1-Math.exp(-16*dt);for(const f of['x','z','sp','hp','fy','vx','vz'])v[f]+=(t[f]-v[f])*k;v.br=t.br;v.da=t.da;v.spec=t.spec;v.ru=t.ru;v.out=t.out;v.dc=t.dc});sendT+=dt;if(sendT>.066){sendT=0;em('inp',myIn())}}
if(P){hud(P);if(P.p=='over'&&!doneRep)finish(P)}
const ph0=P?P.p:'',tt0=P?P.t:0;
view.forEach((v,i)=>{const g=bm[i];if(!g||v.x===undefined)return;const r=Math.hypot(v.x,v.z),rc=Math.min(r,S.R),cd=ph0=='cd',u=Math.min(1,Math.max(0,tt0/.9)),lift=cd?2.8*u*u:0,y=H(rc,S)+.62-(v.fy||0)+lift+(v.hop||0);
g.position.set(v.x,y,v.z);const rate=(cd?4+20*(1-tt0/3.4):((v.sp||0)/100)*14+4)*(v.hp<=0?.25:1);v.ang=(v.ang||0)+rate*dt;g.userData.b.rotation.y=v.ang;
const spd=Math.hypot(v.vx||0,v.vz||0),wob=(v.sp<18?(18-v.sp)/18*.5:0)+(cd?.1:0)+(v.da?.15:0)+(v.hp<=0?.6:v.hp<30?.05:0);
g.rotation.x=Math.sin(t0*9+i)*wob+(v.vz||0)*.02-Math.atan(.1*S.k*v.z*(r>S.R?S.R/r:1))*(cd?0:1);g.rotation.z=Math.cos(t0*9+i)*wob-(v.vx||0)*.02+Math.atan(.1*S.k*v.x*(r>S.R?S.R/r:1))*(cd?0:1);
v.fl=Math.max(0,(v.fl||0)-dt*5);g.scale.setScalar(1.25*(v.da?1.12:1)*(v.ru>0?1.06:1)*(1+v.fl*.12));g.children[1].visible=!v.out;g.children[1].material.opacity=.25+.3*Math.min(1,spd/10)+(v.ru>0?.3:0)+(v.da?.3:0)+v.fl*.5;if(v.hp<35&&!v.out&&Math.random()<.12)spark(v.x,y,v.z,1,3);
if(v.hv){v.hop=(v.hop||0)+v.hv*dt;v.hv-=22*dt;if(v.hop<=0){v.hop=0;v.hv=0}}
if(!v.out&&P&&P.p=='play'){if(spd>6&&Math.random()<.5)spark(v.x,y-.5,v.z,1,2.5);if(r>S.R-.6&&spd>2)spark(v.x,y-.5,v.z,2,4)}
if(cd&&Math.random()<.7)spark(v.x+Math.cos(t0*12+i*3)*1.5,y-.3,v.z+Math.sin(t0*12+i*3)*1.5,1,1.5)})
{const Rv=S.R+1.8,th=Math.tan(cam.fov*PI/360),dist=Rv/(th*Math.min(1,cam.aspect))*1.12;zs+=(zm-zs)*Math.min(1,dt*6);zm=Math.max(0,zm-dt*1.4);shake*=Math.pow(.02,dt);const sx=(Math.random()-.5)*shake*.6,sz=(Math.random()-.5)*shake*.6;cam.up.set(0,0,-1);cam.position.set(sx,dist*(1-.13*zs),sz);cam.lookAt(sx,0,sz)}}
else{const S=STS[0];if(showM){showM.position.set(0,H(0,S)+.5,0);showM.userData.b.rotation.y=t0*6;showM.rotation.z=Math.sin(t0*3)*.05}cam.up.set(0,1,0);cam.position.set(Math.sin(t0*.3)*9,6,Math.cos(t0*.3)*9);cam.lookAt(0,.2,0)}
fxStep(dt);rd.render(scene,cam)}
function hud(P){for(const i of[0,1]){$('h'+i).style.width=Math.max(0,view[i].hp)+'%';$('k'+i).style.width=Math.max(0,view[i].sp)+'%'}$('e0').style.width=view[0].spec+'%';$('e1').style.width=view[1].spec+'%';
$('sc').innerHTML=pip(P.sc[0])+'<b>ROUND '+P.r+'</b>'+pip(P.sc[1]);const mg=$('msg');if(mg.textContent!==(P.m||'')){mg.textContent=P.m||'';mg.classList.remove('pop');void mg.offsetWidth;mg.classList.add('pop')}const v=view[me];$('bS').classList.toggle('rdy',v.spec>=100);$('bS').style.setProperty('--p',Math.min(100,v.spec)+'%');$('bA').classList.toggle('cd',!!v.dc);$('bD').classList.toggle('hold',!!v.br);for(const i of[0,1]){$('h'+i).parentNode.classList.toggle('low',view[i].hp<30);$('k'+i).parentNode.classList.toggle('low',view[i].sp<25);$('v'+i).textContent='HP '+Math.max(0,Math.round(view[i].hp))}}
function finish(P){doneRep=1;const w=P.w==me;if(w)prof.w++;else prof.l++;save();$('et').textContent=w?'VICTORY':'DEFEAT';$('er').textContent=P.m;$('es').textContent=`${cfg.n[0]} ${P.sc[0]} - ${P.sc[1]} ${cfg.n[1]}`;setTimeout(()=>{if(mode=='game')$('end').hidden=false},400)}
upProf();go('menu');requestAnimationFrame(frame);
