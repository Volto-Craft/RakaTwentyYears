// ---------- menu bg ----------
let bgOn=0;function bgLoop(){if(bgOn)return;bgOn=1;const c=$('bg'),x=c.getContext('2d'),P=Array.from({length:CFG.fx?50:15},()=>({x:Math.random(),y:Math.random(),v:rnd(.01,.04),r:rnd(.5,2)}));
(function f(){if(!$('menu').classList.contains('on')){bgOn=0;return}c.width=innerWidth;c.height=innerHeight;x.fillStyle='#ffd9a055';P.forEach(p=>{p.y=(p.y+p.v/60)%1;x.beginPath();x.arc(p.x*c.width+Math.sin(p.y*9)*8,p.y*c.height,p.r,0,7);x.fill()});requestAnimationFrame(f)})()}
