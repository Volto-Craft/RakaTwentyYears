const T=THREE,$=i=>document.getElementById(i),touch='ontouchstart' in window||navigator.maxTouchPoints>0;
if(touch)document.body.classList.add('touch');
let CL=null;const cpt={};function cloudPush(k,v,t){if(!CL)return;clearTimeout(cpt[k]);cpt[k]=setTimeout(()=>CL.doc(k).set({v,t}).catch(()=>{}),1500)}
const MEM={};let warned=0;const sg=k=>{try{const v=localStorage.getItem(k);if(v!=null)return v}catch(e){}return MEM[k]!=null?MEM[k]:null},ss=(k,v)=>{MEM[k]=v;const tm=Date.now();MEM[k+'_t']=''+tm;cloudPush(k,v,tm);try{localStorage.setItem(k+'_t',''+tm);localStorage.setItem(k,v);return 1}catch(e){if(!warned){warned=1;setTimeout(()=>{try{sub('Storage is blocked here. Progress is kept only until you close this page.')}catch(e){}},500)}return 0}},sd=k=>{delete MEM[k];if(CL)CL.doc(k).delete().catch(()=>{});try{localStorage.removeItem(k)}catch(e){}};
const CFG=Object.assign({q:touch?0:1,sub:1,fx:1,vol:.6},(()=>{try{return JSON.parse(sg('vt_cfg')||'{}')}catch(e){return{}}})());
let A,mg,DG,AG,S,sc,cam,ren,pl,amb,run=0,paused=0,k={},mv={x:0,y:0},yaw=0,pit=0,tCr=0,tRun=0,last=0,aiT=0,sT=0,fl=0,shake=0,C,Ch,H,I=[],D=[],W=[],built=0,cache={};
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const cleanName=v=>(String(v||'').replace(/[^\p{L}\p{N} '-]/gu,'').trim().slice(0,16))||'Raka';let NAME=cleanName(CFG.name);const nm=t=>NAME=='Raka'?t:String(t).replace(/Raka/g,NAME);
function setName(v){NAME=cleanName(v);CFG.name=NAME;cs();$('mn').textContent=nm('Raka went in at six. He is twenty-six now.')}
let ACC=null,OWN=null;const ADM={god:0,st:0,rev:0},AK='vt_acc',SK=()=>ACC?'vt_save_'+ACC:'vt_save';
const ADMINS=['volto','rakadev'],SEED={volto:'Volto',rakadev:'RakaDev'};let SYNC=Promise.resolve();
const accs=()=>{try{return JSON.parse(sg(AK)||'{}')}catch(e){return{}}};
const lget=l=>{try{const r=sg('vt_acc_'+l);if(r)return JSON.parse(r)}catch(e){}return accs()[l]||null};
const own=async()=>{if(OWN!==null)return OWN;try{const u=window.claude&&await claude.use('user');OWN=u?!!(await u.isOwner()):!window.claude}catch(e){OWN=false}return OWN};
const hashP=async(sa,p)=>{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(sa+':'+p));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')};
const isAdm=()=>ADMINS.includes(ACC)&&OWN===true;
const dn=l=>{const r=lget(l);return r?r.n:SEED[l]||l};
async function cget(l){let r=lget(l);if(COL){try{const d=await COL.doc('vt_acc_'+l).get();if(d.exists){const c=d.data()||{};if(c.v&&(!r||(c.t||0)>(+sg('vt_acc_'+l+'_t')||0))){r=JSON.parse(c.v);applyCloud('vt_acc_'+l,c.v,c.t)}}}catch(e){}}return r}
async function cput(l,r){const v=JSON.stringify(r),k='vt_acc_'+l;ss(k,v);if(COL){try{await COL.doc(k).set({v,t:+sg(k+'_t')||Date.now()})}catch(e){}}}
function accUI(){const a=ACC;$('ma').textContent='Account: '+(a?dn(a)+(isAdm()?' \u2605':''):'Guest');$('as').textContent=a?'Signed in as '+dn(a)+(isAdm()?' (admin)':''):'Playing as guest';$('ao').hidden=!a;$('aa').hidden=!isAdm();$('pa').hidden=!isAdm();$('co').disabled=!sg(SK())}
function setAcc(l){ACC=l;ss('vt_user',l||'');ADM.god=ADM.st=ADM.rev=0;['ag','as2','av'].forEach(i=>$(i).checked=false);accUI();if(l&&typeof cloudSync=='function')cloudSync([SK(),EK(),ARK()]).then(accUI)}
async function auth(reg){const n=String($('au').value||'').replace(/[^A-Za-z0-9_]/g,'').slice(0,16),p=$('ap').value,m=$('am');if(n.length<3||p.length<4){m.textContent='Username: 3+ letters or digits. Password: 4+ characters.';return}const l=n.toLowerCase();m.textContent='Checking...';
try{await SYNC;const r=await cget(l),seed=!!SEED[l];
if(reg){if(seed){m.textContent='That name is reserved. Sign in instead.';return}if(r){m.textContent='That username is already taken. Use Sign in.';return}const sa=Math.random().toString(36).slice(2)+Date.now().toString(36);await cput(l,{n,s:sa,h:await hashP(sa,p),t:Date.now()})}
else{if(!r&&!seed){m.textContent='No account with that username. Use Create account.';return}const ok=r?r.h===await hashP(r.s,p):(seed&&await devOk(p));if(!ok){m.textContent='Wrong password.';return}if(ADMINS.includes(l))await own()}
m.textContent='';$('ap').value='';setAcc(l)}catch(e){m.textContent='Accounts need a secure (https) page.'}}
