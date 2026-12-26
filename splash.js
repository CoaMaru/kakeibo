// こあまる家：立ち上げの演出。ページを開いてすぐロゴを出し、ホームと同じメーターが点灯して、針がフルまで動いてからホームになる（読み込み画面のかわり）
(function(){
const css=document.createElement('style');css.textContent=`#nxS{position:fixed;inset:0;overflow:hidden;background:#05050c;color:#fff;z-index:2147483647;transition:opacity .35s;font-family:"Zen Kaku Gothic New","Murecho","Noto Sans JP",-apple-system,"Hiragino Sans",sans-serif}#nxS.out{opacity:0;pointer-events:none}
.nxCity{position:absolute;left:0;right:0;bottom:0;top:0;background:url(sky.svg) center top/100% auto no-repeat,#070711}
.nxCity .ss{position:absolute;left:84%;top:2.2%;width:78px;height:1.5px;border-radius:1px;background:linear-gradient(90deg,#fff,rgba(200,210,255,0));opacity:0;transform:rotate(-7deg);animation:nxSs 17s 5s linear infinite}@keyframes nxSs{0%{opacity:0;transform:rotate(-7deg) translateX(0)}.6%{opacity:1}4%{opacity:0;transform:rotate(-7deg) translateX(-300px)}100%{opacity:0;transform:rotate(-7deg) translateX(-300px)}}@media(prefers-reduced-motion:reduce){.nxCity .ss{display:none}}
.nxCity::before{content:"";position:absolute;inset:0 0 var(--lift,0px);background:url(night.svg) center bottom/100% auto no-repeat}
@media(min-aspect-ratio:1/2){.nxCity::before{background:linear-gradient(rgba(5,5,12,0) 52%,rgba(5,5,12,.8) calc(100% - 54vw),rgba(5,5,12,.8) calc(100% - 36vw),rgba(5,5,12,0) calc(100% - 30vw)),url(night.svg) center bottom/100% auto no-repeat}}
.nxCity::after{content:"";position:absolute;left:0;right:0;bottom:0;height:calc(var(--lift,0px) + 1px);background:#040308}
.nxSt{position:absolute;left:50%;top:0;width:390px;transform-origin:0 0}
#nxS img{position:absolute;left:155px;width:80px;height:auto;opacity:0;filter:drop-shadow(0 0 14px rgba(185,140,255,.55))}`;document.head.appendChild(css);
const safe=document.createElement('div');safe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)';document.body.appendChild(safe);
// 画面の大きさからの位置決め（ホームと立ち上げで同じものを使う）
window.nxL=function(){
  const w=innerWidth,h=innerHeight,cs=getComputedStyle(safe),st=parseFloat(cs.paddingTop)||0,sb=parseFloat(cs.paddingBottom)||0;
  const s=Math.min(w/390,h/700),H=h/s,lift=Math.max(0,sb/s+8-26),a=st/s+8,b=H-125-lift-554;
  return {s,top:Math.max(a-10,b<a?b:a+(b-a)*.2),lift,w,h,H,st,sb};
};
const ez=t=>t<0?0:t>1?1:t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, cl=t=>Math.max(0,Math.min(1,t));
const still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const s=document.createElement('div');s.id='nxS';s.setAttribute('aria-label','こあまる家');
s.innerHTML='<div class="nxCity"></div><div class="nxSt"><svg width="390" height="560" viewBox="0 0 390 560" aria-hidden="true" style="position:absolute;left:0;opacity:0"></svg><img src="logo-mark.webp" alt="" width="280" height="358"></div>';
document.body.appendChild(s);
const lg=s.querySelector('img'),sv=s.querySelector('svg');
const place=()=>{const L=window.nxL(),my=L.top+106;s.querySelector('.nxSt').style.transform=`translate(${-195*L.s}px,0) scale(${L.s})`;s.querySelector('.nxCity').style.setProperty('--lift',L.lift*L.s+'px');sv.style.top=L.top+'px';lg.style.top=(my-55)+'px';};
place();addEventListener('resize',place);
let hold=0,done=false,last=null,t=0,raf,loaded=false;
const boot=()=>{loaded=true;};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',boot):boot();
const gate=()=>{const a=document.getElementById('authGate');return a&&a.classList.contains('on');};
const end=()=>{if(done||!loaded)return;done=true;cancelAnimationFrame(raf);removeEventListener('resize',place);s.classList.add('out');setTimeout(()=>s.remove(),380);};
s.onclick=end;
// 0〜0.6 メーターがふわっと出る → ロゴを見せて待つ → 0.95〜1.75 針がフルまで → 1.85〜2.65 ホームと同じ場所まで戻る
const HOLD=.7;
const draw=q=>{const m=window.__nxDial?cl((q-.05)/.55):0,o=1-cl((q-.72)/.3);
  if(m>0)try{sv.innerHTML=window.__nxDial(ez((q-.95)/.8),ez((q-1.85)/.8));}catch(_){}
  sv.style.opacity=m;lg.style.opacity=o;lg.style.transform=`scale(${(.94+.06*o).toFixed(3)})`;};
if(still){draw(.7);const w=()=>loaded?setTimeout(end,900):setTimeout(w,100);w();return;}
draw(0);                                                   // まず、ロゴを出しておく
const f=n=>{if(done)return;if(last==null)last=n;let d=Math.min(.05,(n-last)/1000);last=n;
  if(!loaded){raf=requestAnimationFrame(f);return;}         // アプリの準備ができたら動き出す（途中でカクつかないように）
  if(t>=HOLD&&!gate()&&(hold<.5||(!window.__nxReady&&hold<4.8))){hold+=d;d=0;} // ロゴを少し見せる。データが読めるまではロゴのまま待つ
  t+=d;if(gate()&&t>HOLD){end();return;}
  draw(t);if(t>=2.8){end();return;}raf=requestAnimationFrame(f);};
raf=requestAnimationFrame(f);
setTimeout(()=>{loaded=true;},12000);setTimeout(()=>{loaded=true;end();},22000);
})();
