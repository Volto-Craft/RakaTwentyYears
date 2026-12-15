// ---------- buttons ----------
$('nw').onclick=()=>{$('ni').value=NAME;$('np').classList.add('on');setTimeout(()=>$('ni').focus(),50)};$('nok').onclick=()=>{setName($('ni').value);$('np').classList.remove('on');playIntro(()=>start(0))};$('nbk').onclick=()=>$('np').classList.remove('on');$('ni').onkeydown=e=>{if(e.key=='Enter')$('nok').click()};$('cn').value=NAME;$('cn').onchange=e=>{setName(e.target.value);e.target.value=NAME};
$('mn').textContent=nm('Raka went in at six. He is twenty-six now.');$('co').onclick=()=>start(1);$('se').onclick=()=>{$('sp').dataset.from='menu';hlSync();$('sp').classList.add('on')};$('cr').onclick=()=>$('cd').classList.add('on');
$('qt').onclick=()=>{window.close();sub('')||0;title()};
document.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const q=b.closest('.pn');q.classList.remove('on');if(run&&(q.id=='sp'||q.id=='gp'))$('ps').classList.add('on')});
$('rs').onclick=resume;$('jb').onclick=jr;$('jc').onclick=closeBag;$('sv').onclick=save;$('ps2').onclick=()=>{hlSync();$('ps').classList.remove('on');$('sp').classList.add('on')};$('tt').onclick=()=>{save();title()};$('eb').onclick=title;
const cs=()=>{ss('vt_cfg',JSON.stringify(CFG))};
$('c3').checked=CFG.i3==null?CFG.q>0:!!CFG.i3;$('c3').onchange=e=>{CFG.i3=e.target.checked?1:0;cs()};
$('ca').checked=!!CFG.ia;$('ca').onchange=e=>{CFG.ia=e.target.checked?1:0;cs()};
$('c2').checked=!!CFG.d2;$('c2').onchange=e=>{CFG.d2=e.target.checked?1:0;cs();if(run)mode()};
$('cq').value=CFG.q;$('cs').checked=!!CFG.sub;$('cf').checked=!CFG.fx;$('cv').value=CFG.vol;
$('cq').onchange=e=>{CFG.q=+e.target.value;applyQ();ST=null;if(G2)size2();cs()};$('cs').onchange=e=>{CFG.sub=e.target.checked?1:0;cs()};$('cf').onchange=e=>{CFG.fx=e.target.checked?0:1;document.body.classList.toggle('lowfx',CFG.q==0||!CFG.fx);cs()};$('cv').oninput=e=>{CFG.vol=+e.target.value;if(mg)mg.gain.value=CFG.vol*.9;cs()};
$('co').disabled=!sg(SK());bgLoop();
function refreshUI(){$('cq').value=CFG.q;$('cs').checked=!!CFG.sub;$('cf').checked=!CFG.fx;$('cv').value=CFG.vol;$('c2').checked=!!CFG.d2;$('ca').checked=!!CFG.ia;$('c3').checked=CFG.i3==null?CFG.q>0:!!CFG.i3;$('cdr').checked=CFG.dr!==0;NAME=cleanName(CFG.name);$('cn').value=NAME;$('mn').textContent=nm('Raka went in at six. He is twenty-six now.')}
function applyCloud(k,v,t){if(k.indexOf('vt_arch')==0){mergeArch(k,v);return}MEM[k]=v;MEM[k+'_t']=''+t;try{localStorage.setItem(k,v);localStorage.setItem(k+'_t',''+t)}catch(e){}
if(k=='vt_cfg'){try{Object.assign(CFG,JSON.parse(v));refreshUI();applyQ();if(mg)mg.gain.value=CFG.vol*.9}catch(e){}}else accUI()}
let COL=null;
async function cloudSync(keys){if(!COL)return;for(const k of keys){try{const d=await COL.doc(k).get(),lt=+sg(k+'_t')||0,lv=sg(k);if(d.exists){const c=d.data()||{};if(k.indexOf('vt_arch')==0){mergeArch(k,c.v);continue}if((c.t||0)>lt)applyCloud(k,c.v,c.t);else if(lt>(c.t||0)&&lv)COL.doc(k).set({v:lv,t:lt}).catch(()=>{})}else if(lv)COL.doc(k).set({v:lv,t:lt||Date.now()}).catch(()=>{})}catch(e){}}}
$('cdr').checked=CFG.dr!==0;$('cdr').onchange=e=>{CFG.dr=e.target.checked?1:0;cs();if(DG)DG.gain.value=CFG.dr?.12:0;if(AG)AG.gain.value=CFG.dr?1:0};
function rmode(on){$('al').hidden=$('ar').hidden=$('arp').hidden=!!on;$('arc').hidden=$('arx').hidden=!on;$('ap').placeholder=on?'New password':'Password';if(on)$('as').textContent='Reset password';else accUI()}
async function doReset(){const n=String($('au').value||'').replace(/[^A-Za-z0-9_]/g,'').slice(0,16),p=$('ap').value,m=$('am');if(n.length<3||p.length<4){m.textContent='Enter your username and a new password (4+ characters).';return}const l=n.toLowerCase(),adm=ADMINS.includes(l);m.textContent='Checking...';
try{await SYNC;const r=await cget(l);if(!r&&!SEED[l]){m.textContent='No account with that username.';return}
if(adm&&!(await own())){m.textContent='Only the owner can reset this account.';return}
if(adm&&await devOk(p)){m.textContent='Admin accounts need a new password, not the template.';return}
const sa=Math.random().toString(36).slice(2)+Date.now().toString(36);await cput(l,{n:r?r.n:SEED[l],s:sa,h:await hashP(sa,p),t:Date.now()});$('ap').value='';rmode(0);m.textContent='Password changed. Sign in with the new password.'}catch(e){m.textContent='Accounts need a secure (https) page.'}}
$('arp').onclick=()=>{rmode(1);$('am').textContent='Enter your username and a new password. It replaces the old one.'};$('arc').onclick=doReset;$('arx').onclick=()=>{rmode(0);$('am').textContent=''};
const ED=[['true','True Ending: The House Between Time','You paid the debt by choosing the boy.','Read the Final Record once enough memories are in your head.'],['escape','Escape Ending','You got out. The truth stayed behind.','Reach the underground gate with the silver key.'],['bad','Bad Ending: Year Twenty-One','The Caretaker caught you three times.','Let the Caretaker catch you three times.'],['secret','Secret Ending: Case Closed','You gave a name back to the Caretaker.','Learn who the Caretaker was, then show him.'],['seal','Secret Ending: Nineteen Seals','Nineteen seals bound the Caretaker.','Collect nineteen demon cards.'],['dawn','Ending: Daybreak','Light broke the house open.','Drive the Caretaker back with your light again and again, with the generator running.'],['stay','Ending: The Lullaby','You stayed in the safe room.','Some rooms are safe. How long could you stay?'],['keeper','Ending: The Next Keeper','You put on the hat.','Some hats choose their heads. Learn everything about the Keepers first.'],['pln','Easter Egg: Pemadaman Bergilir','PLN did what no hero could.','Keep the power on long enough. Check the meter in the Entrance Hall. Then run for the gate.'],['reunion','Ending: The Letter','A mother letter brought the boy home.','Learn enough family history, then speak to the boy in the walls when he appears close to you.'],['archivist','Ending: The Archivist','You wrote the whole story down.','Read every readable thing in the house, whatever it is. Then read the Final Record and decide how it ends.']];
const EK=()=>ACC?'vt_end_'+ACC:'vt_end';
function unlockEnd(w){try{const a=JSON.parse(sg(EK())||'[]');if(!a.includes(w)){a.push(w);ss(EK(),JSON.stringify(a))}}catch(e){}}
function ejShow(){let a=[];try{a=JSON.parse(sg(EK())||'[]')}catch(e){}let h='<p><b>'+a.length+' / '+ED.length+' endings found</b></p>';ED.forEach(e=>{h+=a.includes(e[0])?'<p>\u2605 <b>'+e[1]+'</b><br><span style="opacity:.8">'+e[2]+'</span></p>':'<p style="opacity:.6">??? <br><span>Hint: '+e[3]+'</span></p>'});$('ejt').innerHTML=h;ejWrites();$('ej').classList.add('on')}
function childTalk(){if(S.lr>=6&&S.notes.l7&&S.frag>=4){end('reunion');return}const L=['"Do you know why I am still here?"','"Mama used to hum. I forget the tune."','"Read the letters. Then come back."'];sub(L[(S.ct=(S.ct||0)+1)%3]);Ch.life=Math.max(0,Ch.life-3);Ch.look=0}
function startPLN(){S.pln=1;S.pt=150;H.bo=3;sub('PLN cuts the power! The magnetic locks fail open. Run for the exit gate!');tone(60,1.5,'triangle',.5)}
const ARK=()=>ACC?'vt_arch_'+ACC:'vt_arch',CD_MS=7200000,AMAX=1000,AMIN=20;let WS=0;
const archGet=()=>{try{const o=JSON.parse(sg(ARK())||'null');if(o&&Array.isArray(o.list))return{last:+o.last||0,hw:+o.hw||0,list:o.list}}catch(e){}return{last:0,hw:0,list:[]}};
const cdLeft=()=>{const a=archGet();return Math.max(0,a.last+CD_MS-Math.max(Date.now(),a.hw))};
function fmtT(ms){const s=Math.ceil(ms/1000),h=s/3600|0,m=(s%3600)/60|0,x=s%60;return(h?h+'h ':'')+(h||m?m+'m ':'')+x+'s'}
function archSave(txt){if(WS)return{err:'Already saving.'};WS=1;setTimeout(()=>WS=0,1500);try{const a=archGet(),now=Math.max(Date.now(),a.hw);if(a.last+CD_MS>now)return{err:'Cooldown active: '+fmtT(a.last+CD_MS-now)+' left.'};const e={id:'w'+now.toString(36)+Math.random().toString(36).slice(2,6),t:now,txt};a.list.push(e);a.last=now;a.hw=now;const ok=ss(ARK(),JSON.stringify(a));let chk=false;try{chk=(JSON.parse(sg(ARK())||'{}').list||[]).some(x=>x.id==e.id)}catch(x){}if(!chk)return{err:'Could not save. Please try again.'};return ok?{e}:{e,warn:'Saved for this session only: browser storage is blocked here.'}}catch(x){return{err:'Could not save: '+x.message}}}
function mergeArch(k,v){try{const c=JSON.parse(v)||{},l=(()=>{try{return JSON.parse(sg(k)||'null')||{}}catch(e){return{}}})(),m=new Map();[...(l.list||[]),...(c.list||[])].forEach(e=>{if(e&&e.id)m.set(e.id,e)});ss(k,JSON.stringify({last:Math.max(+c.last||0,+l.last||0),hw:Math.max(+c.hw||0,+l.hw||0),list:[...m.values()].sort((a,b)=>a.t-b.t)}))}catch(e){}}
function ejWrites(){const a=archGet(),b=$('ejt');if(!a.list.length&&!(sg(EK())||'').includes('archivist'))return;const w=document.createElement('div');w.style.cssText='margin-top:.8rem;border-top:2px solid #0b0b0b;padding-top:.6rem';const h=document.createElement('p');h.innerHTML='<b>Your Archivist endings ('+a.list.length+')</b>';w.appendChild(h);const st=document.createElement('p'),l=cdLeft();st.style.opacity='.8';st.textContent=l>0?'Next writing available in '+fmtT(l)+'.':'You can write a new ending at the hat screen.';w.appendChild(st);
[...a.list].reverse().forEach(e=>{const d=document.createElement('div');d.style.cssText='background:#232624;border:2px solid #1b1c1c;padding:.5rem .7rem;margin:.4rem 0';const dt=document.createElement('div');dt.style.cssText='font-family:var(--ui);font-size:.8rem;opacity:.7';dt.textContent=new Date(e.t).toLocaleString();const tx=document.createElement('div');tx.style.cssText='white-space:pre-wrap;max-height:9rem;overflow:auto;margin-top:.3rem';tx.textContent=e.txt;d.appendChild(dt);d.appendChild(tx);w.appendChild(d)});b.appendChild(w)}
function hatUI(){const ok=allRead(),left=cdLeft();$('chd').hidden=!ok;$('chc').hidden=!(ok&&left<=0);$('cdn').hidden=!(ok&&left>0);if(ok&&left>0)$('cdn').textContent='Writing your own ending is on cooldown: '+fmtT(left)+'. You can still play the default Archivist ending.'}
function askHat(){hatUI();panel('ch');clearInterval(H.cdi);H.cdi=setInterval(()=>{if(!$('ch').classList.contains('on')){clearInterval(H.cdi);return}hatUI()},1000)}
function updAw(){const n=$('awt').value.length;$('awc').textContent=n+' / '+AMAX;$('awc').style.color=n>=AMAX?'#e0a090':''}
function cfmAw(on){$('aws').hidden=!!on;$('awb').hidden=!!on;$('awy').hidden=!on;$('awk').hidden=!on}
function openWrite(){if(cdLeft()>0){hatUI();return}$('awt').value='';updAw();$('awm').textContent='';cfmAw(0);$('aw').classList.add('on');setTimeout(()=>$('awt').focus(),50)}
$('me').onclick=ejShow;$('eb2').onclick=ejShow;
$('chc').onclick=openWrite;$('chd').onclick=()=>{$('ch').classList.remove('on');paused=0;end('archivist')};
$('awt').oninput=()=>{if($('awt').value.length>AMAX)$('awt').value=$('awt').value.slice(0,AMAX);updAw()};
$('aws').onclick=()=>{const t=$('awt').value.trim();if(t.length<AMIN){$('awm').textContent='Write at least '+AMIN+' characters.';return}if(cdLeft()>0){$('awm').textContent='Cooldown active: '+fmtT(cdLeft())+' left.';return}$('awm').textContent='After saving you cannot write another ending for 2 hours. Save this one?';cfmAw(1)};
$('awk').onclick=()=>{cfmAw(0);$('awm').textContent=''};$('awb').onclick=()=>{$('aw').classList.remove('on');hatUI()};
$('awy').onclick=()=>{const t=$('awt').value.trim().slice(0,AMAX),r=archSave(t);if(r.err){$('awm').textContent=r.err;cfmAw(0);return}$('aw').classList.remove('on');$('ch').classList.remove('on');paused=0;toast(r.warn||'Your ending was saved to the Ending Journal.');end('archivist',t)};
$('cha').onclick=()=>{$('ch').classList.remove('on');paused=0;end('true')};$('chb').onclick=()=>{$('ch').classList.remove('on');paused=0;end('keeper')};
let RDF=0,HM=[],HLon=0;const EXCL=['Final record','Exit gate'],HMAT=new T.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.3,depthTest:false,side:T.DoubleSide});
const rdT=()=>PR.filter(p=>!EXCL.includes(p[3])).length,rdN=()=>PR.filter((p,i)=>!EXCL.includes(p[3])&&S.rd&&S.rd['i'+i]).length,allRead=()=>!!(S&&S.rd)&&rdT()>0&&rdN()==rdT(),HLok=()=>!!(S&&S.rd)&&rdT()>0&&rdN()/rdT()>=.85,unread=()=>I.filter(o=>o.k&&!EXCL.includes(o.nm)&&!(S.rd&&S.rd[o.k]));
function mark(k){S.rd=S.rd||{};if(S.rd[k])return;S.rd[k]=1;if(HLok()&&!S.hlu){S.hlu=1;setTimeout(()=>sub('Highlighter unlocked. Press H, or the HL button, to mark what you have not read yet.'),1800)}}
function markName(nm){PR.forEach((p,i)=>{if(p[3]==nm)mark('i'+i)})}
function migrateRead(){PR.forEach((p,i)=>{const src=String(p[5]),m=/(?:note|clue|lore|sk)\('([a-z0-9]+)'/.exec(src),g=/give\('([a-z]+)'/.exec(src);let ok=(m&&S.notes[m[1]])||(g&&has(g[1]));if(p[3]=='Fuse box')ok=S.power;if(p[3]=='Generator')ok=S.gen;if(p[3]=='Music box')ok=S.sl;if(p[3]=='PLN meter box')ok=0;if(ok)S.rd['i'+i]=1})}
function hlSync(){const c=$('chl'),t=$('chlt'),g=!!(run&&S&&S.rd),ok=g&&HLok();c.checked=!!(HLon&&ok);t.textContent=g&&!ok?'Highlighter (H) - locked '+rdN()+'/'+rdT():'Highlighter (H)'}
function hlToggle(){if(!run||!S||!S.rd)return toast('Start a game first.');if(!HLok()){const n=rdT();toast('Highlighter locked. Read '+Math.ceil(n*.85)+' of '+n+' things to unlock it ('+rdN()+' read so far).');hlSync();return}HLon^=1;$('hh').classList.toggle('on',!!HLon);sub(HLon?'Highlighter on: unread things are marked.':'Highlighter off.');hlSync()}
$('chl').onchange=e=>{if(!!HLon!==e.target.checked)hlToggle();hlSync()};
function hlUp(dt){S.vis=S.vis||{};S.vis[rmAt(S.p.x,S.p.z)]=1;H.hl=(H.hl||0)-dt;const t=performance.now()/1000;if(H.hl<=0){H.hl=.25;const ok=HLok();if(ok!==H.hk){H.hk=ok;$('hh').hidden=!(ok||touch);$('hh').classList.toggle('lk',!ok);if(!ok){HLon=0;$('hh').classList.remove('on')}hlSync()}HM.forEach(o=>{o.m.visible=!!(HLon&&ok&&!(S.rd&&S.rd[o.k])&&S.vis[o.r])})}HM.forEach(o=>{if(o.m.visible)o.m.scale.y=1+.12*Math.sin(t*4)})}
$('hh').onclick=hlToggle;

// ---------- guide (controls) ----------
const GUIDE=[
{t:'PC',r:[
['W A S D','Move.'],
['Mouse','Look around. Click the game once to capture the mouse. In 2D mode the mouse sets the direction you face.'],
['Shift','Run. Drains stamina and makes noise.'],
['Ctrl','Crouch. Slower, but quieter.'],
['E','Use: open doors, pick things up, read, talk.'],
['F','Throw an item to make noise somewhere else.'],
['Q','Flashlight on / off.'],
['J','Open or close the Bag (items, progress, notes).'],
['H','Highlighter on / off. Unlocks after you have read 85% of everything. Also a switch in Settings.'],
['P or Esc','Pause menu. Esc also releases the mouse.']]},
{t:'Phone',r:[
['Left joystick','Move.'],
['Drag on the right','Look around. In 2D mode, drag in the direction you want to face.'],
['Use','Interact with what the prompt in the middle of the screen names.'],
['Run','Tap to turn running on or off. Drains stamina.'],
['Crouch','Tap to crouch or stand. Slower, but quieter.'],
['Throw','Throw an item to make noise somewhere else.'],
['Light','Flashlight on / off.'],
['Bag','Open the Bag (items, progress, notes).'],
['Pause (II)','Pause menu: Resume, Journal, Save, Settings, Guide. Left side, next to Bag and Light.'],
['HL','Highlighter on / off, top bar beside the fullscreen button. Dim until you have read 85% of everything.'],
['Fullscreen','Top bar, beside the stamina bar.'],
['Landscape','Hold the phone sideways to play.']]}];
let GTAB=touch?1:0;
function guide(t){if(typeof t=='number')GTAB=t;const g=GUIDE[GTAB];$('gt').innerHTML='<div class="bg-tabs">'+GUIDE.map((x,i)=>'<button class="gtab'+(i==GTAB?' on':'')+'" data-t="'+i+'">'+x.t+'</button>').join('')+'</div><div class="gd-body">'+g.r.map(r=>'<div class="gd-row"><b>'+r[0]+'</b><span>'+r[1]+'</span></div>').join('')+'</div>';$('gt').querySelectorAll('.gtab').forEach(e=>e.onclick=()=>guide(+e.dataset.t))}
function openGuide(){guide();$('ps').classList.remove('on');$('gp').classList.add('on')}
$('gm').onclick=openGuide;$('gb').onclick=openGuide;
