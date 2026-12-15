// ---------- account + admin wiring ----------
$('ag').onchange=e=>ADM.god=e.target.checked?1:0;$('as2').onchange=e=>ADM.st=e.target.checked?1:0;$('av').onchange=e=>ADM.rev=e.target.checked?1:0;
$('ac1').onclick=()=>{if(isAdm()&&run&&S){spawnCard();toast('Demon card spawned.')}else toast('Start a game first.')};
$('ac2').onclick=()=>{if(isAdm()&&run&&S){S.hp=3;S.st=100;toast('Restored.')}else toast('Start a game first.')};
$('ac3').onclick=()=>{if(isAdm()){sd(SK());accUI();toast('This account save was wiped.')}};
$('ac4').onclick=()=>{if(isAdm()&&run&&S){S.power=1;startPLN();toast('PLN outage started.')}else toast('Start a game first.')};
$('acb').onclick=()=>{$('ad').classList.remove('on');if(run)$('ps').classList.add('on');else $('ac').classList.add('on')};
$('pa').onclick=()=>{if(isAdm()){$('ps').classList.remove('on');$('ad').classList.add('on')}};
$('aa').onclick=()=>{if(isAdm()){$('ac').classList.remove('on');$('ad').classList.add('on')}};
$('al').onclick=()=>auth(0);$('ar').onclick=()=>auth(1);$('ao').onclick=()=>setAcc(null);$('ma').onclick=()=>{rmode(0);$('am').textContent='';$('ac').classList.add('on')};
try{const u0=sg('vt_user');if(u0)ACC=u0}catch(e){}
if(ACC&&ADMINS.includes(ACC))own().then(accUI);
accUI();
SYNC=(async()=>{try{if(!window.claude||!claude.use)return;const db=await claude.use('db'),u=await claude.use('user');if(!db||!u)return;const id=await u.id();if(!id)return;const col=db.collection('data/users/'+id);COL=col;CL=col;await cloudSync(['vt_cfg','vt_user','vt_end','vt_arch']);ACC=sg('vt_user')||null;if(ACC){await cget(ACC);if(ADMINS.includes(ACC))await own()}await cloudSync([SK(),EK(),ARK()]);accUI()}catch(e){}})();
