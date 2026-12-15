// ---------- build ----------
function makeTex(k,c){const s=128,cv=document.createElement('canvas');cv.width=cv.height=s;const x=cv.getContext('2d'),q=new T.Color(c),h=n=>'#'+q.clone().multiplyScalar(n).getHexString(),R=Math.random;
x.fillStyle=h(1);x.fillRect(0,0,s,s);
if(k=='wall'){for(let i=0;i<s;i+=16){x.fillStyle=h(i%32?.85:1.2);x.fillRect(i,0,8,s)}x.fillStyle=h(.65);for(let y=10;y<s*.7;y+=24)for(let i=4;i<s;i+=16){x.beginPath();x.arc(i+4,y,2.5,0,7);x.fill()}x.fillStyle=h(.45);x.fillRect(0,s*.72,s,s*.28);x.fillStyle=h(.9);x.fillRect(0,s*.7,s,4)}
else if(k=='floor'){for(let i=0;i<s;i+=32){x.fillStyle=h(.7+R()*.5);x.fillRect(0,i,s,31);x.fillStyle=h(.35);x.fillRect(0,i+31,s,1);x.fillStyle=h(.55);for(let j=0;j<5;j++)x.fillRect(R()*s,i+R()*30,R()*30,1);x.fillRect(R()*s,i,1,32)}}
else if(k=='stone'){x.fillStyle=h(.3);x.fillRect(0,0,s,s);for(let r=0;r<4;r++)for(let i=-1;i<4;i++){x.fillStyle=h(.7+R()*.5);x.fillRect((r%2)*16+i*32+1,r*32+1,30,30)}}
else if(k=='door'){for(let i=0;i<s;i+=21){x.fillStyle=h(.8+R()*.4);x.fillRect(i,0,20,s);x.fillStyle=h(.35);x.fillRect(i+20,0,1,s)}x.fillStyle='#c9a24a';x.beginPath();x.arc(s*.85,s/2,5,0,7);x.fill()}
else if(k=='prop'){for(let i=0;i<s;i+=4){x.fillStyle=h(.75+R()*.4);x.fillRect(0,i,s,3)}}
else if(k=='chest'){for(let i=0;i<s;i+=21){x.fillStyle=h(.75+R()*.4);x.fillRect(0,i,s,20);x.fillStyle=h(.3);x.fillRect(0,i+20,s,1)}x.fillStyle='#2a2622';x.fillRect(s*.1,0,10,s);x.fillRect(s*.82,0,10,s);x.fillRect(0,s*.34,s,4);x.fillStyle='#8a8a88';for(const rx of[s*.1+3,s*.82+3])for(let ry=10;ry<s;ry+=30)x.fillRect(rx,ry,4,4);x.fillStyle='#c9a24a';x.fillRect(s*.44,s*.3,s*.12,s*.16)}
else if(k=='paper'){x.fillStyle=h(.95);x.fillRect(0,0,s,s);x.fillStyle=h(.4);for(let y=16;y<s-8;y+=11)x.fillRect(12,y,s-24-R()*50,2);x.fillStyle='rgba(120,80,30,.25)';x.beginPath();x.arc(s*.7,s*.3,18,0,7);x.fill()}
else if(k=='metal'){for(let i=0;i<s;i+=2){x.fillStyle=h(.9+R()*.2);x.fillRect(i,0,2,s)}x.strokeStyle=h(.45);x.lineWidth=4;x.strokeRect(6,6,s-12,s-12);x.fillStyle=h(1.5);for(const[a,b]of[[12,12],[s-12,12],[12,s-12],[s-12,s-12]]){x.beginPath();x.arc(a,b,3,0,7);x.fill()}x.fillStyle='#d94a2a';x.fillRect(s*.4,s*.2,s*.2,10)}
for(let i=0;i<500;i++){x.fillStyle=R()<.5?'rgba(0,0,0,.08)':'rgba(255,255,255,.04)';x.fillRect(R()*s,R()*s,2,2)}
const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t}
const mat=(c,k='prop')=>cache[c+k]||(cache[c+k]=new T.MeshLambertMaterial({map:makeTex(k,c)}));
function tg(g,a,b){const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*a,u.getY(i)*b);return g}
function box(x,z,w,d,c,h=3,y=0,k='wall'){const g=new T.BoxGeometry(w,h,d),u=g.attributes.uv,s=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];const q=/chest|paper|metal/.test(k)?1:3;for(let i=0;i<24;i++){const f=Math.floor(i/4);u.setXY(i,u.getX(i)*s[f][0]/q,u.getY(i)*s[f][1]/q)}const m=new T.Mesh(g,mat(c,k));m.position.set(x,y+h/2,z);sc.add(m);M.push(m);return m}
function wall(x,z,w,d,c,lk,k){const b={x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,on:1};W.push(b);return{m:box(x,z,w,d,c,3,0,k||'wall'),bx:b,lk}}
function edge(a,b,x,z,v){const c=b&&cn(a,b),WC=0x5a4c46;if(!c){wall(x,z,v?.3:10,v?10:.3,WC);return}
for(const o of[-3.1,3.1])wall(v?x:x+o,v?z+o:z,v?.3:3.8,v?3.8:.3,WC);
const d=wall(x,z,v?.3:2.4,v?2.4:.3,0x8a6038,c[2],'door');d.id=c[0]+c[1];d.tmp=0;d.v=v;d.p=[x,z];D.push(d)}
let LT=1,SL,M=[],cT=0,D2=0,ST,K=36,G2,X2,OV,OX,FA=1.57,MX=0,MY=0,mvT=-9e9,aimT=-9e9,aimA=0,s0;
let VM,AR=[],LENS,vm={ph:0,rn:0,cr:0,rc:0,rm:.3,lx:0,ly:0,py:0,pp:0,ey:1.6,by:0,roll:0};
function mkArms(){const g=new T.Group(),sk=new T.MeshLambertMaterial({color:0xd9b49a,emissive:0x2a1c14,depthTest:false}),cl=new T.MeshLambertMaterial({color:0x4a5a6a,emissive:0x10161c,depthTest:false});LENS=new T.MeshBasicMaterial({color:0xffe8a0,depthTest:false});
[-1,1].forEach(s=>{const a=new T.Group(),f=new T.Mesh(new T.BoxGeometry(.1,.1,.46),cl),h=new T.Mesh(new T.BoxGeometry(.095,.075,.13),sk),t=new T.Mesh(new T.BoxGeometry(.03,.03,.07),sk);f.position.z=-.23;h.position.z=-.5;t.position.set(-s*.045,.02,-.52);a.add(f,h,t);
if(s<0){const fl=new T.Mesh(new T.CylinderGeometry(.034,.04,.24,10),new T.MeshLambertMaterial({color:0x2a2a2a,depthTest:false})),ln=new T.Mesh(new T.CylinderGeometry(.04,.04,.02,10),LENS);fl.rotation.x=ln.rotation.x=Math.PI/2;fl.position.set(0,.01,-.58);ln.position.set(0,.01,-.7);a.add(fl,ln)}
a.children.forEach(c=>c.renderOrder=999);a.userData.s=s;g.add(a);AR.push(a)});return g}
function armsUp(dt,mv,cr,rf){const v=vm,L=1-Math.exp(-dt*10),L2=1-Math.exp(-dt*7);
v.rn+=((rf?1:0)-v.rn)*L;v.cr+=((cr?1:0)-v.cr)*L;v.ey+=((cr?1.0:1.6)-v.ey)*L;v.ph+=dt*(mv?(rf?12:8)*(1-v.cr*.35):1.6);
const am=mv?(.016+v.rn*.02)*(1-v.cr*.4):.004;v.by=Math.sin(v.ph*2)*am*1.4;v.roll=Math.sin(v.ph)*am*.5;
const fv=70+v.rn*7;if(Math.abs(cam.fov-fv)>.05){cam.fov+=(fv-cam.fov)*L;cam.updateProjectionMatrix()}
v.lx+=(Math.max(-.08,Math.min(.08,-(yaw-v.py)*2.5))-v.lx)*L2;v.ly+=(Math.max(-.06,Math.min(.06,-(pit-v.pp)*2))-v.ly)*L2;v.py=yaw;v.pp=pit;
v.rc=Math.max(0,v.rc-dt*3.2);const r=v.rc>0?Math.sin((1-v.rc)*Math.PI):0;
AR.forEach(a=>{const s=a.userData.s,sw=Math.sin(v.ph+(s>0?Math.PI:0)),rg=s>0?r:0;
a.position.set(s*(.2-v.cr*.03)+v.lx,-.4+v.ly-v.cr*.05-v.rn*.04+sw*am*(1+v.rn)+rg*.05,-.1+v.cr*.04-v.rn*.05+Math.cos(v.ph*2)*am*.6-rg*v.rm*.7);
a.rotation.set(.2+v.rn*.3-v.cr*.1+sw*am*4*(1+v.rn)+rg*v.rm,-s*(.1+v.cr*.06)+v.lx*1.5,-s*.05)});
LENS.color.set(LT?0xffe8a0:0x333333)}
function propMesh(x,z,p){const n=p[3],c=p[4],px=x+p[1],pz=z+p[2];
if(/Photo|page|letter|clock|record/.test(n)){box(px,pz,.9,.9,0x5a3d28,.8,0,'floor');box(px,pz,.5,.4,0xe6d9bc,.03,.8,'paper');return}
if(/chest|crate|cupboard/.test(n)){box(px,pz,1.1,.7,c,.75,0,'chest');return}
if(/box|safe|gate|radio|recorder|mirror|Generator|Fuel/.test(n)){box(px,pz,.9,.5,c,1.2,0,'metal');return}
box(px,pz,.9,.9,c,.9,0,'prop')}
function build(){sc=new T.Scene();sc.background=new T.Color(0x050808);sc.fog=new T.Fog(0x050808,3,22);
cam=new T.PerspectiveCamera(70,innerWidth/innerHeight,.1,60);VM=mkArms();cam.add(VM);sc.add(cam);amb=new T.AmbientLight(0x6670a0,.35);sc.add(amb);pl=new T.PointLight(0xffc27a,.6,18);sc.add(pl);SL=new T.SpotLight(0xfff0cc,1.7,20,.5,.5,1);sc.add(SL);sc.add(SL.target);
for(const q in RM){const[c,r,,col]=RM[q],f=new T.Mesh(tg(new T.PlaneGeometry(10,10),3.3,3.3),mat(col,'MGT'.includes(q)?'stone':'floor'));f.rotation.x=-Math.PI/2;f.position.set(c*10+5,0,r*10+5);sc.add(f);M.push(f);
const ce=f.clone();ce.material=mat(0x4a4642,'ceil');ce.rotation.x=Math.PI/2;ce.position.y=3;sc.add(ce);M.push(ce);
if(!at(c-1,r))edge(q,0,c*10,r*10+5,1);const e=at(c+1,r);edge(q,e,c*10+10,r*10+5,1);
if(!at(c,r-1))edge(q,0,c*10+5,r*10,0);const s=at(c,r+1);edge(q,s,c*10+5,r*10+10,0)}
PR.forEach((p,idx)=>{const[x,z]=ctr(p[0]);propMesh(x,z,p);I.push({k:'i'+idx,nm:p[3],x:x+p[1],z:z+p[2],get n(){return p[3]=='Loose bricks'&&S&&S.sl?'Hidden page':p[3]},f:p[5]});if(!EXCL.includes(p[3])){const m=new T.Mesh(new T.CylinderGeometry(.35,.35,2.2,12,1,true),HMAT);m.position.set(x+p[1],1.1,z+p[2]);m.visible=false;m.renderOrder=998;sc.add(m);HM.push({k:'i'+idx,r:p[0],m})}});
C={x:25,z:5,st:'patrol',pts:[],t:0,w:0,stun:0,lost:0,m:mkCare()};
Ch={m:new T.Mesh(new T.PlaneGeometry(.9,1.3),new T.MeshBasicMaterial({color:0xd8d8e0,transparent:true,opacity:.75,side:T.DoubleSide})),on:0,t:15,look:0,life:0,fake:0};Ch.m.visible=false;sc.add(Ch.m);
H={t:25};built=1;ren=new T.WebGLRenderer({canvas:$('g'),antialias:false,powerPreference:'high-performance'});applyQ()}
function applyQ(){document.body.classList.toggle('lowfx',CFG.q==0||!CFG.fx);if(!ren)return;ren.setPixelRatio([.5,.85,Math.min(devicePixelRatio,2)][CFG.q]);ren.setSize(innerWidth,innerHeight,false);sc.fog.far=[12,20,30][CFG.q];SL.visible=CFG.q>0;if(cam){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}}
