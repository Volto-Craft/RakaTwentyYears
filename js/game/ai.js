// ---------- AI ----------
function path(a,b){const q=[[a]],s={[a]:1};while(q.length){const p=q.shift(),l=p[p.length-1];if(l==b)return p;for(const c of CN){const n=c[0]==l?c[1]:c[1]==l?c[0]:0;if(n&&n!='B'&&!s[n]){s[n]=1;q.push([...p,n])}}}return[a]}
function goTo(room,fx,fz){if(room=='B')room='E';const p=path(rmAt(C.x,C.z),room),o=[];for(let i=1;i<p.length;i++){const a=ctr(p[i-1]),b=ctr(p[i]);o.push([(a[0]+b[0])/2,(a[1]+b[1])/2]);if(i<p.length-1||fx==null)o.push(b)}if(fx!=null)o.push([fx,fz]);else if(p.length==1)o.push(ctr(room));C.pts=o}
function noise(x,z,r){if(C.st=='chase'||C.stun>0||rmAt(x,z)=='B')return;if(Math.hypot(C.x-x,C.z-z)<r){C.st='investigate';goTo(rmAt(x,z),x,z);C.w=0}}
function decide(){const p=S.p,d=Math.hypot(C.x-p.x,C.z-p.z),sp=(k.ShiftLeft||tRun)&&S.st>5&&(mv.x||mv.y||k.KeyW||k.KeyA||k.KeyS||k.KeyD),cr=k.ControlLeft||tCr,rg=(sp?14:cr?4.5:9)*(LT?1.25:1),safe=rmAt(p.x,p.z)=='B',seen=!safe&&((rmAt(C.x,C.z)==rmAt(p.x,p.z)&&d<rg)||d<2.5);
if(C.st!='chase'&&C.st!='flee'&&seen&&C.stun<=0){C.st='chase';C.lost=0;sub('It has seen you. Run, or break line of sight.');tone(55,1.2,'triangle',.4)}
if(C.st=='chase'&&safe){C.st='search';C.w=0;goTo('E');sub("The child's room is safe. It waits outside.")}
else if(C.st=='chase'){if(seen)C.lost=0;else C.lost+=.25;goTo(rmAt(p.x,p.z),p.x,p.z);if(C.lost>4){C.st='search';C.w=0;goTo(rmAt(p.x,p.z))}}
else if(C.st=='investigate'&&!C.pts.length){C.w+=.25;if(C.w>3){C.st='search';C.w=0;goTo(pick(Object.keys(RM)))}}
else if(C.st=='flee'&&!C.pts.length){C.st='search';C.w=0}
else if(C.st=='search'&&!C.pts.length){C.w+=.25;if(C.w>5)C.st='patrol'}
else if(C.st=='patrol'&&!C.pts.length){C.w+=.25;if(C.w>2){C.w=0;goTo(pick(Object.keys(RM)))}}}
function mkCare(){const g=new T.Group(),L=(c,e)=>new T.MeshLambertMaterial({color:c,emissive:e||0x050505}),coat=L(0x17171d,0x0a0606),skin=L(0x9a9a96,0x1c1c1c),blk=L(0x08080a),eye=new T.MeshBasicMaterial({color:0xff2a1a});
const P=(geo,m,x,y,z,par)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);(par||g).add(o);return o},B=T.BoxGeometry;
const body=new T.Group();body.position.y=.95;g.add(body);P(new T.CylinderGeometry(.2,.34,1.05,8),coat,0,.55,0,body);P(new B(.62,.14,.28),coat,0,1.1,0,body);
const head=new T.Group();head.position.set(0,1.3,.05);body.add(head);P(new T.SphereGeometry(.17,10,8),skin,0,0,0,head).scale.set(.85,1.35,.95);
P(new T.CylinderGeometry(.32,.32,.03,12),blk,0,.2,0,head);P(new T.CylinderGeometry(.17,.19,.22,10),blk,0,.31,0,head);P(new T.SphereGeometry(.028,6,6),eye,-.06,.04,.15,head);P(new T.SphereGeometry(.028,6,6),eye,.06,.04,.15,head);
const arms=[],fore=[],legs=[];[-1,1].forEach(s=>{const a=new T.Group();a.position.set(s*.35,1.08,0);body.add(a);P(new B(.09,.62,.09),coat,0,-.31,0,a);const f=new T.Group();f.position.y=-.62;a.add(f);P(new B(.08,.62,.08),coat,0,-.31,0,f);[-.03,0,.03].forEach(z=>P(new B(.015,.2,.015),skin,0,-.72,z,f));arms.push(a);fore.push(f);
const l=new T.Group();l.position.set(s*.12,.95,0);g.add(l);P(new B(.11,.95,.13),blk,0,-.475,0,l);legs.push(l)});
g.userData={body,head,arms,fore,legs};sc.add(g);return g}
let CD=[],CT;
function cardTex(){if(CT)return CT;const c=document.createElement('canvas');c.width=64;c.height=96;const x=c.getContext('2d');x.fillStyle='#4a0910';x.fillRect(0,0,64,96);x.strokeStyle='#d6b25a';x.lineWidth=3;x.strokeRect(3,3,58,90);x.beginPath();x.arc(32,48,20,0,7);x.stroke();x.beginPath();[[32,26],[43,60],[15,40],[49,40],[21,60]].forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.stroke();x.fillStyle='#d6b25a';x.beginPath();x.moveTo(14,14);x.lineTo(20,24);x.lineTo(24,12);x.fill();x.beginPath();x.moveTo(50,14);x.lineTo(44,24);x.lineTo(40,12);x.fill();return CT=new T.CanvasTexture(c)}
function spawnCard(){const ks=Object.keys(RM);let r,x,z,ok=0;for(let i=0;i<12&&!ok;i++){r=pick(ks);const[c,rw]=RM[r];x=c*10+rnd(1.8,8.2);z=rw*10+rnd(1.8,8.2);ok=!hit(x,z,.6)&&I.every(o=>Math.hypot(o.x-x,o.z-z)>1.4)&&!CD.some(o=>Math.hypot(o.x-x,o.z-z)<2)}
if(!ok)return;const g=new T.Group(),p=new T.Mesh(new T.PlaneGeometry(.4,.56),new T.MeshBasicMaterial({map:cardTex(),side:T.DoubleSide})),gl=new T.Mesh(new T.CircleGeometry(.6,16),new T.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:.3,depthWrite:false}));p.rotation.x=gl.rotation.x=-Math.PI/2;gl.position.y=-.1;g.add(gl,p);g.position.set(x,.2,z);sc.add(g);
const cd={x,z,a:Math.random()*6,t:120,m:g,n:'Demon card',f:null};cd.f=()=>take(cd);CD.push(cd);I.push(cd);
sub(S.cdh?'A demon card appears in the '+RM[r][2]+'.':'A card with a horned sigil glows in the '+RM[r][2]+'. Nineteen of these could seal the Caretaker.');S.cdh=1;tone(700,.5,'sine',.15)}
function take(c){sc.remove(c.m);CD.splice(CD.indexOf(c),1);I.splice(I.indexOf(c),1);S.cards=(S.cards||0)+1;tone(880,.4,'sine',.3);sub('Demon card '+S.cards+' / 19.');if(S.cards>=19)end('seal')}
function clearCards(){CD.slice().forEach(c=>{sc.remove(c.m);I.splice(I.indexOf(c),1)});CD=[]}
function cardUp(dt,t){for(let i=CD.length-1;i>=0;i--){const c=CD[i];c.t-=dt;c.m.position.y=.2+Math.sin(t*2+c.a)*.06;c.m.rotation.y+=dt;c.m.visible=c.t>15||Math.sin(t*12)>0;if(c.t<=0){sc.remove(c.m);I.splice(I.indexOf(c),1);CD.splice(i,1);sub('A demon card crumbles to ash.')}}}
function careAnim(dt){const u=C.m.userData,t=performance.now()/1000,dx=C.x-(C.lx==null?C.x:C.lx),dz=C.z-(C.lz==null?C.z:C.lz),v=Math.hypot(dx,dz)/Math.max(dt,.001);C.lx=C.x;C.lz=C.z;const rr=rmAt(C.x,C.z);if(C.rm!=rr){if(C.rm&&v<8){S.cp=(S.cp||0)+1;if(S.cp%5==0)spawnCard()}C.rm=rr}
if(v>.2&&v<8)C.hd=Math.atan2(dx,dz);else if(v<=.2&&(C.st=='chase'||C.st=='investigate'))C.hd=Math.atan2(S.p.x-C.x,S.p.z-C.z);
const da=(((C.hd||0)-C.m.rotation.y+Math.PI*3)%(Math.PI*2))-Math.PI;C.m.rotation.y+=da*Math.min(1,dt*8);
const ch=C.st=='chase',vv=Math.min(v,6);C.ph=(C.ph||0)+dt*vv*2.2;const s=Math.sin(C.ph),k2=Math.min(1,vv/2),a=ch?.8:.5,w=Math.min(1,dt*9);
const sg=Math.sign(s);if(sg!=C.sg&&v>.5){C.sg=sg;thud(Math.max(0,1-Math.hypot(C.x-S.p.x,C.z-S.p.z)/18)*(ch?1:.7))}
u.legs[0].rotation.x=s*a*k2;u.legs[1].rotation.x=-s*a*k2;
const lean=ch?.55:.2+(vv>.2?.07:0);u.body.rotation.x+=(lean-u.body.rotation.x)*Math.min(1,dt*6);
u.arms.forEach((ar,i)=>{const tg=ch?-1.25+Math.sin(t*14+i)*.08:(i?1:-1)*s*.5*k2+Math.sin(t*1.3+i*2)*.05;ar.rotation.x+=(tg-ar.rotation.x)*w;ar.rotation.z=(i?1:-1)*(.06+(ch?.12:0)+Math.sin(t*.9+i)*.02)});
u.fore.forEach((f,i)=>f.rotation.x=ch?-.25:-.15-Math.sin(t*2+i)*.04);
u.head.rotation.z=Math.sin(t*.7)*.12+(ch?0:Math.sin(t*.3)*.1);u.head.rotation.x=ch?.25:-.1;u.body.position.y=.95+Math.abs(s)*.03*k2;if(C.lit>0){u.arms[0].rotation.x=u.arms[1].rotation.x=-2.3;u.head.rotation.x=-.5}}
function moveC(dt){if(C.stun>0){C.stun-=dt;C.m.visible=false;return}C.m.visible=true;const sp={patrol:1.8,investigate:2.4,search:2.1,chase:3.9,flee:4.2}[C.st]*(C.lit>0&&C.st!='flee'?.4:1);const t=C.pts[0];
if(t){const dx=t[0]-C.x,dz=t[1]-C.z,d=Math.hypot(dx,dz);if(d<.4)C.pts.shift();else{C.x+=dx/d*sp*dt;C.z+=dz/d*sp*dt}}
if(rmAt(C.x,C.z)=='B'){[C.x,C.z]=ctr('E');C.pts=[]}C.m.position.set(C.x,0,C.z);careAnim(dt);const p=S.p;if(C.st=='chase'&&Math.hypot(C.x-p.x,C.z-p.z)<1.1){if(has('badge')&&S.cl>=6)return end('secret');if(!ADM.god)S.hp--;flash();C.stun=5;C.st='search';const far=Object.keys(RM).filter(q=>q!='B').sort((a,b)=>dist2(b,p)-dist2(a,p))[0];[C.x,C.z]=ctr(far);C.pts=[];sub('It let go. For now.');if(S.hp<=0)end('bad')}}
const dist2=(q,p)=>{const c=ctr(q);return Math.hypot(c[0]-p.x,c[1]-p.z)};
function flash(){const f=$('fl');f.style.opacity=.9;setTimeout(()=>f.style.opacity=0,350);tone(70,.5,'triangle',.5)}
function childUp(dt){const p=S.p;Ch.t-=dt;
if(!Ch.on&&Ch.t<=0){const a=yaw+rnd(-1,1),x=p.x-Math.sin(a)*rnd(5,7),z=p.z-Math.cos(a)*rnd(5,7);if(!hit(x,z)){Ch.on=1;Ch.fake=Math.random()<.35;Ch.life=0;Ch.look=0;Ch.m.position.set(x,Ch.fake?1.1:.65,z);Ch.m.scale.set(1,Ch.fake?1.4:1,1);Ch.m.material.color.set(Ch.fake?0x151518:0xd8d8e0);Ch.m.visible=true;if(Ch.fake){step();setTimeout(step,300)}}Ch.t=rnd(14,26)}
if(Ch.on){Ch.life+=dt;Ch.m.rotation.y=Math.atan2(p.x-Ch.m.position.x,p.z-Ch.m.position.z);const dx=Ch.m.position.x-p.x,dz=Ch.m.position.z-p.z,d=Math.hypot(dx,dz),dot=(-Math.sin(yaw)*dx-Math.cos(yaw)*dz)/d;
if(d<4&&!Ch.fake&&!Ch.script)S.st-=8*dt;if(dot>.85&&d>2.6)Ch.look+=dt;
if(Ch.look>1.4||Ch.life>(Ch.script?11:7)){if(Ch.look>1.4&&!Ch.fake){S.seen++;sub(pick(['"Raka, count with me. One... two..."','"You left me at the door."','"Nenek said you would come back."']));if(S.seen>=3)note('ch','The Forgotten Child has my school bag and my six-year-old face.',1)}Ch.on=0;Ch.script=0;Ch.m.visible=false}}}
function houseUp(dt){H.t-=dt;if(H.t>0)return;H.t=rnd(11,22);const e=Math.floor(rnd(0,9));
if(e==0)fl=CFG.fx?1.6:.5;else if(e==1){knock();sub('Knocking behind a locked door.')}else if(e==2){const o=D.filter(d=>S.open[d.id]&&!d.tmp&&Math.hypot(d.p[0]-S.p.x,d.p[1]-S.p.z)>3);if(o.length){const d=pick(o);d.tmp=14;applyDoors();sub('The house shuts a door.');knock()}}
else if(e==3){sub('"Raka... upstairs..."');tone(220,1.2,'sine',.2)}
else if(e==4){H.bo=2.8;sub('The lights die. Something is breathing.');tone(60,1.5,'triangle',.3)}
else if(e==5){whisper();sub(pick(['"Do not look back."','"Six... seven... eight..."','"Mama?"','"Raka. Raka. Raka."']))}
else if(e==6){knock();tone(40,.5,'triangle',.6);fl=1.2;sub('A door slams somewhere close.')}
else if(e==7){H.fk=5;sub('Heavy footsteps, right behind you.')}
else if(CFG.fx&&e==8){shake=1.2;sc.fog.color.set(0x1a0a0a);setTimeout(()=>sc.fog.color.set(0x050808),1200);sub('The corridor looks longer than before.')}
D.forEach(d=>{if(d.tmp>0){d.tmp-=0;}})}
