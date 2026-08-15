async function music(){const a=$("song");a.volume=.72;try{await a.play()}catch(e){}}
const $=id=>document.getElementById(id);
let audioCtx=null,running=false,raf=0,rockets=[],sparks=[];
const screens=[1,2,3,4,5].map(n=>$("s"+n));
function go(n){screens.forEach((s,i)=>s.classList.toggle("active",i===n-1));$("progress").style.width=n*20+"%";}
$("start").onclick=async()=>{await music();go(2)};
$("cake").onclick=()=>go(3);
$("wish").onclick=async()=>{initAudio();blow();go(4);setTimeout(startFireworks,500)};
$("note").onclick=()=>{stopFireworks();go(5)};
$("again").onclick=()=>{stopFireworks();$("song").pause();$("song").currentTime=0;go(1)};
function initAudio(){if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==="suspended")audioCtx.resume()}
function tone(f,d,v=.04,delay=0){if(!audioCtx)return;const o=audioCtx.createOscillator(),g=audioCtx.createGain(),t=audioCtx.currentTime+delay;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(audioCtx.destination);o.start(t);o.stop(t+d+.02)}
function blow(){tone(220,.3,.05);tone(110,.55,.04,.18);tone(880,.4,.04,.55);tone(1320,.4,.03,.64)}
function boom(){if(!audioCtx)return;const b=audioCtx.createBuffer(1,audioCtx.sampleRate*.3,audioCtx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**2.6;const s=audioCtx.createBufferSource(),f=audioCtx.createBiquadFilter(),g=audioCtx.createGain();f.type="lowpass";f.frequency.value=1300;g.gain.setValueAtTime(.0001,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.15,audioCtx.currentTime+.02);g.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.3);s.connect(f).connect(g).connect(audioCtx.destination);s.start();s.stop(audioCtx.currentTime+.31)}
const c=$("fireworks"),x=c.getContext("2d");function size(){c.width=innerWidth*devicePixelRatio;c.height=innerHeight*devicePixelRatio;c.style.width=innerWidth+"px";c.style.height=innerHeight+"px";x.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}size();addEventListener("resize",size);
const cols=["#efb978","#f28eaa","#fff0d0","#a9dff0","#e4c0ff"];
class R{constructor(){this.x=innerWidth*(.1+Math.random()*.8);this.y=innerHeight+4;this.t=innerHeight*(.14+Math.random()*.43);this.v=-8;this.col=cols[Math.floor(Math.random()*cols.length)]}u(){this.y+=this.v;this.v+=.08;if(this.y<=this.t){explode(this.x,this.y,this.col);return false}return true}d(){x.fillStyle="#fff";x.shadowBlur=8;x.shadowColor=this.col;x.beginPath();x.arc(this.x,this.y,2,0,7);x.fill();x.shadowBlur=0}}
class S{constructor(px,py,col){let a=Math.random()*Math.PI*2,v=1.5+Math.random()*5;this.x=px;this.y=py;this.vx=Math.cos(a)*v;this.vy=Math.sin(a)*v;this.l=1;this.col=col}u(){this.x+=this.vx;this.y+=this.vy;this.vx*=.982;this.vy=this.vy*.982+.045;this.l-=.014;return this.l>0}d(){x.globalAlpha=this.l;x.fillStyle=this.col;x.shadowBlur=7;x.shadowColor=this.col;x.beginPath();x.arc(this.x,this.y,1.5,0,7);x.fill();x.globalAlpha=1;x.shadowBlur=0}}
function explode(px,py,col){boom();for(let i=0;i<95;i++)sparks.push(new S(px,py,col))}
function loop(){if(!running)return;x.fillStyle="rgba(12,8,7,.22)";x.fillRect(0,0,innerWidth,innerHeight);if(Math.random()<.06)rockets.push(new R);rockets=rockets.filter(r=>{let a=r.u();r.d();return a});sparks=sparks.filter(s=>{let a=s.u();s.d();return a});raf=requestAnimationFrame(loop)}
function startFireworks(){stopFireworks();running=true;setTimeout(()=>explode(innerWidth*.25,innerHeight*.3,cols[1]),100);setTimeout(()=>explode(innerWidth*.75,innerHeight*.25,cols[0]),520);setTimeout(()=>explode(innerWidth*.5,innerHeight*.38,cols[2]),900);loop()}
function stopFireworks(){running=false;cancelAnimationFrame(raf);rockets=[];sparks=[];x.clearRect(0,0,innerWidth,innerHeight)}
const st=$("sparkles"),sx=st.getContext("2d");let stars=[];
function starSize(){st.width=innerWidth*devicePixelRatio;st.height=innerHeight*devicePixelRatio;st.style.width=innerWidth+"px";st.style.height=innerHeight+"px";sx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);stars=Array.from({length:100},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:.3+Math.random(),s:.1+Math.random()*.3}))}
function starLoop(){sx.clearRect(0,0,innerWidth,innerHeight);for(const s of stars){s.y-=s.s;if(s.y<0)s.y=innerHeight;sx.globalAlpha=.18+.5*Math.random();sx.fillStyle="#b77a35";sx.beginPath();sx.arc(s.x,s.y,s.r,0,7);sx.fill()}requestAnimationFrame(starLoop)}
starSize();addEventListener("resize",starSize);starLoop();
$("musicBtn").onclick=async()=>{const a=$("song");if(a.paused)await music();else a.pause()};
$("song").onplay=()=>{$("musicBtn").innerHTML="♫ <span>Music on</span>"};
$("song").onpause=()=>{$("musicBtn").innerHTML="♫ <span>Music</span>"};
