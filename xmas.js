/* Makan Radar Christmas mode.
   Switches itself on from 15 December and off again from 2 January, by the phone's own date.
   To preview at any time, add ?season=xmas (or ?season=off) to the address. */
(function(){
var root=document.documentElement;
function season(d){var m=d.getMonth()+1,n=d.getDate();return (m===12&&n>=15)||(m===1&&n<=1)}
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var q=(location.search.match(/[?&]season=(xmas|off)/)||[])[1];
var inSeason=q?q==='xmas':season(new Date()),on=inSeason&&get('mrb.xmasOff')!=='1';
var now=new Date(),year=now.getMonth()===0?now.getFullYear()-1:now.getFullYear();
var X=window.MRX={on:on,year:year,kicks:['Ho ho ho, eat this lah','Santa says go makan','Merry Makan-mas!','Jingle all the way to']};

/* left open past midnight on 2 January? change back when the person returns to it */
document.addEventListener('visibilitychange',function(){
  if(!document.hidden&&!q&&season(new Date())!==inSeason&&!document.querySelector('dialog[open]'))location.reload()});
if(!inSeason)return;

var css=`
.x-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:22px}
.x-row button{min-height:44px;padding:8px 14px;border-radius:999px;border:2px solid #0f5b3a;background:#fff;color:#0f5b3a;font-weight:700;font-size:14px;cursor:pointer}
.x-row button:focus-visible{outline:3px solid #ffc533;outline-offset:2px}`;
if(on){root.classList.add('xmas');css+=`
.xmas{--x-green:#0f5b3a;--x-deep:#083d27;--x-gold:#f2c14e;--x-silver:#cfd8de}
/* string of lights */
.x-lights{position:absolute;left:0;right:0;top:env(safe-area-inset-top);height:18px;pointer-events:none;background:radial-gradient(ellipse 14px 5px at 50% 0,transparent 92%,rgba(255,255,255,.4) 93% 100%,transparent 101%) 0 0/28px 10px repeat-x}
.x-lights i{position:absolute;top:5px;width:7px;height:10px;border-radius:50% 50% 55% 55%;animation:x-tw 1.8s ease-in-out infinite}
@keyframes x-tw{50%{opacity:.35}}
/* snow */
.x-snow{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:7}
.x-snow i{position:absolute;top:-14px;border-radius:50%;background:#fff;box-shadow:0 0 3px rgba(40,90,120,.6);animation:x-fall linear infinite;will-change:transform}
@keyframes x-fall{to{transform:translate3d(var(--dx),106vh,0)}}
/* sleigh */
.x-sleigh{position:absolute;left:0;top:4px;width:200px;pointer-events:none;z-index:3;transform:translateX(-270px);animation:x-fly 22s linear 1.2s infinite}
.x-sky{position:relative;height:70px;margin:-16px calc(50% - 50vw) 0;overflow:hidden;pointer-events:none}
.x-guide .x-sky{margin-top:10px;margin-bottom:-22px}
.x-sleigh svg{display:block;width:100%;height:auto;animation:x-bob 1.3s ease-in-out infinite alternate}
@keyframes x-fly{0%{transform:translate(-270px,8px) rotate(-2deg)}45%,100%{transform:translate(calc(100vw + 30px),-6px) rotate(-2deg)}}
@keyframes x-bob{to{transform:translateY(4px)}}
.x-hill{display:block;width:100%;height:auto;margin-top:20px}
.xmas #toast{z-index:9}
/* the app */
.xmas body.x-app{background:light-dark(#e3f0ea,#0a1c14)}
.x-app .top{background:linear-gradient(#083d27,#0f5b3a);padding-top:calc(24px + env(safe-area-inset-top))}
.x-app .tabs button[aria-selected=true]{background:light-dark(#e3f0ea,#0a1c14)}
.x-app .radar{margin-top:44px;background:repeating-radial-gradient(circle,transparent 0 34px,rgba(255,255,255,.25) 34px 36px),#c8182b;box-shadow:0 0 0 6px var(--x-gold),0 0 0 9px #0f5b3a}
.x-app .sweep{background:conic-gradient(from 0deg,rgba(242,193,78,.9),rgba(242,193,78,0) 25%,transparent)}
.x-app #v-pick{position:relative}
.x-hat{position:absolute;left:50%;top:46px;width:150px;margin-left:-66px;z-index:2;pointer-events:none}
.x-app .panel{background:light-dark(#fff,#12291f);position:relative;overflow:hidden;padding-top:24px}
.x-app .panel::before{content:"";position:absolute;left:0;right:0;top:0;height:8px;background:repeating-linear-gradient(-45deg,#c8182b 0 10px,#fff 10px 20px,#0f5b3a 20px 30px,#fff 30px 40px)}
.x-app #spin{background:linear-gradient(#ffdf85,#eab53c)}
.x-app .main-end{margin:0}
/* the guide page */
.x-guide .hero{background:linear-gradient(#062e1e,#0f5b3a 75%)}
.x-guide .mini-radar{background:repeating-radial-gradient(circle,transparent 0 22px,rgba(255,255,255,.3) 22px 24px),#c8182b;box-shadow:0 0 0 4px var(--x-gold)}
.x-guide .hero .brand{margin-top:8px}
.x-guide .sign{color:#c8182b}
.x-guide .end{background:linear-gradient(#0f5b3a,#062e1e)}
@media(prefers-reduced-motion:reduce){.x-snow{display:none}.x-lights i,.x-sleigh svg{animation:none}.x-sleigh{display:none}}
`}
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---- drawings ---- */
function deer(x){return '<g transform="translate('+x+' 0)"><g fill="none" stroke="#7a4a26" stroke-width="3.4" stroke-linecap="round"><path d="M14 40l-8 10-6-1M20 42l-3 13-6 2M36 41l9 8 7-3M41 38l12 4 5-5"/></g><path d="M9 32q-6-4-5-8 5 1 8 5z" fill="#fff"/><path d="M8 36q0-10 14-10 10 0 17-3l6-13 10 5-7 20q-4 9-18 9-21 1-22-8z" fill="#9a6135"/><path d="M44 12q3-7 10-7 5 0 13 6 1 5-5 6l-10 1q-8 0-8-6z" fill="#9a6135"/><circle cx="66" cy="13" r="2.4" fill="#3a2414"/><circle cx="56" cy="10" r="1.5" fill="#1d120a"/><path d="M46 8l-7-3 2-3z" fill="#7a4a26"/><g fill="none" stroke="#e0b465" stroke-width="2.2" stroke-linecap="round"><path d="M50 6q-6-6-4-15M47-1l-7-3M55 5q1-7 6-12M57-1l-3-6"/></g><path d="M41 19l10 6-2 5-11-5z" fill="#c8182b"/><circle cx="45" cy="28" r="2.6" fill="#f2c14e"/></g>'}
var SLEIGH='<svg viewBox="0 -14 270 86" aria-hidden="true"><path d="M78 36Q110 26 146 28T214 26" fill="none" stroke="#f2c14e" stroke-width="2"/>'
 +'<path d="M10 24q-3-12 9-12 2 12 12 14h38q8 0 11-8l7 1q0 22-15 30H28Q13 47 10 24z" fill="#c8182b"/><path d="M14 30q30 6 70 1" fill="none" stroke="#f2c14e" stroke-width="3"/><path d="M10 58h72q12 0 13-10M28 49v9M68 49v9" fill="none" stroke="#cfd8de" stroke-width="3.4" stroke-linecap="round"/>'
 +'<path d="M13 22q-4-16 9-21 12 4 11 22z" fill="#0f5b3a"/><path d="M18 3q5-6 9 0" fill="none" stroke="#f2c14e" stroke-width="3"/>'
 +'<path d="M40 27q-1-17 12-18 14 1 14 18z" fill="#d7263d"/><path d="M52 15q12 2 22 9" stroke="#d7263d" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="76" cy="26" r="4" fill="#fff"/><circle cx="54" cy="2" r="8" fill="#f3c9a5"/><path d="M46 3q8 5 16 0 3 13-7 15-10-2-9-15z" fill="#fff"/><circle cx="58" cy="1" r="1.2" fill="#1d120a"/><path d="M45-2q1-11 11-10-9 1-14-2-8 3-9 9 6-2 9 1z" fill="#d7263d"/><rect x="44" y="-5" width="19" height="5" rx="2.5" fill="#fff"/><circle cx="33" cy="-3" r="3.4" fill="#fff"/>'
 +deer(122)+deer(196)+'</svg>';
var HAT='<svg viewBox="0 0 150 78" aria-hidden="true"><path d="M24 62Q34 8 84 6q34 2 50 40-18-16-32-12 10 14 12 28z" fill="#d7263d"/><path d="M84 6q-20 14-22 54" fill="none" stroke="#a9152a" stroke-width="3" opacity=".6"/><rect x="12" y="54" width="112" height="21" rx="10.5" fill="#fff" stroke="#cfd8de" stroke-width="1.5"/><circle cx="135" cy="50" r="12" fill="#fff" stroke="#cfd8de" stroke-width="1.5"/></svg>';
function tree(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')"><rect x="-4" y="0" width="8" height="12" fill="#6b4226"/><path d="M0-64l20 26h-9l15 19H15L31 0h-62l16-19h-11l15-19h-9z" fill="#0f5b3a"/><circle cx="-6" cy="-30" r="3" fill="#d7263d"/><circle cx="8" cy="-17" r="3" fill="#f2c14e"/><circle cx="-12" cy="-8" r="3" fill="#cfd8de"/><circle cx="15" cy="-6" r="3" fill="#d7263d"/><path d="M0-75l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="#f2c14e"/></g>'}
var HILL='<svg class="x-hill" viewBox="0 0 400 120" aria-hidden="true"><path d="M0 84q90-34 190-8t210-14v58H0z" fill="#cfe0ea"/>'+tree(46,82,.8)+tree(92,88,1.05)+tree(350,82,.95)
 +'<path d="M0 98q110-26 220-8t180-8v38H0z" fill="#fff"/><g><circle cx="236" cy="88" r="18" fill="#fff" stroke="#b8cbd6" stroke-width="1.5"/><circle cx="236" cy="62" r="12" fill="#fff" stroke="#b8cbd6" stroke-width="1.5"/><path d="M226 71q10 6 20 0l1 5q-11 6-22 0z" fill="#d7263d"/><circle cx="232" cy="59" r="1.6"/><circle cx="240" cy="59" r="1.6"/><path d="M236 62l11 3-11 1z" fill="#f08a24"/><path d="M225 52h22M229 52V40h14v12z" stroke="#14231b" stroke-width="3" fill="#14231b"/></g>'
 +'<g transform="translate(290 82)"><rect width="22" height="18" rx="2" fill="#d7263d"/><path d="M11 0v18M0 8h22M11 0q-8-9-9-2 3 3 9 2 7 1 9-2-2-7-9 2" fill="none" stroke="#f2c14e" stroke-width="3"/></g></svg>';

/* ---- jingle: made in the browser, no sound file. Chorus of the 1857 tune ---- */
var ac=null;
function bell(t,f,v){[1,2.76,5.4].forEach(function(m,i){var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*m;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v/(1+i*2.5),t+.008);g.gain.exponentialRampToValueAtTime(0.0001,t+.9/(1+i));o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+1)})}
function jingle(short,delay){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();
  var E=1318.5,G=1568,C=1046.5,D=1174.7,b=.21,n=short?[[E,0],[E,1],[E,2]]:[[E,0],[E,1],[E,2],[E,4],[E,5],[E,6],[E,8],[G,9],[C,10],[D,11.5],[E,12]],t=ac.currentTime+.05+(delay||0);
  n.forEach(function(x){bell(t+x[1]*b,x[0],.13)})}catch(e){}}
