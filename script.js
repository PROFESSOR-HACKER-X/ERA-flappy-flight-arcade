const c=document.getElementById('game'),x=c.getContext('2d');
let bird,pipes,score,best=+(localStorage.getItem('era-flappy-best')||0),running=false,frame=0,raf;
function reset(){bird={y:240,v:0,r:15};pipes=[];score=0;frame=0;running=false;draw();update();}
function update(){document.getElementById('score').textContent=score;document.getElementById('best').textContent=best;document.getElementById('speed').textContent=(1+score*0.04).toFixed(1)+'x';}
function spawn(){const gap=150,top=60+Math.random()*250;pipes.push({x:440,top:top,gap:gap,passed:false});}
function flap(){if(!running){running=true;document.getElementById('msg').textContent='Fly! Avoid the gates.';loop();}bird.v=-7.2;}
function end(){running=false;cancelAnimationFrame(raf);if(score>best){best=score;localStorage.setItem('era-flappy-best',best);}update();draw();document.getElementById('msg').textContent='Game over — score '+score+'. Tap Start to fly again.';}
function step(){frame++;bird.v+=0.42;bird.y+=bird.v;const sp=2.6+score*0.11;if(frame%95===0)spawn();
 pipes.forEach(p=>{p.x-=sp;if(!p.passed&&p.x+64<90){p.passed=true;score++;update();}});
 pipes=pipes.filter(p=>p.x>-80);
 if(bird.y<bird.r||bird.y>520-bird.r)return end();
 for(const p of pipes){if(90+bird.r>p.x&&90-bird.r<p.x+64&&(bird.y-bird.r<p.top||bird.y+bird.r>p.top+p.gap))return end();}
 draw();if(running)raf=requestAnimationFrame(step);}
function loop(){cancelAnimationFrame(raf);raf=requestAnimationFrame(step);}
function draw(){const g=x.createLinearGradient(0,0,0,520);g.addColorStop(0,'#111820');g.addColorStop(1,'#050708');x.fillStyle=g;x.fillRect(0,0,420,520);
 x.fillStyle='rgba(255,255,255,.65)';for(let i=0;i<45;i++){x.fillRect((i*67)%420,(i*43)%500,2,2);}
 pipes.forEach(p=>{const pg=x.createLinearGradient(p.x,0,p.x+64,0);pg.addColorStop(0,'#6d7b89');pg.addColorStop(.5,'#e8eef4');pg.addColorStop(1,'#596673');x.fillStyle=pg;x.fillRect(p.x,0,64,p.top);x.fillRect(p.x,p.top+p.gap,64,520-p.top-p.gap);x.fillStyle='#39434e';x.fillRect(p.x-3,p.top-16,70,16);x.fillRect(p.x-3,p.top+p.gap,70,16);});
 x.save();x.translate(90,bird.y);x.rotate(Math.max(-.4,Math.min(.7,bird.v*.05)));x.fillStyle='#f4f7fa';x.beginPath();x.arc(0,0,bird.r,0,7);x.fill();x.fillStyle='#aebbc9';x.beginPath();x.ellipse(-5,4,11,6,-.5,0,7);x.fill();x.fillStyle='#0b0e11';x.beginPath();x.arc(6,-4,3,0,7);x.fill();x.fillStyle='#d7e0ea';x.beginPath();x.moveTo(13,-2);x.lineTo(24,2);x.lineTo(13,6);x.fill();x.restore();
 if(!running){x.fillStyle='rgba(240,244,248,.95)';x.font='700 24px Arial';x.textAlign='center';x.fillText(score?'SCORE '+score:'READY?',210,90);}}
document.getElementById('startBtn').onclick=flap;c.addEventListener('pointerdown',flap);
document.getElementById('resetBtn').onclick=()=>{cancelAnimationFrame(raf);reset();document.getElementById('msg').textContent='Press Start, then tap anywhere on the sky to flap.';};
addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();flap();}});
reset();
