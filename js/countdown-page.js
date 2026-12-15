const el=id=>document.getElementById(id);
function tik(){if(terbuka()){location.replace('index.html');return}
const s=Math.ceil((RILIS-Date.now())/1000);
el('jam').innerHTML=[[s/86400|0,'Hari'],[s/3600%24|0,'Jam'],[s/60%60|0,'Menit'],[s%60,'Detik']].map(([n,l])=>'<div><b>'+String(n).padStart(2,'0')+'</b>'+l+'</div>').join('')}
tik();setInterval(tik,1000);
async function masuk(){const p=el('pw').value;let ok=false;
try{const r=JSON.parse(localStorage.getItem('vt_acc_volto')||'null');
if(r){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(r.s+':'+p));ok=r.h===[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
else ok=await devOk(p);
if(ok){localStorage.setItem('vt_user','volto');location.replace('index.html')}else el('pesan').textContent='Password salah.'}
catch(e){el('pesan').textContent='Browser memblokir penyimpanan atau halaman tidak aman.'}}
el('masuk').onclick=masuk;el('pw').onkeydown=e=>{if(e.key==='Enter')masuk()};

// Tombol Fullscreen (toggle). Disembunyikan jika browser tidak mendukung (mis. iPhone Safari).
(function(){const b=el('fs'),d=document,r=d.documentElement,
req=r.requestFullscreen||r.webkitRequestFullscreen,ext=d.exitFullscreen||d.webkitExitFullscreen;
if(!req){b.hidden=true;return}
const on=()=>d.fullscreenElement||d.webkitFullscreenElement,
lbl=()=>{b.innerHTML=on()?'&#x2715; Keluar Fullscreen':'&#x26F6; Fullscreen'};
b.onclick=()=>{try{const p=on()?ext.call(d):req.call(r);if(p&&p.catch)p.catch(()=>{b.textContent='Fullscreen diblokir di tampilan ini.'})}catch(e){}};
d.addEventListener('fullscreenchange',lbl);d.addEventListener('webkitfullscreenchange',lbl);
d.addEventListener('keydown',e=>{if((e.key==='f'||e.key==='F')&&e.target.tagName!=='INPUT'){b.click()}});
})();
