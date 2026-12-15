// Waktu rilis: 14 Desember 2026, 20.00 WIB (UTC+7)
const RILIS=Date.parse('2026-12-14T20:00:00+07:00');
const akunAktif=()=>{try{return localStorage.getItem('vt_user')}catch(e){return null}};
const terbuka=()=>Date.now()>=RILIS||akunAktif()==='volto';
const diCountdown=/countdown\.html$/.test(location.pathname);
if(terbuka()&&diCountdown)location.replace('index.html');
if(!terbuka()&&!diCountdown)location.replace('countdown.html');

// Password developer (template/akun admin) tidak disimpan polos: hanya hash PBKDF2-SHA256 (150000 iterasi, salt tetap).
// Buat hash baru: lihat README.txt.
const DEV_SALT='0295502f596f434151f34b7c58dc02bf',DEV_HASH='e17da535a6d51e3f6e8194874bdced4423b3702c9be63ede0f9c0021c2680acd';
async function devOk(p){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(String(p)),'PBKDF2',false,['deriveBits']);
const b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(DEV_SALT),iterations:150000},k,256);
const x=[...new Uint8Array(b)].map(v=>v.toString(16).padStart(2,'0')).join('');let d=0;for(let i=0;i<x.length;i++)d|=x.charCodeAt(i)^DEV_HASH.charCodeAt(i);return x.length===DEV_HASH.length&&d===0}