X.jingleOn=function(){return get('mrb.jingle')==='1'};

function el(cls,html){var d=document.createElement('div');d.className=cls;d.setAttribute('aria-hidden','true');d.innerHTML=html||'';return d}
document.addEventListener('DOMContentLoaded',function(){
  var app=!!document.getElementById('radar'),b=document.body;b.classList.add(app?'x-app':'x-guide');
  if(on){
    var tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.content='#083d27';
    var L=el('x-lights'),cols=['#ff5a5f','#ffd34d','#7be0a4','#f4f8fb'];
    for(var i=0;i<16;i++){var s=document.createElement('i');s.style.cssText='left:'+(2+i*6.3)+'%;background:'+cols[i%4]+';box-shadow:0 0 7px '+cols[i%4]+';animation-delay:'+(i%4)*.45+'s';L.appendChild(s)}
    var top=document.querySelector(app?'.top':'.hero');top.appendChild(L);
    var S=el('x-snow');
    for(i=0;i<30;i++){var f=document.createElement('i'),z=3+Math.random()*6,t=9+Math.random()*10;f.style.cssText='left:'+Math.random()*100+'%;width:'+z+'px;height:'+z+'px;opacity:'+(.6+Math.random()*.4)+';--dx:'+(Math.random()*80-40)+'px;animation-duration:'+t+'s;animation-delay:-'+Math.random()*t+'s';S.appendChild(f)}
    b.appendChild(S);var sky=el('x-sky');sky.appendChild(el('x-sleigh',SLEIGH));
    if(app){var vp=document.getElementById('v-pick');vp.insertBefore(el('x-hat',HAT),vp.firstChild);vp.insertBefore(sky,vp.firstChild);
      document.getElementById('sync').insertAdjacentHTML('beforebegin',HILL)}
    else{var hi=document.querySelector('.hero-in');hi.parentNode.insertBefore(sky,hi);var sg=document.querySelectorAll('.sign');if(sg[0])sg[0].textContent='HO HO HO! INSTALL ME LAH!';if(sg[1])sg[1].textContent='MERRY MAKAN-MAS!'}
  }
  if(app){
    var r=document.createElement('div');r.className='x-row';
    r.innerHTML=(on?'<button type="button" id="x-jing"></button>':'')+'<button type="button" id="x-mode">🎄 Christmas look: '+(on?'on':'off')+'</button>';
    document.getElementById('sync').insertAdjacentElement('beforebegin',r);
    var j=document.getElementById('x-jing');
    function lab(){j.textContent='🔔 Jingle bells: '+(X.jingleOn()?'on':'off');j.setAttribute('aria-pressed',String(X.jingleOn()))}
    if(j){lab();j.addEventListener('click',function(){set('mrb.jingle',X.jingleOn()?'0':'1');lab();if(X.jingleOn())jingle(false);else if(ac)ac.suspend()})}
    document.getElementById('x-mode').addEventListener('click',function(){set('mrb.xmasOff',on?'1':'0');location.reload()});
    document.addEventListener('mr-spin',function(e){if(on&&X.jingleOn())jingle(true,e.detail)});
  }
});
})();
