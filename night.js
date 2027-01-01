// こあまる家 v1.34.0：新しい見た目（立ち上げ・ホーム・出費入力）
// 計算・保存は今までのしくみをそのまま使う。ここでは表示と、今までのボタンを押す橋わたしだけをする。
(function(){
if(window.__night)return;window.__night=1;
const $=id=>document.getElementById(id),V='#b98cff';
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=n=>Math.abs(Math.round(+n||0)).toLocaleString('ja-JP');
const tx=id=>(($(id)||{}).textContent||'').trim();
const still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 見た目 ---------- */
const css=document.createElement('style');css.textContent=`
#bgfx{display:none!important}#fxCock *,#fxCock *::before,#fxCock *::after,#fxComm:not(.on) *,#jv:not(:has(.jv-pn.open)) *{animation:none!important}
#jvCv,#jv .jv-main,#jv .jv-top,#jv .jv-bar,#jv>.jv-ticker,#jvBar,#fxNote{display:none!important}
#nx,#nxE{position:fixed;inset:0;overflow:hidden;background:#05050c;color:#fff;font-family:"Zen Kaku Gothic New","Murecho","Noto Sans JP",-apple-system,"Hiragino Sans",sans-serif;-webkit-user-select:none;user-select:none;line-height:1.5}
#nx{z-index:55}#nxE{z-index:190;display:none}#nxE.on{display:block}
#jv:has(.jv-pn.open)~#nx{display:none}
#nx button,#nxE button{font-family:inherit;color:inherit;border:0;background:none;padding:0;margin:0;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#nx button:focus-visible,#nxE button:focus-visible,#nxE input:focus-visible{outline:2px solid #fff;outline-offset:2px}
.nxN{font-family:"Chakra Petch","Saira","NumFX","Zen Kaku Gothic New","Noto Sans JP",sans-serif;font-weight:600;line-height:1.2}
.nxCar{will-change:transform;backface-visibility:hidden;position:absolute;pointer-events:none;height:22px}.nxCar svg{display:block;overflow:visible}
.nxB{left:0;width:100px;transform:translateX(-120px)}.nxK{left:0;width:84px;transform:translateX(-120px)}
#nxCars{position:absolute;inset:0}.nxCar .bm{transition:opacity .15s}.nxCar.flash .bm{animation:nxFl .32s 3}@keyframes nxFl{0%,100%{opacity:1}50%{opacity:0}}.nxCar svg{transform-origin:12% 90%}.nxCar.kick svg{animation:nxKk .7s ease-out}@keyframes nxKk{0%{transform:none}25%{transform:rotate(-2.5deg)}100%{transform:none}}.nxCar .tr{opacity:0;transition:opacity .25s}.nxCar.fast .tr{opacity:1}
#nx .a{position:absolute}#nx small{font-size:12px;color:#dcdae6;display:block;line-height:1.5}
#nx .neg{color:#ff7a8e}
#nx .dp{width:102px;height:44px;box-sizing:border-box;border-radius:10px;text-align:center;border:1.4px solid transparent!important;background:linear-gradient(rgba(255,255,255,.055),rgba(255,255,255,0) 46%) padding-box,linear-gradient(#0d0a18,#07060d 60%,#130e22) padding-box,linear-gradient(155deg,#cfc7e6,#645c80 24%,#2b2540 52%,#81779f 80%,#3a3352) border-box!important;box-shadow:0 2px 8px rgba(0,0,0,.45),inset 0 0 0 1px rgba(0,0,0,.6)}
#nx .dp small{display:flex;align-items:center;justify-content:center;gap:3px;font-size:11px;font-weight:700;letter-spacing:.03em;line-height:15px;color:#efe8ff;margin-top:3px;white-space:nowrap}#nx .dp small svg{color:#c3a6ff;flex:none}#nx .dp>.nxN{font-size:17.5px;letter-spacing:.02em;line-height:22px;white-space:nowrap;text-shadow:0 0 9px rgba(185,140,255,.45)}#nx button.dp:active{filter:brightness(1.3)}
#nx .dw{left:32px;top:464px;width:160px;height:94px;text-align:left;display:flex;flex-direction:column;justify-content:space-between;align-items:stretch;padding:6px 9px 6px 11px!important}#nx .lp{flex:none;width:24px;height:24px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#c3a6ff;background:#0a0813;box-shadow:inset 0 0 0 1px #4a4263}#nx .dw.od .lp{color:#ff6b7e;background:radial-gradient(circle,rgba(255,92,108,.30),#0a0813 72%);box-shadow:inset 0 0 0 1px rgba(255,107,126,.65),0 0 9px rgba(255,92,108,.35)}#nx .lp svg{margin-top:-1px}
#nx #nxDue1{display:flex;justify-content:space-between;align-items:baseline;font-size:11.5px;letter-spacing:.03em;line-height:16px;font-weight:700;color:#efe8ff;white-space:nowrap;overflow:hidden}#nx .od #nxDue1>span:first-child{color:#ff8593}#nx #nxDue1 .dd{font-family:"Chakra Petch","Saira",sans-serif;color:#fff;font-size:13.5px;font-weight:600}#nx .no .lp{visibility:hidden}#nx .d3{display:flex;align-items:baseline;justify-content:space-between;gap:6px}#nx #nxDue5{flex:none;font-size:11.5px;font-weight:700;line-height:17px;color:#d9c4ff}#nx #nxDue2{min-width:0;font-size:13px;line-height:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#nx .d2{display:flex;align-items:center;justify-content:space-between;height:24px}#nx #nxDue3{font-size:21px;letter-spacing:.01em;line-height:24px;white-space:nowrap;text-shadow:0 0 10px rgba(185,140,255,.5)}#nx .d4{display:flex;align-items:center;justify-content:space-between;height:21px;font-size:11.5px;font-weight:700;color:#efe8ff}
#nx .tm{top:293px;width:108px;height:106px}#nx .tm span{position:absolute;left:19px;right:19px;top:40px;height:18px}#nx .tm small{position:absolute;left:0;right:0;top:91px;text-align:center;line-height:16px;font-size:12px;font-weight:700;letter-spacing:.05em;color:#fff;text-shadow:0 0 4px #07060d,0 0 8px #07060d}#nx #nxFw{left:205px;top:465px;width:153px}#nx .fu{display:block;width:153px;height:42px;text-align:left}#nx .fu+.fu{margin-top:8px}#nx .fp{flex:none;display:flex}#nx .fb{flex:1;display:block}#nx .fb{display:flex!important;justify-content:space-between;align-items:flex-start;margin-top:3px}#nx .fb i{font-style:normal;font-size:11px;line-height:17px;font-weight:700}#nx .fb svg{display:block}#nx .fu{filter:drop-shadow(0 0 3px rgba(5,4,14,.95)) drop-shadow(0 0 7px rgba(5,4,14,.8))}#nx .f1{display:flex;align-items:baseline;justify-content:space-between;line-height:15px}#nx .f1 b{font-size:13px;font-weight:700;letter-spacing:.05em;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#nx .fk{font-size:14px;white-space:nowrap}#nx .fk i{font-style:normal;font-size:11px;color:#fff;margin:0 1px}#nx .f3{display:flex;justify-content:space-between;height:11px;line-height:11px}#nx .f3 i{font-style:normal;font-size:10.5px;font-weight:700;color:#fff}
#nx #nxLiv,#nx #nxUnp,#nx #nxInM{height:18px;line-height:18px;text-align:center;white-space:nowrap;letter-spacing:-.02em;font-family:"Chakra Petch","Saira","NumFX","Zen Kaku Gothic New","Noto Sans JP",sans-serif!important;text-shadow:none!important;-webkit-text-fill-color:currentColor!important;color:#fff!important}#nx #nxLiv.low,#nx #nxUnp.low,#nx #nxInM.low{color:#ff7a8e!important}
#nxLk{min-width:26px;height:18px;margin:-1px 0!important;border-radius:9px;background:#32264e!important;align-items:center;justify-content:center;font-size:11px;font-weight:700;padding:0 6px!important;position:relative}#nxLk::after{content:"";position:absolute;inset:-14px -8px}#nxLk svg{width:12px;height:12px}#nxLk.sure{background:#ff5c7a!important}
#nxV,#nxRoad{pointer-events:none}#nxV .nv{pointer-events:auto}
#nxM{position:absolute;left:0;top:0;overflow:visible}
#nx .ar{width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:#dcc8ff}
#nx .nv{position:absolute;height:54px;border-radius:27px;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px;background:#221a36;color:#e9ddff}
#nx .nv.m{background:${V};color:#17082e}
#nx .nv:active,#nxE .go:active{filter:brightness(1.15)}
#nxE .mt{box-sizing:border-box;border:1.4px solid transparent!important;background:linear-gradient(rgba(255,255,255,.055),rgba(255,255,255,0) 46%) padding-box,linear-gradient(#0d0a18,#07060d 60%,#130e22) padding-box,linear-gradient(155deg,#cfc7e6,#645c80 24%,#2b2540 52%,#81779f 80%,#3a3352) border-box!important;box-shadow:0 2px 8px rgba(0,0,0,.45),inset 0 0 0 1px rgba(0,0,0,.6)}
#nxE .cg{border-radius:14px;overflow:hidden;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:1fr 1fr}#nxE .cg .chip{height:100%;border-radius:0;border:0;box-shadow:inset -1px 0 0 rgba(185,140,255,.13),inset 0 1px 0 rgba(185,140,255,.13)}
#nxE .chip{height:44px;border-radius:9px;background:none;border:0;color:#cdc8dc;font-size:14px;white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis;padding:0 3px;display:flex;align-items:center;justify-content:center;gap:5px;position:relative;transition:color .15s}#nxE .chip svg{width:17px;height:17px;flex:none;stroke-width:1.6;color:#a78fd6}
#nxE .mo .chip{box-sizing:border-box;border:1.2px solid transparent;border-radius:11px;background:linear-gradient(rgba(255,255,255,.08),rgba(255,255,255,0) 50%) padding-box,linear-gradient(#171225,#0b0914) padding-box,linear-gradient(165deg,#8f86ab,#443d5a 30%,#1d1829 62%,#4d4566) border-box}#nxE .mo .chip.on{background:radial-gradient(ellipse at 50% 115%,rgba(185,140,255,.62),rgba(185,140,255,.10) 78%) padding-box,linear-gradient(#171225,#0b0914) padding-box,linear-gradient(165deg,#d9c2ff,#7a55c0) border-box}
#nxE .chip.on{color:#fff;font-weight:700;background:radial-gradient(ellipse at 50% 115%,rgba(185,140,255,.62),rgba(185,140,255,.10) 78%)}#nxE .chip.on::after{content:"";position:absolute;left:18%;right:18%;bottom:3px;height:2.5px;border-radius:2px;background:#d9c2ff;box-shadow:0 0 8px 1px ${V}}#nxE .chip.on svg{color:#fff;filter:drop-shadow(0 0 4px ${V})}
#nxE .bar{border-radius:14px}
#nxE #nxEn{position:absolute;left:20px;width:350px;height:46px;border-radius:14px;overflow:hidden;display:flex;z-index:2}#nxE #nxEn button{flex:1;height:100%;font-size:14px;font-weight:700;color:#e6dcff;display:flex;align-items:center;justify-content:center;gap:6px}#nxE #nxEn button+button{box-shadow:inset 1px 0 0 rgba(185,140,255,.18)}#nxE #nxEn svg{color:#a78fd6}#nxE #nxEn button:active{background:radial-gradient(ellipse at 50% 115%,rgba(185,140,255,.62),rgba(185,140,255,.10) 78%)}
#nxE .st{position:absolute;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:transform .12s}#nxE .st:active{transform:scale(.94)}#nxE .st svg{position:absolute;inset:0;width:100%;height:100%}#nxE .st b{position:relative;top:-8px;font-size:19px;font-weight:700;letter-spacing:.08em;padding-left:.08em}#nxE .st.rd svg{filter:drop-shadow(0 0 9px rgba(185,140,255,.7))}
#nxE .md{height:44px;padding:0 10px;font-size:15px;color:#8f8aa3;position:relative}#nxE .md.on{color:#fff;font-weight:700}#nxE .md.on::after{content:"";position:absolute;left:10px;right:10px;bottom:5px;height:2px;border-radius:1px;background:${V};box-shadow:0 0 8px ${V}}
#nxE .pay{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;flex:1;min-width:0}#nxE .pay::-webkit-scrollbar{display:none}#nxE .pay{height:44px;align-items:center;gap:2px}#nxE .pay .chip{flex:1 0 auto;min-width:64px;height:43px;padding:0 14px;overflow:visible;border-radius:0}
#nxE .key{height:100%;box-sizing:border-box;font-family:"Chakra Petch","Saira","NumFX",sans-serif!important;font-size:27px;font-weight:500;color:#fff;border-radius:12px;border:1.2px solid transparent!important;background:linear-gradient(rgba(255,255,255,.10),rgba(255,255,255,0) 50%) padding-box,linear-gradient(#1b1629,#0b0914 70%,#110d1d) padding-box,linear-gradient(165deg,#8f86ab,#443d5a 30%,#1d1829 62%,#4d4566) border-box!important;box-shadow:0 3px 7px rgba(0,0,0,.55),inset 0 -2px 3px rgba(0,0,0,.45);transition:transform .08s,box-shadow .08s}#nxE .key:active{transform:translateY(1.5px) scale(.98);box-shadow:0 0 14px rgba(185,140,255,.75),inset 0 0 16px rgba(185,140,255,.55);color:#f0e4ff}
#nxE .gs{display:flex;border-radius:14px;overflow:hidden;height:46px}#nxE .gf{flex:1;min-width:0;height:100%;position:relative;text-align:center;line-height:1.2;box-shadow:inset 1px 0 0 rgba(185,140,255,.16)}#nxE .gf:first-child{box-shadow:none}#nxE .gf small{display:block;font-size:11px;font-weight:700;color:#dcd2f2;white-space:nowrap}#nxE .gf span{display:block;font-size:15.5px;color:#fff;white-space:nowrap}#nxE .gf i{font-style:normal;font-size:11px;margin-left:1px}#nxE .gf em{font-style:normal;color:#8d87a3}#nxE .gf.on{background:radial-gradient(ellipse at 50% 115%,rgba(185,140,255,.62),rgba(185,140,255,.10) 78%)}#nxE .gf.on::after{content:"";position:absolute;left:18%;right:18%;bottom:2px;height:2.5px;border-radius:2px;background:#d9c2ff;box-shadow:0 0 8px 1px ${V}}
#nxE .memo{box-sizing:border-box;height:44px;border-radius:14px!important;color:#fff;font:400 16px "Zen Kaku Gothic New","Murecho","Noto Sans JP",sans-serif;padding:0 14px;-webkit-user-select:text;user-select:text}#nxE .memo::placeholder{color:#b0acbe;opacity:1}
#nxE .ndl{transition:transform .35s cubic-bezier(.2,.8,.2,1)}
#nxY{position:fixed;inset:0;z-index:185;display:none;flex-direction:column;background:linear-gradient(rgba(5,4,12,.80),rgba(5,4,12,.80)),url(night.svg) center bottom/100% auto no-repeat,#05050c;color:#fff;font-family:"Murecho","Noto Sans JP",-apple-system,"Hiragino Sans",sans-serif;line-height:1.5}#nxY.on{display:flex}
#nxY button{font-family:inherit;color:inherit;border:0;background:none;padding:0;margin:0;touch-action:manipulation;-webkit-tap-highlight-color:transparent}#nxY button:focus-visible{outline:2px solid #fff;outline-offset:2px}
#nxY .hd{flex:none;display:flex;align-items:center;justify-content:space-between;padding:calc(8px + env(safe-area-inset-top)) 8px 4px 20px}#nxY .hd b{font-size:18px}#nxY .x{width:48px;height:48px;display:flex;align-items:center;justify-content:center}
#nxYB{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 20px calc(28px + env(safe-area-inset-bottom))}#nxYB>*{max-width:480px;margin-left:auto;margin-right:auto}
#nxY h3{font-size:13px;font-weight:700;color:#dcc8ff;margin:18px auto 2px;padding:0;border:0;letter-spacing:0}#nxY h3.od{color:#ff9aa8}
#nxY .r{border-bottom:1px solid #37304d;padding:8px 0}#nxY .l{display:flex;align-items:center;gap:8px;min-height:48px}
#nxY .ck{flex:none;width:44px;height:44px;margin-left:-8px;display:flex;align-items:center;justify-content:center}#nxY .ck i{width:26px;height:26px;border-radius:50%;box-sizing:border-box;border:2px solid #8f86a8;display:flex;align-items:center;justify-content:center;color:#17082e}#nxY .ck.on i{background:${V};border-color:${V}}
#nxY .t{flex:1;min-width:0}#nxY .t b{display:block;font-size:15px;font-weight:600;overflow-wrap:anywhere}#nxY .t span{font-size:12px;color:#c9c5d6}#nxY .r.od .t span em{color:#ff9aa8;font-style:normal}
#nxY .y{flex:none;font-size:18px}#nxY .tr{flex:none;width:44px;height:44px;margin-right:-10px;display:flex;align-items:center;justify-content:center;color:#c9c5d6}#nxY .sp{flex:none;width:34px}
#nxY .q{padding:4px 0 8px;font-size:14px;color:#f2eff8}#nxY .q div{display:flex;gap:8px;margin-top:8px}#nxY .q button{flex:1;height:46px;border-radius:23px;background:#32264e;font-size:15px;font-weight:700}#nxY .q .d{background:#ff6b6b;color:#25040a}
#nxY h3.mh{display:flex;align-items:center;gap:8px;font-size:15px;color:#ffd66b;margin-top:10px}#nxY .mh span{background:#ffd66b;color:#2a1c00;padding:3px 10px;border-radius:12px;font-size:13px}#nxY .mp{margin:10px 0 0;font-size:13px;color:#c9c5d6}#nxY .mc{border:1px solid rgba(255,214,107,.6);border-radius:18px;background:rgba(255,214,107,.06);padding:8px 14px 12px;margin:8px 0 12px}#nxY .mc .lo{border-top:1px solid rgba(255,214,107,.25)}#nxY .ms{font-size:13px;color:#c9c5d6;margin-top:2px}#nxY .mw{font-size:13px;color:#ffd66b;margin:2px 0 0}#nxY .mq{display:flex;gap:8px;margin-top:8px}#nxY .mq button{flex:1;height:46px;border-radius:23px;border:1px solid #6a6284;font-size:14px}#nxY .mq .ok{flex:2;border-color:${V};background:${V};color:#17082e;font-weight:700}
#nxYM{flex:none;text-align:center;font-size:14px;color:#ffd66b;min-height:22px;padding:0 20px}#nxY .nt{font-size:13px;color:#c9c5d6;margin-top:18px}
/* ほかの画面の背景もそろえる */
#inSheet .bx,#stSheet .bx,#gaSheet .bx,#exSheet .bx{background:linear-gradient(rgba(5,4,12,.80),rgba(5,4,12,.80)),url(night.svg) center bottom/100% auto no-repeat fixed,#05050c!important}
#sbSheet .bx{background:#0b0818!important}
@media (prefers-reduced-motion: reduce){.nxB{transform:translateX(60px)}.nxK{transform:translateX(210px)}#nxE .ndl{transition:none}}
`;document.head.appendChild(css);

/* ---------- メーターを描く ---------- */
const pol=(cx,cy,r,d)=>{const a=d*Math.PI/180;return (cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1);};
const arc=(cx,cy,r,a,b,x)=>b-a<.3?'':`<path d="M${pol(cx,cy,r,a)}A${r} ${r} 0 ${b-a>180?1:0} 1 ${pol(cx,cy,r,b)}" fill="none" ${x}/>`;
/* メーター3つ：真ん中＝利用可能額（のこり）、左＝今日使った額、右＝この期間に使った額 */
let DF=0,DTX='¥0',UF=0,UTX='¥0'; // DF・DTX＝今日（左のメーター）、UF・UTX＝この期間（右のメーター）
// メーターの針（マルが選んだ「銀と紫の光」）。r0＝根元、r1＝先、a＝向き、w＝根元の太さの半分、warn＝注意のときは赤。根元は銀で、先が紫に光る剣の形
function ndl(cx,cy,r0,r1,a,w,warn){const L=r1-r0,k=r0+L*.13,m=r0+L*.42,h=w*(1-(m-k)/(r1-k)),f=x=>x.toFixed(2),g=warn?'#ff3b52':'#a56bff',
  P=e=>`M${f(r0-e*.6)} 0L${f(k)} ${f(-w-e)}L${f(r1+e)} ${f(-.35-e*.35)}V${f(.35+e*.35)}L${f(k)} ${f(w+e)}Z`,H=y=>`M${f(r0)} 0L${f(k)} ${f(y*w)}L${f(m)} ${f(y*h)}V0Z`;
  return `<g transform="translate(${cx} ${cy}) rotate(${f(a)})"><path d="${P(w*1.5+1)}" fill="${g}" opacity=".12"/><path d="${P(w*1.05+.7)}" fill="${g}" opacity=".17"/><path d="${P(w*.7+.4)}" fill="${g}" opacity=".25"/><path d="${P(w*.3+.5)}" fill="#07060d"/><path d="${H(-1)}" fill="#fff"/><path d="${H(1)}" fill="#9088ad"/><path d="M${f(m)} ${f(-h)}L${f(r1)} -.4V.4L${f(m)} ${f(h)}Z" fill="${g}"/><path d="M${f(m+L*.05)} 0H${f(r1)}" stroke="${warn?'#ffe3e6':'#fff'}" stroke-width="${f(w*.42)}" stroke-linecap="round"/>${w>2.5?`<path d="M${f(m)} ${f(-h-.2)}V${f(h+.2)}" stroke="#07060d" stroke-width=".8"/>`:''}</g>`;}
function mgauge(cx,cy,R,q,labs,isRed,warn,id,mid,sub){const sm=R<80,ty=R<45,P=(r,d)=>pol(cx,cy,r,d),A=x=>135+270*x,v=A(q),col=warn?'#ff6b6b':V;
  const arc2=(r,a,b,x)=>b-a<.3?'':`<path d="M${P(r,a)}A${r} ${r} 0 ${b-a>180?1:0} 1 ${P(r,b)}" fill="none" ${x}/>`;
  let o=`<defs><radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${R-4}"><stop offset=".58" stop-color="${col}" stop-opacity="0"/><stop offset="1" stop-color="${col}"/></radialGradient></defs><circle cx="${cx}" cy="${cy}" r="${R+(sm?6.5:10)}" fill="url(#tgF)" stroke="url(#tgB)" stroke-width="${sm?2.400:3.400}"/><circle cx="${cx}" cy="${cy}" r="${R+(sm?4.6:7.6)}" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="1.200"/>`;
  if(q>.004)for(let k=0;k<32;k++){const a=A(0)+(v-A(0))*Math.pow(k/32,.8);o+=`<path d="M${cx} ${cy}L${P(R-4,a)}A${R-4} ${R-4} 0 ${v-a>180?1:0} 1 ${P(R-4,v)}Z" fill="url(#${id})" opacity=".0235"/>`;}
  o+=arc2(R+(sm?1.5:3),A(0),A(1),'stroke="#4a465a" stroke-width="2"')+arc2(R+(sm?1.5:3),A(0),v,`stroke="${col}" stroke-width="${sm?3.5:5}" stroke-linecap="round"`);
  const n=sm?20:50;
  for(let i=0;i<=n;i++){const x=i/n,M=i%5===0,lit=x<=q+.0001,red=isRed(x);
    if(Math.abs(x-q)>=.013)o+=`<path d="M${P(R-(sm?2:3),A(x))}L${P(R-(M?(ty?7:sm?9:14):(ty?4:sm?5:8)),A(x))}" stroke="${lit?(red?'#ff6b6b':'#fff'):'#686474'}" stroke-width="${M?(sm?1.8:2.6):(sm?.9:1.3)}"/>`;}
  labs.forEach(([x,t])=>{if(!sm&&Math.abs(x-q)<.022)return;const p=P(R-(ty?14.5:sm?17:24),A(x)).split(' '),lit=x<=q+.0001,red=isRed(x);o+=`<text x="${p[0]}" y="${+p[1]+(sm?3:4.4)}" text-anchor="middle" font-family="'Chakra Petch',Saira,sans-serif" font-size="${ty?8:sm?8.5:12}" font-weight="500" fill="${lit?(red?'#ff9a9a':'#fff'):'#a5a2b2'}">${t}</text>`;});
  o+=ndl(cx,cy,ty?R-14.5:sm?R-20:R-40,R+(ty?3.5:sm?4:6),v,ty?1.9:sm?2.2:3.1,warn);
  if(mid!=null)o+=`<text x="${cx}" y="${cy+5.5}" text-anchor="middle" font-family="'Chakra Petch',Saira,sans-serif" font-size="${ty?13.5:15}" font-weight="500" fill="${warn?'#ff6b7e':'#fff'}">${mid}</text><text x="${cx}" y="${(cy+R*.84).toFixed(1)}" text-anchor="middle" font-family="'Chakra Petch',Saira,sans-serif" font-size="7.800" font-weight="500" letter-spacing="1" fill="#e6dcff">${sub}</text>`;
  return o;}
// GR86のエンジンスタートボタンふう。g＝ふちのグラデの名前、on＝光っているか
// ホームのまん中のボタン：OUT（出費）／IN（収入）。リングは左の紫＝出費、右の緑＝収入（入力画面の切りかえと同じ色）
const TGI=`<path d="M48 11.5A36.5 36.5 0 0 0 48 84.5" stroke="#c9a4ff" stroke-width="3"/><path d="M48 11.5A36.5 36.5 0 0 1 48 84.5" stroke="#4be0a0" stroke-width="3"/><g text-anchor="middle" fill="#fff" font-family="'Chakra Petch',Saira,sans-serif" font-size="19" font-weight="600" letter-spacing="1.1"><text x="48.500" y="45">OUT</text><text x="48.500" y="69">IN</text></g><path d="M31 50.5H65" stroke="#6a6480" stroke-width="1.2"/>`;
const startB=(g,on)=>`<svg viewBox="0 0 96 96" fill="none" aria-hidden="true"><defs><linearGradient id="${g}R" x1=".15" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".25" stop-color="#c3c5cc"/><stop offset=".5" stop-color="#7d7f88"/><stop offset=".72" stop-color="#e9ebf0"/><stop offset="1" stop-color="#8a8c95"/></linearGradient><linearGradient id="${g}Q" x1=".8" y1="1" x2=".2" y2="0"><stop offset="0" stop-color="#f4f6fa"/><stop offset=".5" stop-color="#8e929c"/><stop offset="1" stop-color="#d8dbe2"/></linearGradient><radialGradient id="${g}K" cx=".5" cy=".1" r="1"><stop offset="0" stop-color="#33343a"/><stop offset=".45" stop-color="#141417"/><stop offset="1" stop-color="#060607"/></radialGradient></defs><circle cx="48" cy="48" r="46.500" fill="url(#${g}R)" stroke="#050506" stroke-width="1.500"/><circle cx="48" cy="48" r="42.500" fill="#0a0a0c"/><circle cx="48" cy="48" r="41.300" fill="url(#${g}Q)"/>${on?`<circle cx="48" cy="48" r="35.400" stroke="${V}" stroke-width="2.600" style="filter:drop-shadow(0 0 4px ${V})"/>`:''}<circle cx="48" cy="48" r="34" fill="url(#${g}K)" stroke="#000" stroke-width="1.500"/><text text-anchor="middle" font-family="'Chakra Petch',Saira,sans-serif" font-size="8.500" font-weight="500" letter-spacing=".8" fill="${on?'#fff':'#9a9aa3'}"><tspan x="48.400" y="64.500">START</tspan><tspan x="48.400" y="73">STOP</tspan></text></svg>`;
// 3連メーター：後付けの3連メーターふう。金属のふち・黒い文字盤・細い光の線・まん中の上に小さいアイコン。zone＝赤い範囲 [始まり,終わり]
const TRIDEF=`<defs><linearGradient id="tgB" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#d9d2ee"/><stop offset=".28" stop-color="#6a6285"/><stop offset=".55" stop-color="#2b2540"/><stop offset=".8" stop-color="#857ba6"/><stop offset="1" stop-color="#3a3352"/></linearGradient><radialGradient id="tgF"><stop offset="0" stop-color="#07060d"/><stop offset=".62" stop-color="#0a0813"/><stop offset="1" stop-color="#241b3d"/></radialGradient><linearGradient id="tgS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
function sgauge(cx,cy,R,q,warn,n,zone){const c=warn?'#ff6b7e':V,A=x=>135+270*x,v=A(q),r=R-6;
  let o=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#tgF)" stroke="url(#tgB)" stroke-width="2.400"/><circle cx="${cx}" cy="${cy}" r="${R-2}" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="1.200"/>`;
  o+=arc(cx,cy,r,135,405,'stroke="#463d60" stroke-width="1.600"')+(zone?arc(cx,cy,r,A(zone[0]),A(zone[1]),'stroke="#ff5c6c" stroke-width="1.800" opacity=".85"'):'');
  o+=arc(cx,cy,r,135,v,`stroke="${c}" stroke-width="7" opacity=".22"`)+arc(cx,cy,r,135,v,`stroke="${c}" stroke-width="2.600" stroke-linecap="round"`);
  for(let i=0;i<=20;i++){const x=i/20,M=i%5===0,l=q>0&&x<=q+.0001;o+=`<path d="M${pol(cx,cy,r-2.5,A(x))}L${pol(cx,cy,r-(M?7.5:5),A(x))}" stroke="${l?'#fff':M?'#aaa3c2':'#6f6889'}" stroke-width="${M?1.500:.8}"/>`;}
  for(const [x,t,a,d] of [[0,'0',-15,16],[.5,'50',0,-22.5],[1,'100',14.5,16]])o+=`<text x="${cx+a}" y="${cy+d+2.8}" text-anchor="middle" font-family="'Chakra Petch',Saira,sans-serif" font-size="7.800" font-weight="500" fill="${q>=x?'#fff':'#aaa3c2'}">${t}</text>`;
  o+=ndl(cx,cy,r-13.5,r+3,v,1.8,warn);
  return o+`<path d="M${pol(cx,cy,R-3,200)}A${R-3} ${R-3} 0 0 1 ${pol(cx,cy,R-3,340)}Q${cx} ${cy-R*.42} ${pol(cx,cy,R-3,200)}Z" fill="url(#tgS)"/>`;}
// メインの下側：BALANCE の文字と、残りが収入の何％かの小さい表示窓（車の距離計ふう）
const mainTx=(q,low)=>`<text x="195" y="134" text-anchor="middle" font-family="'Chakra Petch',Saira,sans-serif" font-size="10" font-weight="500" letter-spacing="2.600" fill="#e6dcff" dx="1.300">BALANCE</text><rect x="171" y="154" width="48" height="20" rx="4" fill="#05040b" stroke="#6a6285" stroke-width="1"/><rect x="172.500" y="155.500" width="45" height="8" rx="2.500" fill="#fff" opacity=".05"/><text x="195" y="168.600" text-anchor="middle" font-family="'Chakra Petch',Saira,sans-serif" font-size="13" font-weight="500" letter-spacing=".5" fill="${low?'#ff7a8e':'#fff'}">${Math.round(q*100)}<tspan font-size="9.500" fill="#c3a6ff" dx="1.500">%</tspan></text>`;
function dial(f,low){
  let o=mgauge(195,106,88,f,[...Array(11)].map((_,i)=>[i/10,i]),x=>x<=.2,low,'nxw')+mainTx(f,low);
  o+=mgauge(54,204,40,DF,[[0,'0'],[.5,'50'],[1,'100']],x=>x>=.8,DF>=.8,'nxw2',DTX,'TODAY ›');
  o+=mgauge(336,204,40,UF,[[0,'0'],[.5,'50'],[1,'100']],x=>x>=.8,UF>=.8,'nxw3',UTX,'PERIOD ›');
  return o;
}
let TRI=[0,0,0],TRIW=false;const LINES2='M32 286H138L148 292H242L252 286H358M32 408H138L148 402H242L252 408H358';
/* 立ち上げ用：ホームと同じ6つのメーターと線。6本の針を、フルまで → 今の場所へ。k＝0→1でフルまで、b＝0→1で今の場所まで戻る */
window.__nxDial=(k,b)=>{const q=f=>k<1?k:1-(1-f)*b,back=k>=1&&b>0;
  return TRIDEF+mgauge(195,106,88,q(tgt),[...Array(11)].map((_,i)=>[i/10,i]),x=>x<=.2,back&&lowF,'nsw')+mainTx(q(tgt),back&&lowF)
    +mgauge(54,204,40,q(DF),[[0,'0'],[.5,'50'],[1,'100']],x=>x>=.8,back&&DF>=.8,'nsw2','','TODAY ›')
    +mgauge(336,204,40,q(UF),[[0,'0'],[.5,'50'],[1,'100']],x=>x>=.8,back&&UF>=.8,'nsw3','','PERIOD ›')
    +`<path d="${LINES2}" fill="none" stroke="${V}" stroke-width="1.5"/>`+sgauge(75,346,47,q(TRI[0]),false,0)+sgauge(195,346,47,q(TRI[1]),back&&TRIW,1,[0,.2])+sgauge(315,346,47,q(TRI[2]),false,2,[.8,1]);};
const ringT=v=>{const m=String(v||'').replace(/[,\s]/g,'').match(/^([−-]?)¥(\d+)$/);return m&&+m[2]>=1e5?(m[1]?'−':'')+man1(+m[2]):v||'—';},ringF=(e,t)=>{e.textContent=t;const n=t.length+(t.includes('万')?1:0);e.style.fontSize=(n>8?11:n>7?12:n>6?13:14)+'px';e.classList.toggle('low',/^[−-]/.test(t));};
const ic=(p,w)=>`<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const FUEL='<path d="M5 20V5a1.500 1.500 0 0 1 1.500-1.500h6A1.500 1.500 0 0 1 14 5v15M3.500 20h12M5 10h9M14 12h2a1.500 1.500 0 0 1 1.500 1.500V17a1.500 1.500 0 0 0 3 0V9l-3-3"/>';

/* ---------- ガソリンの残り（車2台） ----------
   基準の残量に、給油した量を足して、1日ごとに「1日に走る距離 ÷ 燃費」だけ減らす。
   S.fuel[w]＝{lv:合わせたときの残量L, at:日付, ts, day:1日に走るkm, tank}。合わせていなければ、いちばん古い給油から計算する */
const FT={me:{tank:50,eff:10.6,ppl:178},ko:{tank:36,eff:15.9,ppl:178}},FN={me:12,ko:8}; // FN＝目盛りの数（本物の車と同じ。マルの指定）。タンクはカタログの値（GR86 50L、PASSO M700A 2WD 36L。4WDは38L）
/* 目盛りを実車のメーターに合わせる。FG＝車に出た「あと何km」と、そのとき光っていた目盛りの割合（2026-12-27の写真。GR86は12個、PASSOは8個） */
const FG={me:[[88,3/12],[397,10/12]],ko:[[45,1/8],[348,6/8]]};
function fuPts(w,tank,eff,rsv){const [[a,p],[b,q]]=FG[w],A=a/eff+rsv,B=b/eff+rsv;return B>tank*.97?[[0,0],[tank,1]]:[[0,0],[rsv,Math.max(.01,p-a*(q-p)/(b-a))],[A,p],[B,q],[tank,1]];}
// 残量L → 目盛りの割合（i=0,o=1）。逆は（i=1,o=0）
function fuMap(P,v,i,o){for(let n=1;n<P.length;n++)if(v<=P[n][i]||n===P.length-1){const a=P[n-1],b=P[n];return a[o]+(Math.min(v,b[i])-a[i])*(b[o]-a[o])/(b[i]-a[i]);}}
const fuN=w=>{const n=((S.carNames||{})[w]||'').trim();return w==='ko'?(!n||n==='パッソ'?'PASSO':n):n||'GR86';};
function fuelOf(w){const D=FT[w],C=(S.fuel||{})[w]||{},dn=d=>Math.round(new Date(d+'T00:00')/864e5),td=dn(todayStr),num=v=>v===''||v==null?NaN:+v;
  const F=(EXP||[]).filter(e=>e&&e.date&&e.category==='ガソリン'&&(e.car==='ko'?'ko':'me')===w&&dn(e.date)<=td).sort((a,b)=>a.date.localeCompare(b.date)||(+a.ts||0)-(+b.ts||0));
  const O=F.filter(e=>+e.odo>0&&+e.liters>0);let he=0,hd=0;if(O.length>1){const a=O[0],b=O[O.length-1],km=b.odo-a.odo,li=O.slice(1).reduce((x,e)=>x+ +e.liters,0),dd=dn(b.date)-dn(a.date);if(km>0){he=km/li;if(dd>=3)hd=km/dd;}}
  let fx=0;try{fx=window.fxGasEff&&fxGasEff(w)||0;}catch(_){}
  const ce=+(S.carEff||{})[w]||0,[elo,ehi]=(window.GASOK||{})[w]||[3,60],ok=v=>v>=elo&&v<=ehi?v:0,eff=ce||ok(fx)||ok(he)||D.eff,day=+C.day>0?+C.day:hd>0&&hd<500?hd:20,tank=+C.tank>0?+C.tank:D.tank,per=day/eff,rsv=tank*.06; // rsv＝車の「あと何km」に入らない分（2026-12-27のGR86の実測：残り88kmで3目盛り→28.09L→397kmで10目盛り）
  const pp=F.filter(e=>+e.liters>0&&+e.amount>0).slice(-3),ppl=pp.length?pp.reduce((a,e)=>a+e.amount/e.liters,0)/pp.length:D.ppl;
  let lv=null,d=0,E=F;if(C.at&&C.lv!=null){lv=+C.lv;d=dn(C.at);E=F.filter(e=>e.date>C.at||e.date===C.at&&(+e.ts||0)>(+C.ts||0));}else E=F.filter(e=>td-dn(e.date)<=120);
  for(const e of E){const x=dn(e.date),L=+e.liters>0?+e.liters:(+e.amount||0)/ppl,rg=num(e.range);lv=rg>=0?rg/eff+rsv:lv==null?tank*.15:Math.max(0,lv-per*(x-d));lv=Math.min(tank,lv+L);const af=num(e.after);if(af>0)lv=af/eff+rsv;d=x;} // after＝給油後に車に出た「あと何km」
  if(lv!=null)lv=Math.max(0,lv-per*(td-d));
  const pts=fuPts(w,tank,eff,rsv);
  return {lv,tank,eff,day,per,ppl,pts,fn:FN[w],seg:lv==null?-1:lv<=.05?0:Math.min(FN[w],Math.max(1,Math.ceil(fuMap(pts,lv,0,1)*FN[w]-.02))),km:lv==null?0:Math.floor(Math.max(0,lv-rsv)*eff+.05),last:F[F.length-1]||null,
    es:ce?'自分で入力':ok(fx)||ok(he)?'給油の記録から':'目安',ds:+C.day>0?(+C.cm>0?'通勤から計算':'自分で入力'):hd>0&&hd<500?'給油の記録から':'目安'};}
const fuCol=n=>n<=1?'#ff6b6b':n<=2?'#ffb35c':'#fff';
function fuBar(n,W,F){const c=fuCol(n),H=17,gp=2,bw=(W-gp*(F-1))/F;let o='';for(let i=0;i<F;i++)o+=`<rect x="${((bw+gp)*i).toFixed(2)}" y="2" width="${bw.toFixed(2)}" height="15" rx="1.2" fill="${i<n?c:i<1?'#5a2f42':'#3a3450'}"/>`; // 本物のメーターと同じ、すき間の細いブロック
  return o+`<path d="M0 ${H+3.5}H${W}M.7 ${H+3.5}v3M${W/2} ${H+3.5}v3M${W-.7} ${H+3.5}v3" stroke="#d3b8ff" stroke-width="1.6" fill="none"/>`;}
function fuBox(w){const f=fuelOf(w),n=f.seg,low=n>=0&&n<=1,W=128;$('nxF'+w).innerHTML=`<span class="f1"><b>${E(fuN(w))}</b><span class="nxN fk"${low?' style="color:#ff7a8e"':''}>${n<0?'<i style="color:#c3a6ff">残りを設定</i>':f.km+'<i>km</i>'}</span></span><span class="fb"><i>E</i><svg viewBox="0 0 ${W} 22" width="${W}" height="22" aria-hidden="true">${fuBar(n,W,f.fn)}</svg><i>F</i></span>`;
  $('nxF'+w).setAttribute('aria-label',fuN(w)+'のガソリン。'+(n<0?'まだ残りがわからないよ':f.fn+'目盛りのうち'+n+'。あと約'+f.km+'キロ'));}

/* ---------- ホーム ---------- */
const home=document.createElement('div');home.id='nx';
home.innerHTML=`<div class="nxCity"><i class="ss"></i></div><div class="nxSt" id="nxRoad"><div id="nxCars"><div class="nxCar nxK" style="bottom:96px" aria-hidden="true"><svg width="84" height="22" viewBox="0 0 84 22" style="overflow: visible"><defs><linearGradient id="bk2" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#ffe9c0" stop-opacity=".6"/><stop offset="1" stop-color="#ffe9c0" stop-opacity="0"/></linearGradient><linearGradient id="sk" gradientUnits="userSpaceOnUse" x1="-56" x2="2" y1="0" y2="0"><stop offset="0" stop-color="#ff4a5e" stop-opacity="0"/><stop offset="1" stop-color="#ff4a5e" stop-opacity=".8"/></linearGradient></defs><path class="tr" d="M-56 10.800H2" stroke="url(#sk)" stroke-width="1.500"/><path d="M39 12.500L82 13V19.500L39 14.500Z" fill="url(#bk2)"/><path d="M1.600 16.500C1.100 13.500 1.200 10.500 2.200 8.600L4.600 4C5.200 3 6 2.600 7.200 2.500C13 2 19 2 23 2.700C25.500 3.200 28.500 6 31 8.600C34.500 9 37.800 9.800 39.200 11.200C40 12.300 40 15 39.600 16.700H2.400Z" fill="#1b1b24" stroke="#9c97ba" stroke-width=".7"/><path d="M4.600 8.500L6.300 4.700C6.600 4.200 7 4 7.600 3.900L12.600 3.600V8.500ZM13.800 3.600C17 3.500 20 3.600 22.300 4C24.300 4.500 26.500 6.500 28.400 8.500H13.800Z" fill="#54607e"/><path d="M2.200 11.200H38.800" stroke="#5d5a72" stroke-width=".6"/><path d="M13.200 9V16" stroke="#5d5a72" stroke-width=".5"/><circle cx="8.800" cy="16.300" r="3.500" fill="#050508" stroke="#5d5a72" stroke-width=".5"/><circle cx="31.800" cy="16.300" r="3.500" fill="#050508" stroke="#5d5a72" stroke-width=".5"/><circle cx="8.800" cy="16.300" r="1.700" fill="#a8a8b6"/><circle cx="31.800" cy="16.300" r="1.700" fill="#a8a8b6"/><path d="M2 9.300V12.300" stroke="#ff4a5e" stroke-width="1.500" stroke-linecap="round"/><path d="M36 11.200L38.800 12" stroke="#fff3d6" stroke-width="1.500" stroke-linecap="round"/></svg></div><div class="nxCar nxB" style="bottom:86px" aria-hidden="true"><svg width="100" height="22" viewBox="0 0 100 22" style="overflow: visible"><defs><linearGradient id="bm" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#eaf4ff" stop-opacity=".7"/><stop offset="1" stop-color="#cfe4ff" stop-opacity="0"/></linearGradient><linearGradient id="st" gradientUnits="userSpaceOnUse" x1="-70" x2="3" y1="0" y2="0"><stop offset="0" stop-color="#ff4a5e" stop-opacity="0"/><stop offset="1" stop-color="#ff4a5e" stop-opacity=".8"/></linearGradient><linearGradient id="sb" gradientUnits="userSpaceOnUse" x1="-46" x2="3" y1="0" y2="0"><stop offset="0" stop-color="#7fd0ff" stop-opacity="0"/><stop offset="1" stop-color="#7fd0ff" stop-opacity=".55"/></linearGradient></defs><path class="tr" d="M-70 10H3" stroke="url(#st)" stroke-width="1.400"/><path class="tr" d="M-46 16.400H3" stroke="url(#sb)" stroke-width="1"/><path class="bm" d="M51.200 12.400L98 13.600V20L51.200 14.400Z" fill="url(#bm)"/><g class="bd"><path d="M2 16.200C1.400 14 1.300 11.500 1.800 9.800C2.200 8.600 4 8 6.400 7.400L7.400 6.700L8.800 7.200C11 6 13 5 15.500 4.600C19 4.100 23 4.100 26 4.800C28.500 5.600 30.500 7.300 32.200 8.800C38 9.100 44 9.900 48.500 11.300C50.500 12 51.400 12.800 51.400 13.800L51 16.400C50.700 16.800 50.200 16.900 49.600 16.900H45.900A4.800 4.800 0 0 0 37.700 16.900H15.700A4.800 4.800 0 0 0 7.500 16.900H3C2.400 16.900 2.100 16.600 2 16.200Z" fill="#3fb2f7"/><path d="M2.100 9.300C10 9.400 20 9.700 32.200 9.300C38 9.400 44 10.100 49.400 11.900C44 11 38 10.700 32.200 10.700C20 11 10 10.800 2.100 10.600Z" fill="#a5e0ff" opacity=".8"/><path d="M10.900 8.300C12.500 6.900 14 6 15.800 5.600C19 5.100 23 5.100 26 5.600L31 8.800C24 9.100 16 8.900 10.900 8.300Z" fill="#0a0d1a"/><path d="M27.900 6.600L26.800 9" stroke="#3fb2f7" stroke-width=".6"/><path d="M35.400 12.700L33.900 15.900M36.300 12.700L34.800 15.900" stroke="#0b2c46" stroke-width=".55"/><path d="M15.600 16.800H37.800" stroke="#0a1b2c" stroke-width="1.100"/><path d="M47.600 16.900H50.900" stroke="#0a1b2c" stroke-width=".9"/><path d="M2.600 16.300H3.800M4.400 16.300H5.600" stroke="#9aa0ad" stroke-width=".8" stroke-linecap="round"/></g><g class="wh"><circle cx="11.600" cy="16.100" r="4" fill="#07070b"/><circle cx="41.800" cy="16.100" r="4" fill="#07070b"/><circle cx="11.600" cy="16.100" r="2.900" fill="none" stroke="#3a3a46" stroke-width=".5"/><circle cx="41.800" cy="16.100" r="2.900" fill="none" stroke="#3a3a46" stroke-width=".5"/><g stroke="#565664" stroke-width=".45"><path d="M11.600 13.300V18.900M8.800 16.100H14.400M9.600 14.100L13.600 18.100M9.600 18.100L13.600 14.100M41.800 13.300V18.900M39 16.100H44.600M39.800 14.100L43.800 18.100M39.800 18.100L43.800 14.100"/></g></g><path d="M1.700 9.900H4.200" stroke="#ff4a5e" stroke-width="1.300" stroke-linecap="round"/><path d="M48 12L50.700 12.900" stroke="#fff" stroke-width="1.100" stroke-linecap="round"/></svg></div></div></div>
<div class="nxSt" id="nxC" style="height:580px">
<svg id="nxM" width="390" height="580" viewBox="0 0 390 580" aria-hidden="true">${TRIDEF}<g id="nxD"></g><path d="${LINES2}" fill="none" stroke="${V}" stroke-width="1.5"/><g id="nxG"></g></svg>
<div class="a" id="nxBigB" style="left:0;right:0;top:100px;text-align:center"><div class="nxN" id="nxBig" role="text" aria-label="利用可能額" style="font-size:26px;letter-spacing:-.02em">—</div></div>
<div class="a" style="left:106px;width:178px;top:226px;display:flex;justify-content:space-between;align-items:center"><button class="ar" id="nxP" aria-label="前の期間">${ic('<path d="M14 6l-6 6 6 6"/>',20)}</button><div style="text-align:center;line-height:1.35"><div style="font-size:12.5px;font-weight:700;color:#efe8ff;letter-spacing:.08em;display:flex;justify-content:center;align-items:center;gap:4px"><span id="nxK">今期</span></div><div id="nxL" class="nxN" style="font-size:14.5px;font-weight:500;color:#fff;letter-spacing:.03em;white-space:nowrap"></div></div><button class="ar" id="nxN" aria-label="次の期間">${ic('<path d="M10 6l6 6-6 6"/>',20)}</button></div>
${[['nxInM','2人の収入'],['nxLiv','生活費'],['nxUnp','未払い']].map(([i,t],n)=>`<button class="a tm" id="${i}B" aria-label="${t}を開く" style="left:${21+n*120}px"><span class="nxN" id="${i}"></span><small>${['INCOME','LIVING','UNPAID'][n]}</small></button>`).join('')}
<div class="a" id="nxPd"><div class="ps"><small>PER DAY</small><b id="nxPdB"></b></div><div><small id="nxPdT">TODAY LEFT</small><div class="nxN" id="nxPer"></div></div><div class="ps"><small>TOMORROW</small><b id="nxPdM"></b></div></div>
<button class="a dw" id="nxDueB" aria-label="支払いの一覧を開く"><span id="nxDue1"></span><span class="d3"><b id="nxDue2"></b><span id="nxDue5"></span></span><span class="nxN" id="nxDue3"></span><span class="d4"><span id="nxDue4"></span>${ic('<path d="M9 6l6 6-6 6"/>',14)}</span></button>
<button class="a" id="nxTdB" aria-label="日ごとの出費のグラフを開く" style="left:4px;top:154px;width:100px;height:100px;border-radius:50px"></button><button class="a" id="nxUsed" aria-label="使ったお金の一覧を開く" style="left:286px;top:154px;width:100px;height:100px;border-radius:50px"></button><div class="a" id="nxFw"><button class="fu" id="nxFme"></button><button class="fu" id="nxFko"></button></div>
</div>
<div class="nxSt" id="nxV"><div class="ck0"></div><button class="nv tg" id="nxA2" aria-label="早見表を開く" style="left:28px">${ic('<path d="M4 5h16v14H4zM4 10h16M10 10v9"/>',19)}早見表</button><button class="nv eg" id="nxA1" aria-label="出費・収入を入力する">${startB('tgB',true).replace(/<text[\s\S]*?<\/text>/,TGI)}</button><button class="nv tg" id="nxA3" style="left:240px">${ic('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',19)}設定</button></div>`;
document.body.appendChild(home);
const press=id=>{const b=$(id);if(b)b.click();};
$('nxP').onclick=()=>{press('prevP');bump();};$('nxN').onclick=()=>{press('nextP');bump();};
$('nxFme').onclick=()=>window.nxFuel('me');$('nxFko').onclick=()=>window.nxFuel('ko');
$('nxDueB').onclick=$('nxUnpB').onclick=()=>openY();$('nxLivB').onclick=()=>press('nxUsed');$('nxInMB').onclick=()=>press('jvInc');$('nxA2').onclick=()=>window.nxOpenPanel('qv');$('nxA3').onclick=()=>press('bgSt');$('nxA1').onclick=()=>openE();
// 前の期間を見ているときの、ロック（今までのボタンを使う）
const lk=document.createElement('button');lk.id='nxLk';lk.setAttribute('aria-label','ロック／解除');$('nxK').after(lk);lk.onclick=()=>{press('fxLockB');setTimeout(lock,80);};
function lock(){const o=$('jvPerLk'),on=P<NOWK&&!!o;lk.style.display=on?'flex':'none';if(on&&lk.dataset.h!==o.innerHTML){lk.dataset.h=o.innerHTML;lk.innerHTML=o.innerHTML;}if(on)lk.classList.toggle('sure',o.classList.contains('sure'));}

/* 画面の大きさに合わせる */
let L=window.nxL();
function fit(){
  L=window.nxL();const {s,top,lift,w,h,H,st,sb}=L;
  const t=(id,y,k)=>{const e=$(id);if(!e)return;e.style.transform=`translate(${-195*s}px,${y}px) scale(${s})`;if(k)e.style.height=H+'px';};
  t('nxC',top*s);t('nxV',-lift*s,1);t('nxEC',0,1);
  const rs=w/390,r=$('nxRoad');r.style.height=h/rs+'px';r.style.transform=`translate(${-w/2}px,${-lift*s}px) scale(${rs})`;
  document.querySelectorAll('.nxCity').forEach(e=>e.style.setProperty('--lift',lift*s+'px'));
  const E1=$('nxEC');if(E1){E1.style.setProperty('--st',st/s+'px');E1.style.setProperty('--sb',sb/s+'px');}
}
addEventListener('resize',fit);addEventListener('orientationchange',()=>setTimeout(fit,200));

/* 街を走る2台：場面をランダムに選んで走らせる（b=水色のスポーツカー、k=黒い車。[時間の割合, 左からの位置]） */
(function(){
if(still)return;
const B=home.querySelector('.nxB'),K=home.querySelector('.nxK');if(!B.animate)return;
const A0=-110,Z=480,SC={
  pass:{w:5,d:6600,b:[[0,-560],[.28,A0],[.68,Z],[1,1100]],k:[[0,A0],[.94,Z],[1,520]],fb:1},                          // 水色が追い抜く
  duo:{w:2,d:8200,b:[[0,-146],[.5,160],[1,Z]],k:[[0,A0+10],[.5,236],[1,546]]},                                        // 2台でのんびり
  chaseK:{w:1.5,d:3300,b:[[0,A0],[.35,130],[.6,262],[.85,Z],[1,640]],k:[[0,-190],[.35,54],[.6,212],[.85,400],[1,540]],fb:1,fk:1}, // 黒が水色を追いかける
  chaseB:{w:1.5,d:3300,k:[[0,A0],[.35,140],[.6,268],[.86,Z],[1,620]],b:[[0,-200],[.35,50],[.6,208],[.86,412],[1,540]],fb:1,fk:1}, // 水色が黒を追いかける
  race:{w:1.5,d:4600,b:[[0,-112],[.2,30],[.38,104],[.56,222],[.74,310],[1,600]],k:[[0,-140],[.2,-4],[.38,146],[.56,192],[.74,352],[1,560]],fb:1,fk:1}, // 抜きつ抜かれつ
  upset:{w:1,d:5600,b:[[0,A0],[.95,Z],[1,510]],k:[[0,-520],[.34,A0],[.74,Z],[1,900]],fk:1},                          // 黒が追い抜く
  payback:{w:3,d:9400,b:[[0,-120],[.25,58],[.45,118],[.55,150],[.7,300],[.86,480],[1,700]],k:[[0,-330],[.25,-4],[.45,152],[.55,214],[.7,290],[.86,380],[1,520]],
    ev:[[0,'k','fast',1],[.46,'b','flash',1],[.53,'b','fast',1],[.53,'b','kick',1],[.6,'b','flash',0],[.62,'k','fast',0],[.9,'b','kick',0]]},  // のんびりの水色が黒に抜かれて、パッシングして抜き返す
  paybackK:{w:1.5,d:9400,k:[[0,-120],[.25,58],[.45,118],[.55,150],[.7,300],[.86,480],[1,700]],b:[[0,-330],[.25,-4],[.45,152],[.55,214],[.7,290],[.86,380],[1,520]],
    ev:[[0,'b','fast',1],[.53,'k','fast',1],[.53,'k','kick',1],[.62,'b','fast',0],[.9,'k','kick',0]]},  // 黒が抜かれて、本気を出して抜き返す
  duel:{w:1.2,d:10400,b:[[0,-120],[.18,40],[.32,150],[.45,200],[.58,320],[.72,360],[.86,470],[1,720]],k:[[0,-150],[.18,70],[.32,120],[.45,250],[.58,290],[.72,400],[.86,450],[1,560]],
    ev:[[.14,'b','flash',1],[.2,'b','kick',1],[.22,'b','fast',1],[.24,'b','flash',0],[.4,'k','kick',1],[.4,'k','fast',1],[.52,'b','kick',0],[.53,'b','kick',1],[.66,'k','kick',0],[.67,'k','kick',1]]}, // 何度も抜き返し合う
  wait:{w:1.5,d:9000,b:[[0,-120],[.2,150],[.3,195],[.56,195],[.64,215],[1,580]],k:[[0,-420],[.3,-150],[.5,80],[.56,96],[.64,120],[1,500]],
    ev:[[.5,'b','flash',1],[.6,'b','kick',1],[.62,'k','kick',1],[.7,'b','flash',0]]},  // 水色が止まって黒を待ち、合図して一緒に走り出す
  backup:{w:1,d:8800,b:[[0,-120],[.28,250],[.38,305],[.46,300],[.6,238],[.68,236],[.82,390],[1,640]],k:[[0,-330],[.4,20],[.6,128],[.68,136],[.82,280],[1,520]],
    ev:[[.4,'b','flash',1],[.66,'b','flash',0],[.68,'b','kick',1]]},  // 水色が行きすぎて、バックで黒のところまで戻ってくる
  slowpoke:{w:1.5,d:9600,k:[[0,-110],[.8,300],[1,520]],b:[[0,-280],[.3,-40],[.48,52],[.53,62],[.64,250],[.78,440],[1,720]],
    ev:[[.36,'b','flash',1],[.52,'b','fast',1],[.52,'b','kick',1],[.6,'b','flash',0]]},  // のろのろの黒のうしろで、パッシングしてから一気に抜く
  photo:{w:1,d:5200,b:[[0,-150],[.3,60],[.55,232],[.8,402],[1,600]],k:[[0,-140],[.3,72],[.55,222],[.8,406],[1,598]],fb:1,fk:1,
    ev:[[.3,'b','kick',1],[.55,'k','kick',1],[.75,'b','kick',0],[.76,'b','kick',1]]},  // 横並びのままゴール、写真判定
  rocket:{w:1.2,d:7600,b:[[0,-130],[.15,30],[.46,30],[.62,230],[1,720]],k:[[0,-140],[.15,18],[.46,18],[.62,190],[1,660]],
    ev:[[.2,'b','flash',1],[.27,'b','flash',0],[.3,'b','flash',1],[.37,'b','flash',0],[.4,'b','flash',1],[.46,'b','kick',1],[.46,'k','kick',1],[.46,'b','fast',1],[.46,'k','fast',1],[.5,'b','flash',0]]},  // スタートラインに並んで、3回点滅したらロケットスタート
  stopgo:{w:1,d:9800,b:[[0,-120],[.2,60],[.3,70],[.45,180],[.55,186],[.7,300],[.78,306],[1,600]],k:[[0,-260],[.2,-60],[.3,-50],[.45,62],[.55,68],[.7,182],[.78,188],[1,480]],
    ev:[[.3,'b','kick',1],[.55,'b','kick',0],[.56,'b','kick',1],[.31,'k','kick',1],[.56,'k','kick',0],[.57,'k','kick',1]]},  // 渋滞ごっこ。止まっては進む
  nap:{w:.8,d:15000,b:[[0,-120],[1,520]],k:[[0,-420],[1,-420]]},  // 水色が1台だけ、すごくのんびり
  hop:{w:1,d:7000,b:[[0,-120],[1,560]],k:[[0,-300],[1,420]],
    ev:[[.25,'b','kick',1],[.35,'b','kick',0],[.36,'b','kick',1],[.46,'b','kick',0],[.47,'b','kick',1],[.6,'k','kick',1]]},  // ごきげんでぴょこぴょこ跳ねながら走る
  tag:{w:1.5,seq:['chaseK','chaseB']}                                                                          // 追いかけられたあと、今度は追いかける
};
let last='',t;
const on=()=>!document.hidden&&home.offsetParent!==null||getComputedStyle(home).display!=='none'&&!document.hidden;
// 決めた位置のあいだを、速さが急に変わらない曲線でつなぐ
const smooth=a=>{const n=a.length,h=[],m=[],g=[];for(let i=0;i<n-1;i++){h[i]=a[i+1][0]-a[i][0];m[i]=(a[i+1][1]-a[i][1])/h[i];}
  g[0]=m[0];g[n-1]=m[n-2];for(let i=1;i<n-1;i++)g[i]=m[i-1]*m[i]<=0?0:3*(h[i-1]+h[i])/((2*h[i]+h[i-1])/m[i-1]+(h[i]+2*h[i-1])/m[i]);
  const o=[];let k=0;for(let q=0;q<=60;q++){const x=q/60;while(k<n-2&&x>a[k+1][0])k++;const t=(x-a[k][0])/h[k],u=t*t,v=u*t;o.push({offset:x,transform:`translate3d(${((2*v-3*u+1)*a[k][1]+(v-2*u+t)*h[k]*g[k]+(3*u-2*v)*a[k+1][1]+(v-u)*h[k]*g[k+1]).toFixed(2)}px,0,0)`});}return o;};
for(const k in SC)if(SC[k].b){SC[k].B=smooth(SC[k].b);SC[k].K=smooth(SC[k].k);}
const run=n=>new Promise(res=>{const s=SC[n];[B,K].forEach(c=>c.classList.remove('flash','kick'));B.classList.toggle('fast',!!s.fb);K.classList.toggle('fast',!!s.fk);
  const o={duration:s.d*(.92+Math.random()*.16),easing:'linear',fill:'forwards'},a=B.animate(s.B,o),b=K.animate(s.K,o);
  // 場面の途中でパッシング・加速・本気モードを入れる（kickは毎回付け直すと動く）
  const T=(s.ev||[]).map(([q,w,c,v])=>setTimeout(()=>{const el=w==='b'?B:K;if(c==='kick'&&v){el.classList.remove('kick');void el.offsetWidth;}el.classList.toggle(c,!!v);},q*o.duration));
  let end=0;const f=()=>{if(end)return;end=1;T.forEach(clearTimeout);a.cancel();b.cancel();[B,K].forEach(c=>c.classList.remove('flash','kick'));res();};a.onfinish=f;setTimeout(f,o.duration+4000);});
const pick=()=>{const L=Object.keys(SC).filter(k=>k!==last);let q=Math.random()*L.reduce((a,k)=>a+SC[k].w,0);for(const k of L){q-=SC[k].w;if(q<=0)return k;}return L[0];};
async function loop(n){
  if(!on()||$('nxS')){t=setTimeout(loop,700);return;}
  last=typeof n==='string'?n:pick();const s=SC[last];
  if(s.seq){await run(s.seq[0]);await new Promise(r=>setTimeout(r,500));await run(s.seq[1]);}else await run(last);
  t=setTimeout(loop,700+Math.random()*1800);
}
window.nxCars=n=>{clearTimeout(t);return run(n);};
setTimeout(()=>loop('pass'),300);
})();

/* 今までの計算結果を読む */
let cur=-1,tgt=0,lowF=false,raf=0,key='';
function anim(){cancelAnimationFrame(raf);const a=cur<0?0:cur,t0=performance.now();if(still||Math.abs(a-tgt)<.001){cur=tgt;$('nxD').innerHTML=dial(cur,lowF);return;}
  const f=n=>{const p=Math.min(1,(n-t0)/700),e=1-Math.pow(1-p,3);cur=a+(tgt-a)*e;$('nxD').innerHTML=dial(cur,lowF);if(p<1)raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);}
const man1=n=>{n=Math.round(+n||0);return n>=10000?'¥'+(Math.round(n/1000)/10).toString().replace(/\.0$/,'')+'万':'¥'+N(n);};
/* 本当に使っていいお金＝残り（収入−記録した出費）から、給料日までに出ていくのが決まっている分を先に引いたもの。
   up：これからの支払い／od：未払い／nr：支払い済みにしたのに出費の記録がないもの／sv：この期間に貯金した分。
   「要確認」（もう記録がありそうなもの）は、二重に引かないように外す。日付が決まっていないものは入らない（no＝件数） */
function need(){
  const t0=new Date(todayStr+'T00:00'),[y,m]=NOWK.split('-').map(Number),days=Math.max(1,Math.round((new Date(y,m,25)-t0)/864e5)),sum=L=>L.reduce((a,x)=>a+(+x.a||0),0);
  const M=payMatch(),mk=new Set(M.map(c=>c.x.pk)),used=new Set([...M.map(c=>c.e.id),...Object.values(S.payLink||{})]),ok=x=>!isPaid(x.pk)&&!mk.has(x.pk)&&+x.a>0;
  const od=overdueList().filter(ok),D=dueList(),up=D.L.filter(x=>x.diff<days&&ok(x)),nr=[];
  for(const x of paidNow()){if(keyOf(ds(x.date))!==NOWK||!(+x.a>0)||(S.payLink||{})[x.pk]||(S.payDone||{})[x.pk])continue;
    const e=(EXP||[]).find(e=>{if(!e||!e.date||used.has(e.id))return false;const dd=Math.round((new Date(e.date+'T00:00')-x.date)/864e5);if(dd<-12||dd>45)return false;
      return +e.amount===+x.a||([e.item,e.shop,e.category].some(v=>pmName(v,x.n))&&Math.abs(+e.amount-x.a)<=x.a*.15);});
    if(e)used.add(e.id);else nr.push(x);}
  // 何回かに分けて払ったもの（伝票が3枚など）：同じ名前・同じカテゴリの記録を足して、ぴったり同じ金額になれば「記録ずみ」
  for(let i=nr.length-1;i>=0;i--){const x=nr[i],G={};(EXP||[]).forEach(e=>{if(!e||!e.date||used.has(e.id)||!(+e.amount>0)||+e.amount>=+x.a)return;const dd=Math.round((new Date(e.date+'T00:00')-x.date)/864e5);if(dd<-12||dd>45)return;const g=pmK(e.item||e.shop)+'|'+e.category;(G[g]=G[g]||[]).push(e);});
    let hit=null;for(const g in G){const L=G[g].slice(0,10);for(let b=3;b<1<<L.length&&!hit;b++){const q=L.filter((_,j)=>b>>j&1);if(q.length>1&&q.reduce((a,e)=>a+ +e.amount,0)===+x.a)hit=q;}if(hit)break;}
    if(hit){hit.forEach(e=>used.add(e.id));nr.splice(i,1);}}
  const c=calc(NOWK),left=+c.left||0,sv=Math.max(0,(S.saveLog||[]).filter(l=>l&&l.date&&keyOf(l.date)===NOWK).reduce((a,l)=>a+(+l.amount||0),0)),free=left-sum(up)-sum(od)-sum(nr)-sv;
  // 1日ごとの区切り：day＝今日の朝の時点の「1日の分」（今日使った分を足し戻して割るので、今日使っても変わらない）／td＝今日使った分（家賃・返済など毎月決まった支払いは数えない）／tl＝今日あと使える額（使いすぎはマイナス）／tm＝このままなら明日からの1日の分（給料日の前の日は null）
  const lk=new Set(Object.values(S.payLink||{})),td=(EXP||[]).reduce((a,e)=>a+(e&&e.date===todayStr&&!lk.has(e.id)&&!FIXEDC.includes(nowC(e.category)||e.category)?+e.amount||0:0),0),day=Math.max(0,Math.floor((free+td)/days));
  return {day,td,tl:day-td,tm:days>1?Math.max(0,Math.floor(free/(days-1))):null,days,left,inc:+c.inc||0,spent:+c.spent||0,up,od,nr,sv,ups:sum(up),ods:sum(od),nrs:sum(nr),free,no:D.miss,ck:M.filter(c=>Math.round((c.x.date-t0)/864e5)<days).map(c=>c.x)};}
window.nxNeed=need;
function perD(){if(P!==NOWK)return tx('jvPer');try{const q=need();return [q.tl,q.day,q.tm===null?'—':'¥'+N(q.tm)].join('/');}catch(_){return '—';}} // 読みこみの途中（まだ計算できないとき）は「—」。すぐ後の bump で入る
// 今月の貯金＝その期間に「貯金」で記録した分だけ（毎月の予定額は出さない）
function savedIn(k){const v=(S.saveLog||[]).filter(l=>l&&l.date&&keyOf(l.date)===k).reduce((a,l)=>a+(+l.amount||0),0),n=Math.abs(v);return (v<0?'−':'')+(n>=1e6?man1(n):'¥'+N(n));}
// 貯金メーターの針＝記録した貯金 ÷ 毎月の予定額（予定がなければ、入れた月は満タン）
function savedF(k){const v=(S.saveLog||[]).filter(l=>l&&l.date&&keyOf(l.date)===k).reduce((a,l)=>a+(+l.amount||0),0),g=+S.saving||0;return v<=0?0:g>0?Math.min(1,v/g):1;}
function data(){
  let c;try{c=calc(P);}catch(_){return;}
  try{ // 今日＝数字は今日の記録の合計。針は、今日の朝の時点で「1日に使っていい額」だった金額のうち、何％使ったか（家賃や返済など毎月の決まった支払いは、先に引いてあるので針には数えない）
    if(P!==NOWK){DF=0;DTX='—';}else{let all=0;(EXP||[]).forEach(e=>{if(e&&e.date===todayStr)all+=+e.amount||0;});const q=need();DF=q.td<=0?0:q.day>0?Math.min(1,q.td/q.day):1;DTX=man1(all);}
    const inc0=+c.inc||0,used=Math.max(0,inc0-(+c.left||0));UF=inc0>0?Math.min(1,used/inc0):0;UTX=man1(used);
  }catch(_){}
  const left=+c.left||0,inc=+c.inc||0,f=inc>0?Math.max(0,Math.min(1,left/inc)):0;
  const g=[...document.querySelectorAll('#jvGs .jv-g')],gv=e=>e?((e.querySelector('b')||{}).textContent||'').replace(/\s*残$/,''):'—',gp=e=>{const q=e&&e.querySelector('.fg');return q?(parseFloat(q.dataset.p)/100||0):0;};
  const d=document.querySelector('#jvDue .jv-r');let d1='次の支払い',d2='予定なし ✓',d3='';
  if(d){const x=d.querySelector('.d'),m=x&&x.childNodes[0]?x.childNodes[0].textContent.trim():'',y=((x&&x.querySelector('b'))||{}).textContent||'';d1='次の支払い　'+m+(y?'　'+y:'');d2=((d.querySelector('.n')||{}).textContent||'').trim();d3=((d.querySelector('.a')||{}).textContent||'').trim();}
  let mN=0;try{if(P===NOWK){const M=payMatch(),u=new Set(M.map(m=>m.e.id));mN=M.length+subGuess().filter(m=>!u.has(m.e.id)).length;}}catch(_){}try{if(P===NOWK)mN+=window.nxMiss().length;}catch(_){}
  const gb=+c.gb||0,gl=gb-(+c.gasUsed||0),o=[left,inc,f,P===NOWK?tx('jvDays'):'—',P===NOWK?perD():'—',savedIn(P),gv(g[0]),gp(g[0]),gv(g[3]),gp(g[3]),d1,d2,d3,gb,gl,P,NOWK,DTX,DF.toFixed(3),UTX,UF.toFixed(3),mN,...['me','ko'].map(w=>{const f=fuelOf(w);return fuN(w)+f.seg+'/'+f.km;}),savedF(P)];
  const k=o.join('|');if(k===key)return;key=k;
  const big=$('nxBig'),s=N(left);big.innerHTML=(left<0?'−':'')+'<span style="font-size:calc(1em - 2px);margin-right:1px">¥</span>'+s;big.classList.toggle('neg',left<0);big.style.fontSize=(s.length>8?17:s.length>6?21:24)+'px';$('nxBigB').style.top=(106-big.offsetHeight/2)+'px';
  {const m=/^(-?\d+)\/(\d+)\/(.+)$/.exec(o[4]||''),v=m?+m[1]:0,b=$('nxPd');b.classList.toggle('one',!m);b.classList.toggle('ov',v<0);$('nxPdT').textContent=!m?'PER DAY':v<0?'TODAY OVER':'TODAY LEFT';$('nxPer').textContent=m?(v<0?'−':'')+'¥'+N(Math.abs(v)):o[4]||'—';$('nxPdB').textContent=m?'¥'+N(+m[2]):'';$('nxPdM').textContent=m?m[3]:'';}
  
  $('nxK').textContent=P<NOWK?'前期':P>NOWK?'後期':'今期'+(/\d/.test(o[3]||'')?'・あと'+o[3]:'');$('nxL').textContent=labelOf(P).replace(/ /g,'').replace('〜','〜');
  {const [a,m='',y='']=d1.split('　'),od=y==='未払い';$('nxDue1').innerHTML=`<span>${od?'UNPAID':'NEXT'}</span><span class="dd">${E(m)}</span>`;$('nxDue5').textContent=od?'':y;$('nxDueB').classList.toggle('no',!d3);}$('nxDueB').classList.toggle('od',/未払い/.test(d1));$('nxDue2').textContent=d2;$('nxDue3').textContent=d3;{const q=$('nxDue4');q.innerHTML=mN?'<i></i>CHECK '+mN:'LIST';q.classList.toggle('ck',!!mN);$('nxDueB').setAttribute('aria-label','支払いの一覧を開く'+(mN?'。要確認が'+mN+'件':''));}
  ringF($('nxLiv'),ringT(o[6]));ringF($('nxUnp'),ringT(o[8]));ringF($('nxInM'),inc>0?man1(inc):'¥0');
  const lp=/^[−-]/.test(o[6]||'')?0:Math.max(0,1-o[7]);
  TRI=[Math.max(0,Math.min(1,inc/1e6)),lp,Math.max(0,Math.min(1,+o[9]||0))]; // 収入の目盛りは 0・50・100万円
  TRIW=lp<=.14;
  $('nxG').innerHTML=sgauge(75,346,47,TRI[0],false,0)+sgauge(195,346,47,lp,lp<=.14,1,[0,.2])+sgauge(315,346,47,TRI[2],false,2,[.8,1]);
  fuBox('me');fuBox('ko');
  tgt=f;lowF=inc>0?f<=.2:left<0;window.__nxF=f;window.__nxLow=lowF;if(!$('nxS'))anim();else{cur=f;$('nxD').innerHTML=dial(f,lowF);}
}
window.nxData=data;fit();data();let bt=[];function bump(){bt.forEach(clearTimeout);bt=[30,500,1300,2600].map(t=>setTimeout(()=>{data();lock();},t));}
// 日付が変わったら読みこみ直す（「今日」や期間が前の日のままにならないように）。ホームが見えているときだけ。入力中やほかの画面のときはしない
const newDay=()=>{const d=new Date(),n=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(n===todayStr||document.hidden||$('nxS'))return;
  const b=$('nxA1'),r=b&&b.getBoundingClientRect(),e=r&&r.width?document.elementFromPoint(r.left+r.width/2,r.top+r.height/2):null;if(e&&b.contains(e))location.reload();};
bump();setInterval(()=>{if(!document.hidden){newDay();data();lock();}},10000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){newDay();bump();}});
try{if(EXP.length)window.__nxReady=1;const R0=window.render;window.render=function(){try{syncPay();syncCats();}catch(_){}const r=R0.apply(this,arguments);window.__nxReady=1;bump();if(yy.classList.contains('on')&&!yBusy)drawY();return r;};}catch(_){}

/* ---------- 出費入力：1画面 ---------- */
const SH={'デート・旅行':'デート','医療・病院':'病院','趣味・買い物':'趣味'},TOP0=['外食','ガソリン','デート・旅行','ペット','医療・病院','車','保険'];
/* カテゴリ：買い物はお店の名前（設定の「お店」＝S.shops [{n:名前}]）。お店で表せないものは KEEPC のまま。
   お店は LIVING（生活費）に数える。名前を変えたら S.shopMap（前の名前→今の名前）で前の記録も今の名前で出す。消したお店は S.shopGone に残し、前の記録は生活費のまま */
const DROPC=['食費','日用品','趣味・買い物'],KEEPC=CATS.filter(c=>!DROPC.includes(c)),LIV0=LIVING.slice(),SCOL=['#b98cff','#6ad4ff','#ff8fc2','#8ce0b0','#ffc857','#ff9f7a','#8fa8ff','#d7a6ff'];
if(!KEEPC.includes('保険')){KEEPC.splice(KEEPC.indexOf('車')+1,0,'保険');ICN['保険']='shield-check';COLORS['保険']='#7fb2ff';FIXEDC.push('保険');}
if(!KEEPC.includes('税金')){KEEPC.splice(KEEPC.indexOf('保険')+1,0,'税金');ICN['税金']='receipt';COLORS['税金']='#ffb86b';FIXEDC.push('税金');}
/* カテゴリの編集（設定の「カテゴリ」）。S.cats＝[{n:名前, b:もとの名前, l:生活費に数えるか}]。なければ最初の並び。
   名前を変えたら S.catMap（前の名前→今の名前）で前の記録も今の名前で出す（記録そのものは書きかえない）。消したものは S.catGone。LOCKC はアプリのしくみで使うので、名前と削除は不可 */
const LOCKC=['ガソリン','サブスク','その他'],DEFC=[...TOP0.filter(c=>KEEPC.includes(c)),...KEEPC.filter(c=>!TOP0.includes(c))],FIX0=FIXEDC.slice(),MAP0={...OLDMAP};
const catL=()=>{const A=Array.isArray(S.cats)&&S.cats.length?S.cats.filter(x=>x&&x.n):DEFC.map(n=>({n}));LOCKC.forEach(n=>{if(!A.some(x=>x.n===n))A.push({n});});return A;};
const catKind=x=>{const b=x.b||x.n;return FIX0.includes(b)?'fix':x.l===true?'liv':x.l===false?'free':LIV0.includes(b)?'liv':'free';};
const nowC=c=>CATS.includes(c)?c:CATS.includes(OLDMAP[c])?OLDMAP[c]:''; // 前の名前でも、今のカテゴリの名前にする
/* 支払方法（設定の「支払方法」）。S.methods.me / ko の名前。「振込」は登録がなくても出す（最初は最後。S.payHide に入れたら出さない）。
   名前を変えたら S.payMap（前の名前→今の名前）。読みこんだ記録の名前を、画面の中だけ今の名前にそろえる（保存ずみの記録は書きかえない） */
// 「振込」の今の名前と場所。残高の計算に入れないので、S.methods とは別に S.payV に持つ
const payV=k=>({n:'振込',i:99,...((S.payV||{})[k]||{})});
const nxPM=window.nxPM=k=>{const A=((S.methods||{})[k]||[]).map(m=>m.name).filter(Boolean);if(!A.length)A.push('現金');const v=payV(k);if(!A.includes(v.n)&&!(S.payHide||{})[k])A.splice(Math.min(v.i,A.length),0,v.n);return A;};
function syncPay(){const M=S.payMap;if(!M)return;const f=(o,n)=>((M[o==='心愛'?'ko':'me']||{})[n])||n;
  try{(EXP||[]).forEach(e=>{if(e&&e.method){const n=f(payerOf(e),e.method);if(n!==e.method)e.method=n;}});}catch(_){}
  try{const g=v=>{const i=String(v||'').indexOf('|');return i<0?v:v.slice(0,i+1)+f(v.slice(0,i),v.slice(i+1));};(MOV||[]).forEach(m=>{if(m){if(m.from)m.from=g(m.from);if(m.to)m.to=g(m.to);}});}catch(_){}}
const debitOf=L=>L.find(n=>/デビット|debit/i.test(String(n).normalize('NFKC')))||''; // サブスクはふだんデビットで払う（マルの決まり）
const shops=()=>(Array.isArray(S.shops)?S.shops:(S.shops=[])).filter(x=>x&&x.n),shKey=v=>String(v).normalize('NFKC').toLowerCase().replace(/\s/g,'');
let catSig='',mapped=[];
function syncCats(){const N=shops().map(x=>x.n),G=(S.shopGone||[]).filter(n=>!N.includes(n)),C=catL(),D=(S.catGone||[]).filter(x=>x&&x.n&&!C.some(c=>c.n===x.n)),M={...(S.shopMap||{}),...(S.catMap||{})},sig=JSON.stringify([N,G,C,D,M]);if(sig===catSig)return;catSig=sig;
  const all=[...C,...D],un=A=>[...new Set(A)];
  KEEPC.splice(0,KEEPC.length,...C.map(x=>x.n));CATS.splice(0,CATS.length,...N,...KEEPC);
  LIVING.splice(0,LIVING.length,...un([...LIV0.filter(n=>!C.some(x=>x.n===n&&x.l===false)),...N,...G,...all.filter(x=>catKind(x)==='liv').map(x=>x.n)]));
  FIXEDC.splice(0,FIXEDC.length,...un([...FIX0,...all.filter(x=>catKind(x)==='fix').map(x=>x.n)]));
  mapped.forEach(k=>delete OLDMAP[k]);for(const k in MAP0)OLDMAP[k]=M[MAP0[k]]||MAP0[k];mapped=Object.keys(M);mapped.forEach(k=>{OLDMAP[k]=M[k];});
  all.forEach((x,i)=>{const b=x.b||x.n;if(!ICN[x.n]){ICN[x.n]=ICN[b]||'tag';COLORS[x.n]=COLORS[b]||SCOL[i%SCOL.length];}});
  [...N,...G].forEach((n,i)=>{ICN[n]='store';COLORS[n]=SCOL[i%SCOL.length];});for(const k in icM)delete icM[k];
  ['xCat','pyC'].forEach(id=>{const x=$(id);if(x){const v=x.value;x.innerHTML=CATS.map(c=>`<option>${E(c)}</option>`).join('');x.value=CATS.includes(v)?v:nowC(v)||'その他';}});}
// お店の並び：S.shopSort が 'me' なら設定で並べた順、ほかは「よく使う順」＝最近90日の記録の回数（2人分）。同じ回数なら、設定で並べた順
const shopC=()=>{const C={},d=new Date();d.setDate(d.getDate()-90);const f=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');(EXP||[]).forEach(e=>{if(e&&e.date>=f){const c=nowC(e.category);C[c]=(C[c]||0)+1;}});return C;};
const useV=(L,me)=>{if(me)return L;const C=shopC();return L.map((x,i)=>[x,C[x.n]||0,i]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).map(a=>a[0]);};
const shopV=()=>useV(shops(),S.shopSort==='me'),catV=()=>useV(catL(),S.catSort==='me'); // カテゴリも同じ決まり（S.catSort）
const TOPS=()=>[...shopV().slice(0,4).map(x=>x.n),...catV().map(x=>x.n)].slice(0,7);
let st={s:'',cat:'その他',who:0,pay:['',''],inc:false,date:'',car:'me',more:false,done:null,busy:false,msg:''};
try{Object.assign(st.pay,JSON.parse(localStorage.getItem('nxPay')||'[]'));}catch(_){}
const me=()=>{try{const u=firebase.auth().currentUser;return u&&u.email==='f.kokoa11@gmail.com'?1:0;}catch(_){return 0;}};
const ms=()=>nxPM(st.who?'ko':'me');
const ent=document.createElement('div');ent.id='nxE';ent.setAttribute('role','dialog');ent.setAttribute('aria-label','出費入力');
ent.innerHTML=`<div class="nxCity"></div><div style="position:absolute;inset:0;background:linear-gradient(rgba(5,4,12,.6),rgba(5,4,12,.8) 45%,rgba(5,4,12,.72))"></div><div class="nxSt" id="nxEC">
<div id="nxET" style="position:absolute;left:0;width:390px;top:0"><svg width="390" height="262" viewBox="0 0 390 262" aria-hidden="true" style="position:absolute;left:0;top:0"><defs><linearGradient id="egB" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#d9d2ee"/><stop offset=".28" stop-color="#6a6285"/><stop offset=".55" stop-color="#2b2540"/><stop offset=".8" stop-color="#857ba6"/><stop offset="1" stop-color="#3a3352"/></linearGradient><radialGradient id="egF" gradientUnits="userSpaceOnUse" cx="195" cy="238" r="184"><stop offset="0" stop-color="#07060d"/><stop offset=".62" stop-color="#0a0813"/><stop offset="1" stop-color="#241b3d"/></radialGradient><linearGradient id="egS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="nxEg" gradientUnits="userSpaceOnUse" cx="195" cy="238" r="172"><stop offset=".6" stop-color="${V}" stop-opacity="0"/><stop offset="1" stop-color="${V}" stop-opacity=".42"/></radialGradient></defs><path d="M11 238A184 184 0 0 1 379 238V243Q379 254 368 254H22Q11 254 11 243Z" fill="url(#egF)" stroke="url(#egB)" stroke-width="3.400"/><path d="M13.500 238A181.500 181.500 0 0 1 376.500 238V242Q376.500 251.500 367 251.500H23Q13.500 251.500 13.500 242Z" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="1.200"/><path id="nxE0" fill="url(#nxEg)"/><path d="M23 238A172 172 0 0 1 367 238" fill="none" stroke="#4a465a" stroke-width="2"/><g id="nxEk"></g><path id="nxE1" fill="none" stroke="${V}" stroke-width="4" stroke-linecap="round" style="filter:drop-shadow(0 0 6px ${V})"/><g class="ndl" id="nxE3" style="transform-origin:195px 238px">${ndl(195,238,124,175,180,3.3,false)}</g><path d="M33 176A173 173 0 0 1 357 176Q195 92 33 176Z" fill="url(#egS)"/></svg>
<div style="position:absolute;left:0;right:0;top:117px;text-align:center"><div id="nxEt" style="font-size:14px;font-weight:700;letter-spacing:.14em;padding-left:.14em;color:#e6dcff"></div><div class="nxN" id="nxEa" style="font-size:52px;letter-spacing:-.02em"></div><div id="nxEr" style="font-size:14px;color:#dcc8ff" aria-live="polite"></div><div id="nxEu" class="nxN" style="display:inline-block;margin-top:4px;padding:0 9px;height:20px;line-height:19px;font-size:12px;font-weight:600;color:#fff;border-radius:4px;border:1px solid #6a6285;background:linear-gradient(rgba(255,255,255,.07) 45%,transparent 45%),#05040b"></div></div></div>
<div id="nxEn" class="mt"><button id="nxEx">${ic('<path d="M6 6l12 12M18 6L6 18"/>',17)}閉じる</button><button id="nxEd">${ic('<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.500"/><circle cx="8" cy="17" r="2.500"/>',17)}くわしく</button></div>
<div id="nxEB" style="position:absolute;left:0;width:390px"></div></div>`;
document.body.appendChild(ent);fit();
function subPay(){if(st.pb){st.pay[st.pb[0]]=st.pb[1];st.pb=null;}if(st.inc||st.cat!=='サブスク')return;const d=debitOf(ms());if(d&&st.pay[st.who]!==d){st.pb=[st.who,st.pay[st.who]];st.pay[st.who]=d;}}
const openE=window.nxOpen=()=>{syncCats();if(st.pb){st.pay[st.pb[0]]=st.pb[1];}st=Object.assign(st,{pb:null,s:'',inc:false,date:todayStr,cat:TOPS()[0],who:me(),more:false,done:null,busy:false,msg:'',memo:'',car:'me',f:'',lit:'',odo:'',rng:'',aft:''});window.__exRange=window.__exAfter=null;ent.classList.add('on');drawE();sweep();};
let swp=null;const sweep=()=>{try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;swp=$('nxE3').animate([{transform:'rotate(0deg)'},{transform:'rotate(180deg)',offset:.5},{transform:'rotate(0deg)'}],{duration:800,easing:'cubic-bezier(.45,0,.3,1)'});}catch(_){}};
const closeE=()=>ent.classList.remove('on');
$('nxEx').onclick=closeE;$('nxET').addEventListener('click',()=>{if(st.f&&!st.busy){st.f='';drawE();}});
const dl=d=>{const x=new Date(d+'T00:00'),y=new Date(todayStr+'T00:00'),k=Math.round((y-x)/864e5);return (k===0?'今日 ':k===1?'昨日 ':'')+(x.getMonth()+1)+'/'+x.getDate()+'（'+'日月火水木金土'[x.getDay()]+'）';};
function gauge(){ // 0から始まって、使う金額のぶん針が上がる
  let left=0;try{left=+calc(NOWK).left||0;}catch(_){}
  const n=+st.s||0,r=st.done?st.done.rest:(st.inc?left+n:left-n),u=n<=10000?1000:n<=100000?10000:n<=1000000?100000:1000000,f=Math.min(1,n/(u*10));
  const over=!st.inc&&n>0&&r<0,col=st.inc?'#7cf0a8':over?'#ff6b6b':V;let o='';
  for(let i=0;i<=50;i++){const q=i/50,a=180+180*q,M=i%5===0,on=q<=f+1e-6&&n>0;o+=`<path d="M${pol(195,238,164,a)}L${pol(195,238,164-(M?16:7),a)}" stroke="${on?'#fff':'#77738a'}" stroke-width="${M?2.5:1.2}"/>`;
    if(M){const e0=a===180||a===360,p=pol(195,238,a===360?113:e0?117:135,a===180?181.5:a===360?358.5:a).split(' '); // 両はしは針の先をよけて少し内側。となりとの間をそろえる
      o+=`<text x="${p[0]}" y="${+p[1]+5}" text-anchor="middle" font-family="'Chakra Petch',Saira,sans-serif" font-size="15" font-weight="600" fill="${on?'#fff':'#a5a2b2'}">${i/5}</text>`;}}
  $('nxEk').innerHTML=o;
  $('nxE1').setAttribute('d',f<.002?'M-9 -9':`M23 238A172 172 0 0 1 ${pol(195,238,172,180+180*f)}`);$('nxE1').setAttribute('stroke',col);$('nxE0').setAttribute('d',f<.002||st.inc||over?'':`M195 238L23 238A172 172 0 0 1 ${pol(195,238,172,180+180*f)}Z`);$('nxE1').style.filter=`drop-shadow(0 0 6px ${col})`;
  $('nxE3').style.transform=`rotate(${(180*f).toFixed(2)}deg)`;
  $('nxEt').textContent=st.inc?'臨時収入':'出費';const A=$('nxEa'),l=N(n).length;A.innerHTML='<span style="font-size:calc(1em - 2px);margin-right:2px">¥</span>'+N(n);A.style.fontSize=l>7?'33px':l>6?'36px':'44px';
  const R=$('nxEr'),pre=st.done?'':'記録すると ';R.textContent=r<0?pre+'−¥'+N(r):pre+'あと ¥'+N(r);R.style.color=r<0?'#ff9aa8':'#dcc8ff';
  const fg=!st.done&&({lit:'給油量を入力中',odo:'メーターを入力中',rng:'給油前の残りを入力中',aft:'給油後の残りを入力中'})[st.f];if(fg){R.textContent=fg;R.style.color='#fff';}
  $('nxEu').textContent='× ¥'+N(u);$('nxEu').setAttribute('aria-label','数字1つ ¥'+N(u));
  return {left,rest:r};
}
// 名前が入りきらないボタンだけ、マークをはずして名前を優先する
const fitIc=B=>B.querySelectorAll('.chip[data-a=cat]').forEach(b=>{const t=b.querySelector('span'),v=b.querySelector('svg');if(t&&v&&t.scrollWidth>t.clientWidth+1)v.remove();});
const icM={};function icC(c){ // カテゴリの線アイコン（いちど作ったら使いまわす）
  if(icM[c]!=null)return icM[c];let h='';try{const n=c==='ガソリン'?'fuel':ICN[c];if(n){const d=document.createElement('div');d.style.display='none';d.innerHTML=LI(n);document.body.appendChild(d);icons();const v=d.querySelector('svg');if(v){v.setAttribute('aria-hidden','true');h=v.outerHTML;}d.remove();}}catch(_){}
  return icM[c]=h;}
function drawE(){
  const H=L.H||844,stp=parseFloat(getComputedStyle($('nxEC')).getPropertyValue('--st'))||0,sbp=parseFloat(getComputedStyle($('nxEC')).getPropertyValue('--sb'))||0;
  const tight=H<760,up=tight?-34:-30,gz=tight?.82:1,gt=(tight?-34:-30)+(stp>30?stp-16:0);$('nxET').style.top=gt+'px';$('nxET').style.transformOrigin='195px 0';$('nxET').style.transform=tight?'scale(.82)':'';
  const y0=gt+254*gz+3,bb=Math.max(12,sbp+2),B=$('nxEB'),nb=$('nxEn');nb.style.bottom=bb+'px';nb.style.display=st.done?'none':'';B.style.top=y0+'px';const hh=H-y0-bb-(st.done?0:53);B.style.height=hh+'px';
  gauge();$('nxEd').style.display=st.done||st.inc?'none':'';
  if(st.done){B.innerHTML=`<div role="status" style="text-align:center;padding-top:${hh<520?30:64}px"><svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="30" stroke="${V}" stroke-width="3"/><path d="M19 33l9 9 17-19" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg><div style="margin-top:14px;font-size:24px;font-weight:700">記録したよ</div><div style="margin:8px 28px 0;font-size:16px;line-height:1.7;color:#dcdae6">${E(st.done.t)}</div></div><button data-a="home" class="go" style="position:absolute;left:95px;bottom:66px;width:200px;height:54px;border-radius:27px;background:${V};color:#17082e;font-size:18px;font-weight:700">ホームへ</button><button data-a="again" style="position:absolute;left:95px;bottom:8px;width:200px;height:48px;color:#dcc8ff;font-size:16px">つづけて入力</button>`;return;}
  syncCats();const TOP=TOPS(),M=ms();if(!M.includes(st.pay[st.who])){const q=((S.payMap||{})[st.who?'ko':'me']||{})[st.pay[st.who]];st.pay[st.who]=M.includes(q)?q:M[0];}
  const chip=(a,v,l,on,x)=>`<button class="chip${on?' on':''}" data-a="${a}" data-v="${E(v)}" aria-pressed="${!!on}"${x?` style="${x}"`:''}>${a==='cat'?icC(v):''}<span style="min-width:0;overflow:hidden;text-overflow:ellipsis">${E(l)}</span></button>`;
  const inTop=TOP.includes(st.cat);
  let h=`<div style="position:absolute;left:21px;right:16px;top:0;display:flex;justify-content:space-between;align-items:center"><div class="mdw"><button class="md${st.inc?'':' on'}" data-a="mode" data-v="">出費</button><button class="md${st.inc?' on':''}" data-a="mode" data-v="1">臨時収入</button></div><label style="position:relative;height:44px;display:flex;align-items:center;font-size:15px;padding:0 4px">${dl(st.date)}<input type="date" id="nxEdt" class="nxdate" value="${st.date}" max="2099-12-31" aria-label="日付" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;border:0;padding:0;margin:0"></label></div>`;
  if(st.more){const gr=(t,L)=>L.length?`<div style="margin:0 0 8px;font-size:13px;color:#dcc8ff">${t}</div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:16px">${L.map(c=>chip('cat',c,c,c===st.cat,'font-size:12.5px;padding:0 6px')).join('')}</div>`:'';
    h+=`<div class="mo" style="position:absolute;left:20px;right:20px;top:50px;bottom:0;overflow:auto">${gr('お店',shopV().map(x=>x.n))}${gr('カテゴリ',catV().map(x=>x.n))}<p style="margin:0 0 12px;font-size:13px;line-height:1.7;color:#c9c5d6">お店とカテゴリは、設定で追加・編集できるよ。</p></div>`;B.innerHTML=h;fitIc(B);return;}
  let y=50;
  if(st.inc)h+=`<div style="position:absolute;left:24px;right:24px;top:${y+14}px;font-size:15px;line-height:1.7;color:#dcdae6">お小遣いや返金など、給料のほかに入ったお金。入れると針が右へ戻るよ。</div>`;
  else h+=`<div role="group" aria-label="カテゴリ" style="position:absolute;left:20px;right:20px;top:${y}px;height:98px" class="mt cg">${TOP.map(c=>chip('cat',c,SH[c]||c,c===st.cat,SH[c]?'':c.length>5?'font-size:12px;gap:3px;padding:0 4px;letter-spacing:-.02em':c.length>3?'font-size:12.5px;gap:3px;letter-spacing:-.02em':'')).join('')}${chip('more','',inTop?'@@':st.cat,!inTop,inTop?'':'font-size:12px').replace('@@','<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="display:block;width:24px;height:24px"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg>').replace('<button ','<button aria-label="ほかのカテゴリを見る'+(inTop?'':'。いまは'+E(st.cat))+'" ')}</div>`;
  y+=106;
  const W=st.who?'KOKOA':'MARU';
  h+=`<div class="bar mt" style="position:absolute;left:20px;right:20px;top:${y}px;display:flex;overflow:hidden"><button data-a="who" aria-label="払った人 ${W}。押すと切りかわる" style="flex:none;width:100px;height:44px;margin-right:6px;border-right:1px solid rgba(185,140,255,.2);color:${st.who?'#ff8fc2':'#c6a8ff'};text-shadow:0 0 10px ${st.who?'rgba(255,143,194,.7)':'rgba(198,168,255,.7)'};font-size:15px;font-weight:700;letter-spacing:.04em;display:flex;align-items:center;justify-content:center;gap:6px">${W}${ic('<path d="M4 9h15l-4-4M20 15H5l4 4"/>',15)}</button><div class="pay">${M.map(p=>chip('pay',p,p,p===st.pay[st.who])).join('')}<span style="flex:none;width:4px"></span></div></div>`;
  y+=50;
  // ガソリン：車・給油量・メーター・給油前の残り。押した欄に、下のキーで数字が入る（もう一度押すと金額に戻る）
  if(!st.inc&&st.cat==='ガソリン'){const g=(k,t,u,al)=>`<button class="gf${st.f===k?' on':''}" data-a="gf" data-v="${k}" aria-pressed="${st.f===k}" aria-label="${al||t}${st[k]?'、'+st[k]+u:'、まだ入れていないよ'}"><small>${t}</small><span class="nxN">${st[k]?(k==='lit'?st[k]:N(st[k]))+'<i>'+u+'</i>':'<em>—'+'<i>'+u+'</i></em>'}</span></button>`;
    h+=`<div class="gs mt" style="position:absolute;left:20px;right:20px;top:${y}px"><button class="gf" data-a="car" data-v="${st.car==='ko'?'me':'ko'}" aria-label="車 ${E(fuN(st.car))}。押すと切りかわる" style="flex:none;width:80px"><small>車 ⇄</small><span style="font-weight:700;font-size:14px">${E(fuN(st.car))}</span></button>${g('lit','給油量','L')}${g('odo','メーター','km')}${g('rng','給油前','km','給油前の残り')}${g('aft','給油後','km','給油後の残り')}</div>`;}
  else h+=`<input class="memo mt" id="nxEm" aria-label="メモ" enterkeyhint="done" autocomplete="off" placeholder="${st.inc?'名前（お小遣い、返金など）':'メモ（なくてOK）'}" value="${E(st.memo)}" style="position:absolute;left:20px;width:350px;top:${y}px">`;
  y+=52;const kh=hh-y,rh=(kh-21)/4,on=+st.s>0&&!st.busy;
  h+=(st.msg?`<div role="alert" style="position:absolute;left:20px;right:20px;top:${y}px;text-align:center;font-size:14px;font-weight:700;padding:10px 12px;border-radius:12px;color:#ffd66b;background:#1a1420;border:1px solid #ffd66b;z-index:3;pointer-events:none">${E(st.msg)}</div>`:'')+`<div style="position:absolute;left:20px;width:257px;top:${y}px;height:${kh}px;display:grid;gap:7px;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(4,minmax(0,1fr))">${['1','2','3','4','5','6','7','8','9','00','0',st.f==='lit'?'.':'000'].map(k=>`<button class="key" data-a="k" data-v="${k}">${k}</button>`).join('')}</div>
<button class="key" data-a="del" aria-label="1文字消す" style="position:absolute;left:284px;top:${y}px;width:86px;height:${rh.toFixed(1)}px;display:flex;align-items:center;justify-content:center">${ic('<path d="M9 5h11v14H9l-6-7zM12 9.500l5 5M17 9.500l-5 5"/>',28)}</button>
<button data-a="go" class="st${on?' rd':''}" aria-label="記録する" style="left:279px;width:96px;height:96px;top:${(y+rh+7+(kh-rh-7-96)/2).toFixed(0)}px;color:${on?'#fff':'#b5afc8'}">${startB('egB',on).replace(/#ffffff|#c3c5cc|#7d7f88|#e9ebf0|#8a8c95|#f4f6fa|#8e929c|#d8dbe2/g,c=>({'#ffffff':'#b9b2cc','#c3c5cc':'#5a5374','#7d7f88':'#241f33','#e9ebf0':'#8b83a8','#8a8c95':'#2f2a40','#f4f6fa':'#4a4460','#8e929c':'#1a1626','#d8dbe2':'#332d45'})[c])}<b>${st.busy?'<span style="font-size:13px;letter-spacing:0">記録中</span>':'記録'}</b></button>`;
  B.innerHTML=h;fitIc(B);const p=B.querySelector('.pay .on');if(p)p.parentNode.scrollLeft=Math.max(0,p.offsetLeft-p.parentNode.offsetLeft-3);
}
const wait=n=>new Promise(r=>setTimeout(r,n));
// 今までの出費画面に同じ内容を入れて、今までの「記録する」を押す
let lastRec=0;
async function fill(){
  const sh=$('exSheet'),w=900-(Date.now()-lastRec);if(w>0)await wait(w); // 前の記録の後片づけ（0.7秒後に閉じる）が終わってから
  sh.style.visibility='hidden';$('jvAdd').click();await wait(60); // 開いた状態のまま見えなくしておく（閉じると臨時収入モードが解除されるため）
  const c=v=>{const b=[...sh.querySelectorAll(v[0])].find(x=>x.dataset[v[1]]===v[2]);if(b)b.click();return !!b;};
  c(['[data-m]','m',st.inc?'i':'x']);
  if(!st.inc)c(['#exCat [data-c]','c',st.cat]);
  const own=st.who?'心愛':'マル';if(!c(['#exPay [data-p]','p',own+'|'+st.pay[st.who]]))throw new Error('支払方法が見つからないよ');
  await wait(20);
  if(document.querySelector('#exSheet .mode .on').dataset.m!==(st.inc?'i':'x'))throw new Error('記録できなかったよ。もう一度押してね');
  window.__exCar=st.car;const a=$('exAmt');a.value=st.s;a.dispatchEvent(new Event('input',{bubbles:true}));$('exItem').value=st.memo||'';$('exDate').value=st.date;
  const li=$('exLit'),od=$('exOdo'),gs=!st.inc&&st.cat==='ガソリン';if(li)li.value=gs&&+st.lit>0?st.lit:'';if(od)od.value=gs?st.odo:'';window.__exRange=gs&&st.rng!==''?+st.rng:null;window.__exAfter=gs&&+st.aft>0?+st.aft:null;$('exMsg').textContent='';await wait(20);
}
async function go(){
  if(st.busy||!(+st.s>0))return;st.busy=true;st.msg='';drawE();
  try{
    const g0=gauge(),t=(st.inc?(st.memo||'臨時収入'):st.cat)+'　¥'+N(st.s)+'　'+(st.who?'KOKOA':'MARU')+'・'+st.pay[st.who],nowP=keyOf(st.date)===NOWK;
    await fill();$('exGo').click();
    let m='';for(let i=0;i<100;i++){await wait(100);m=tx('exMsg');if(m)break;if(!$('exAmt').value)break;}
    const ok=/記録しました|入金|追加しました/.test(m)||(!$('exAmt').value&&!/できません|確定済み|入れてね/.test(m));
    if(!ok)throw new Error(m||'電波を確認して、もう一度押してね');
    try{const q=[...st.pay];if(st.pb)q[st.pb[0]]=st.pb[1];localStorage.setItem('nxPay',JSON.stringify(q));}catch(_){}
    st.done={t:t+(nowP?'':'　'+dl(st.date)),left:g0.left,rest:nowP?g0.rest:g0.left};
  }catch(e){st.msg=e.message||'記録できなかったよ';}
  {lastRec=Date.now();const x=$('exSheet');x.classList.remove('on');x.style.visibility='';}
  st.busy=false;drawE();
}
$('nxEd').onclick=async()=>{if(st.busy)return;st.msg='';try{await fill();}catch(_){}closeE();$('exSheet').style.visibility='';$('exSheet').classList.add('on');};
ent.addEventListener('input',e=>{if(e.target.id==='nxEm')st.memo=e.target.value;});
ent.addEventListener('change',e=>{if(e.target.id==='nxEdt'&&e.target.value){st.date=e.target.value;drawE();}});
ent.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||st.busy)return;const a=b.dataset.a,v=b.dataset.v;st.msg='';if(swp){swp.cancel();swp=null;}
  if(a==='k'&&st.f){const k=st.f,n=(st[k]+(v==='.'&&!st[k]?'0.':v)).replace(/^0+(?=\d)/,'');if(k==='lit'?/^\d{1,3}(\.\d{0,2})?$/.test(n):n.length<=(k==='odo'?7:4))st[k]=n;}
  else if(a==='del'&&st.f)st[st.f]=st[st.f].slice(0,-1);
  else if(a==='gf')st.f=st.f===v?'':v;
  else if(a==='k'){const n=(st.s+v).replace(/^0+/,'');if(n.length<8)st.s=n;}
  else if(a==='del')st.s=st.s.slice(0,-1);
  else if(a==='cat'){st.cat=v;st.more=false;st.f='';subPay();}else if(a==='more')st.more=true;
  else if(a==='mode'){st.inc=!!v;st.more=false;st.f='';}else if(a==='who'){st.who=1-st.who;subPay();}
  else if(a==='pay'){st.pay[st.who]=v;st.pb=null;}else if(a==='car')st.car=v;
  else if(a==='go'){go();return;}else if(a==='home'){closeE();data();return;}
  else if(a==='again'){const w=st.who;openE();st.who=w;}
  drawE();});
addEventListener('resize',()=>{if(ent.classList.contains('on')&&document.activeElement!==$('nxEm'))drawE();});

/* ---------- 支払いの一覧：支払い済みにする・予定を消す ---------- */
const yy=document.createElement('div');yy.id='nxY';yy.setAttribute('role','dialog');yy.setAttribute('aria-label','支払いの一覧');
yy.innerHTML=`<div class="hd"><b>支払い</b><button class="x" aria-label="閉じる">${ic('<path d="M6 6l12 12M18 6L6 18"/>',24)}</button></div><div id="nxYM" role="status"></div><div id="nxYB"></div>`;
document.body.appendChild(yy);let ask='',yBusy=false,yRows=[];
const openY=window.nxPay=()=>{ask='';$('nxYM').textContent='';drawY();yy.classList.add('on');$('nxYB').scrollTop=0;};
yy.querySelector('.x').onclick=()=>{yy.classList.remove('on');data();};
// この期間に支払い済みにしたもの（まちがえて押したとき、ここから戻せる）
function paidNow(){const o=[],[py,pm]=NOWK.split('-').map(Number),PK=pm===1?(py-1)+'-12':py+'-'+String(pm-1).padStart(2,'0'); // 前の期間の分は、押してから7日のあいだだけ出す
  for(const K of [NOWK,PK]){const add=(n,a,w,pk,d,once)=>{const v=(S.paid||{})[pk];if(isPaid(pk)&&!movedTo(pk)&&(K===NOWK||typeof v==='number'&&Date.now()-v<6048e5))o.push({n,a,w,pk,once,date:new Date(d+'T00:00')});};
    for(const k of ['me','ko'])((S.fixed||{})[k]||[]).forEach(f=>{if(+f.day>0){const d=occOf(f.day,K);add(f.label,f.amount,k==='me'?'自分':'心愛',fid(k,f)+'|'+d,d);}});
    (S.subs||[]).forEach(s=>{if(+s.day>0){const d=occOf(s.day,K);add(s.name,s.amount,s.who||'自分',sid(s)+'|'+d,d);}});
    ((S.extras||{})[K]||[]).forEach(x=>{if(x&&x.date)add(x.label,x.amount,x.who||'自分',xid(x)+'|'+x.date,x.date,1);});}
  return o;}
/* 支払い予定と、記録した出費の照らし合わせ。金額が同じ（または名前が同じで金額が近い）ものを見つけて「もう払った？」と聞く。
   押すまで支払い済みにはしない。結びつけた出費は S.payLink、「ちがう」は S.payNo に残して、くり返し聞かない */
const pmK=v=>String(v||'').normalize('NFKC').toLowerCase().replace(/[^0-9a-z\u3040-\u30ff\u4e00-\u9fff]/g,'');
const pmName=(a,b)=>{a=pmK(a);b=pmK(b);if(!a||!b)return false;const [m,l]=a.length<b.length?[a,b]:[b,a];return m.length>=(/^[0-9a-z]+$/.test(m)?3:2)&&l.includes(m);};
function payMatch(){
  let U=[];try{U=[...overdueList(),...dueList().L];}catch(_){return [];}
  const link=S.payLink||{},no=S.payNo||{},used=new Set(Object.keys(link).filter(k=>isPaid(k)).map(k=>link[k])),C=[],seen=new Set();
  for(const x of U){if(!x||seen.has(x.pk)||isPaid(x.pk)||!(+x.a>0))continue;seen.add(x.pk);
    for(const e of EXP||[]){if(!e||!e.date||used.has(e.id)||(no[x.pk]||[]).includes(e.id))continue;
      const dd=Math.round((new Date(e.date+'T00:00')-x.date)/864e5);if(dd<-12||dd>45)continue; // 早めに払ったのは12日前まで、遅れたのは45日後まで
      const same=+e.amount===+x.a,nm=[e.item,e.shop,e.category].some(v=>pmName(v,x.n));if(!same&&!(nm&&Math.abs(+e.amount-x.a)<=x.a*.15))continue;
      C.push({x,e,same,sc:(same?2:0)+(nm?3:0)+(x.c&&x.c===e.category?1:0)-Math.abs(dd)/60});}}
  C.sort((a,b)=>b.sc-a.sc);const px=new Set(),pe=new Set();
  return C.filter(c=>{if(px.has(c.x.pk)||pe.has(c.e.id))return false;px.add(c.x.pk);pe.add(c.e.id);return true;}).sort((a,b)=>a.x.date-b.x.date);
}
/* サブスクに登録していないサブスクさがし。①カテゴリがサブスク ②よくあるサービスの名前 ③毎月同じ名前・近い金額 の出費を「これはサブスク？」と聞く。
   押すまで登録しない。「ちがう」は S.subNo（名前）に残して、もう聞かない */
const SUBW=/netflix|ネットフリックス|youtube|spotify|chatgpt|openai|claude|anthropic|gemini|suno|googleone|appleone|applemusic|icloud|amazonprime|アマゾンプライム|amazonmusic|audible|kindleunlimited|disney|ディズニープラス|hulu|unext|dazn|abema|dアニメ|dマガジン|linemusic|canva|adobe|microsoft365|notion|dropbox|nintendoswitchonline|playstationplus|reelshort|goodshort|タベキル|vidiq/;
function subGuess(){
  const subs=(S.subs||[]).filter(x=>x&&x.name),no=S.subNo||[],link=S.payLink||{},lk=new Set(Object.keys(link).filter(k=>k.startsWith('s:')).map(k=>link[k]));
  const fx=[...((S.fixed||{}).me||[]),...((S.fixed||{}).ko||[])],nm=e=>String(e.item||e.shop||'').trim(),G={},t=new Date(todayStr+'T00:00'),ago=e=>Math.round((t-new Date(e.date+'T00:00'))/864e5);
  (EXP||[]).forEach(e=>{if(!e||!e.date||!(+e.amount>0))return;const k=pmK(nm(e));if(k.length>1)(G[k]=G[k]||[]).push(e);});
  const O=[];for(const k in G){if(no.includes(k))continue;const L=G[k].sort((a,b)=>b.date.localeCompare(a.date)),e=L[0],c=e.category;if(ago(e)>45||ago(e)<0||L.some(x=>lk.has(x.id)))continue;
    if([...subs.map(x=>x.name),...fx.map(x=>x.label)].some(n=>pmName(n,nm(e)))||(S.subsOff||[]).some(x=>pmName(x.name,nm(e))&&e.date<=(x.off||'')))continue; // 解約したものは、解約した日までの出費なら聞かない。そのあとにまた引かれたら聞く
    const rep=!LIVING.includes(c)&&!['外食','ガソリン','デート・旅行','家賃','車','税金','返済','保険'].some(n=>(OLDMAP[n]||n)===c)&&L.some(x=>{const d=ago(x)-ago(e);return d>=25&&d<=36&&Math.abs(x.amount-e.amount)<=e.amount*.15;});
    if(c==='サブスク'||SUBW.test(k)||rep)O.push({e,k,n:nm(e)});}
  return O.sort((a,b)=>b.e.date.localeCompare(a.e.date));
}
function subAdd(m){const e=m.e,day=+e.date.slice(8,10),sb={name:m.n.slice(0,30),amount:+e.amount,day,who:e.payer==='心愛'||(!e.payer&&e.who==='心愛')?'心愛':'自分',from:''};(S.subs=S.subs||[]).push(sb);S.paid=S.paid||{};
  let K=keyOf(typeof TRACK_FROM==='string'?TRACK_FROM:e.date);const last=keyOf(e.date);for(let i=0;i<60&&K<last;i++){const pk=sid(sb)+'|'+occOf(day,K);if(!S.paid[pk])S.paid[pk]=1;const [y,mo]=K.split('-').map(Number);K=mo===12?(y+1)+'-01':y+'-'+String(mo+1).padStart(2,'0');} // 登録する前の月は、未払いとして出さない
  const pk=sid(sb)+'|'+occOf(day,last);S.paid[pk]=Date.now();(S.payLink=S.payLink||{})[pk]=e.id;}
let yM=[],yS=[];
function drawY(){
  let od=[],up=[],pd=[];try{const D=dueList().L;od=overdueList().map(x=>({...x,od:1}));up=D.filter(x=>!isPaid(x.pk));pd=paidNow();const s=new Set(pd.map(x=>x.pk));D.forEach(x=>{if(isPaid(x.pk)&&!movedTo(x.pk)&&!s.has(x.pk))pd.push(x);});pd.sort((a,b)=>b.date-a.date);}catch(_){}
  yRows=[...od,...up,...pd];let i=0;const W='日月火水木金土',t0=new Date(todayStr+'T00:00');
  const row=(x,on)=>{const n=i++,d=x.date,w=x.w==='2人'?'2人':x.w==='心愛'?'KOKOA':'MARU',df=Math.round((d-t0)/864e5);
    return `<div class="r${x.od?' od':''}"><div class="l"><button class="ck${on?' on':''}" data-y="p" data-i="${n}" aria-pressed="${on}" aria-label="${E(x.n)}を${on?'未払いに戻す':'支払い済みにする'}"><i>${on?ic('<path d="M5 12.500l4.500 4.500L19 7.500"/>',18):''}</i></button><div class="t"><b>${E(x.n)}</b><span>${d.getMonth()+1}/${d.getDate()}（${W[d.getDay()]}）${on?'':x.od?'　<em>未払い</em>':df===0?'　今日':'　あと'+df+'日'}　${w}</span></div><span class="y nxN">¥${N(x.a)}</span>${x.once?`<button class="tr" data-y="a" data-i="${n}" aria-label="${E(x.n)}を削除">${ic('<path d="M4 7h16M9.500 7V4.500h5V7M6.500 7l1 13h9l1-13M10 11v5.500M14 11v5.500"/>',20)}</button>`:'<span class="sp"></span>'}</div>${ask===x.pk+'#'+n?`<div class="q">この予定を削除する？ 消すと元に戻せないよ。<div><button data-y="n">やめる</button><button class="d" data-y="d" data-i="${n}">削除する</button></div></div>`:''}</div>`;};
  const sec=(t,L,on,c)=>L.length?`<h3${c?' class="od"':''}>${t}</h3>`+L.map(x=>row(x,on)).join(''):'';
  try{yM=payMatch();}catch(_){yM=[];}try{const u=new Set(yM.map(m=>m.e.id));yS=subGuess().filter(m=>!u.has(m.e.id));}catch(_){yS=[];}
  const md=d=>`${d.getMonth()+1}/${d.getDate()}`,mt=yM.length+yS.length?`<div class="mb"><h3 class="mh"><span>要確認</span>${yM.length+yS.length}件</h3>${yM.length?'<p class="mp">もう払ったかも。支払い予定と似た出費の記録があるよ。</p>':''}${yM.map((m,j)=>`<div class="mc"><div class="l"><div class="t"><b>${E(m.x.n)}</b><span>支払い予定　${md(m.x.date)}</span></div><span class="y nxN">¥${N(m.x.a)}</span></div><div class="l lo"><div class="t"><b>${E(m.e.item||m.e.shop||m.e.category)}</b><span>記録した出費　${md(new Date(m.e.date+'T00:00'))}　${E(m.e.category)}${m.e.method?'・'+E(m.e.method):''}</span></div><span class="y nxN">¥${N(m.e.amount)}</span></div>${m.same?'':'<div class="mw">金額が少しちがうよ</div>'}<div class="mq"><button data-y="mn" data-j="${j}">ちがう</button><button class="ok" data-y="my" data-j="${j}">同じ・支払い済みにする</button></div></div>`).join('')}${yS.length?'<p class="mp">これはサブスク？　まだ登録していないみたい。</p>':''}${yS.map((m,j)=>`<div class="mc"><div class="l"><div class="t"><b>${E(m.n)}</b><span>記録した出費　${md(new Date(m.e.date+'T00:00'))}　${E(m.e.category)}${m.e.method?'・'+E(m.e.method):''}</span></div><span class="y nxN">¥${N(m.e.amount)}</span></div><div class="ms">登録すると、毎月${+m.e.date.slice(8,10)}日の支払い予定に出るよ</div><div class="mq"><button data-y="sn" data-j="${j}">ちがう</button><button class="ok" data-y="sy" data-j="${j}">サブスクに登録する</button></div></div>`).join('')}</div>`:'';
  let ml='';try{const n=window.nxMiss().length;if(n)ml=`<button data-y="ml" class="mlb">${ic('<path d="M4 6h16v12H4zM4 7l8 6 8-6"/>',20)}<span>記録がないかも　${n}件<small>支払いのメールと照らし合わせたよ</small></span>${ic('<path d="M9 6l6 6-6 6"/>',18)}</button>`;}catch(_){}
  const h=ml+mt+sec('未払い',od,false,1).replace('</h3>',`</h3><button class="yall" data-y="all">未払い${od.length}件を全部片づける</button>`)+sec('これから',up,false)+sec('支払い済み',pd,true);
  $('nxYB').innerHTML=(h||'<p style="padding-top:40px;text-align:center;font-size:15px">支払いの予定はないよ</p>')+'<p class="nt">四角を押すと支払い済み。もう一度押すと戻せるよ。ゴミ箱は、毎月の支払いにはつかないよ。</p><button data-y="fx" style="display:block;width:100%;height:48px;margin-top:14px;border-radius:24px;border:1px solid rgba(185,140,255,.5);color:#dcc8ff;font-size:15px">毎月の固定費を見る</button>';
}
async function saveY(msg){const el=document.createElement('i');await Promise.race([save(el),wait(5000)]);$('nxYM').textContent=/できま/.test(el.textContent)?'保存できなかったよ。電波を確認してね':msg;}
yy.addEventListener('click',async e=>{const b=e.target.closest('[data-y]');if(!b||yBusy)return;const a=b.dataset.y,x=yRows[+b.dataset.i];
  if(a==='fx'){window.nxOpenPanel('fx');return;}if(a==='ml'){window.nxOpenPanel('ml');return;}
  if(a==='n'){ask='';drawY();return;}
  // 未払いをまとめて支払い済みに。出費には足さない。S.payDone＝「もう出費に入れた」と言われた支払い（1日に使っていい額から、もう一度引かない）
  if(a==='all'){const L=yRows.filter(x=>x.od&&!isPaid(x.pk));if(!L.length)return;const T=L.reduce((a,x)=>a+(+x.a||0),0);
    if(!await window.nxAsk(`未払い${L.length}件（¥${N(T)}）を支払い済みにする？ 出費の記録は増えないよ。払ったのに出費に入れていないものがあれば、先に入れてね。`,'片づける'))return;
    yBusy=true;try{S.paid=S.paid||{};S.payDone=S.payDone||{};L.forEach(x=>{S.paid[x.pk]=Date.now();S.payDone[x.pk]=1;});render();drawY();await saveY(L.length+'件を支払い済みにしたよ');}catch(_){$('nxYM').textContent='うまくいかなかったよ。もう一度押してね';}yBusy=false;return;}
  if(a==='sy'||a==='sn'){const m=yS[+b.dataset.j];if(!m)return;yBusy=true;try{
      if(a==='sy')subAdd(m);else S.subNo=[...new Set([...(S.subNo||[]),m.k])];
      const y=$('nxYB').scrollTop;render();try{renderSettings();}catch(_){}drawY();$('nxYB').scrollTop=y;await saveY(a==='sy'?'「'+m.n+'」をサブスクに登録したよ':'もう聞かないようにしたよ');}catch(_){$('nxYM').textContent='うまくいかなかったよ。もう一度押してね';}yBusy=false;return;}
  if(a==='my'||a==='mn'){const m=yM[+b.dataset.j];if(!m)return;yBusy=true;try{
      if(a==='my'){(S.paid=S.paid||{})[m.x.pk]=Date.now();(S.payLink=S.payLink||{})[m.x.pk]=m.e.id;}else{const q=S.payNo=S.payNo||{};q[m.x.pk]=[...(q[m.x.pk]||[]),m.e.id];}
      const y=$('nxYB').scrollTop;render();drawY();$('nxYB').scrollTop=y;await saveY(a==='my'?'「'+m.x.n+'」を支払い済みにしたよ':'別のものとして覚えたよ');}catch(_){$('nxYM').textContent='うまくいかなかったよ。もう一度押してね';}yBusy=false;return;}
  if(!x)return;
  if(a==='a'){ask=x.pk+'#'+b.dataset.i;$('nxYM').textContent='';drawY();return;}
  yBusy=true;let msg='';
  try{
    S.paid=S.paid||{};
    if(a==='p'){const on=!isPaid(x.pk);if(on)S.paid[x.pk]=Date.now();else{delete S.paid[x.pk];if(S.payLink)delete S.payLink[x.pk];if(S.payDone)delete S.payDone[x.pk];}msg=on?'支払い済みにしたよ':'未払いに戻したよ';}
    else{ // 同じ名前・金額・日付の予定を1件だけ消す
      let hit=0,same=0;for(const k in S.extras||{}){const A=S.extras[k];if(!Array.isArray(A))continue;for(let j=0;j<A.length;j++){const v=A[j];if(v&&v.date&&xid(v)+'|'+v.date===x.pk){if(!hit){A.splice(j--,1);hit=1;}else same=1;}}}
      if(hit&&!same)delete S.paid[x.pk];msg=hit?'削除したよ':'もう消えているよ';}
    ask='';render();try{renderSettings();}catch(_){}drawY();await saveY(msg);
  }catch(_){$('nxYM').textContent='うまくいかなかったよ。もう一度押してね';}
  yBusy=false;});

/* ---------- v1.36：お知らせ・貯金・2人の精算・月のふりかえり ---------- */
(function(){
const css2=document.createElement('style');css2.textContent=`
.nxP{position:fixed;inset:0;z-index:186;display:none;flex-direction:column;background:linear-gradient(rgba(5,4,12,.84),rgba(5,4,12,.84)),url(night.svg) center bottom/100% auto no-repeat,#05050c;color:#fff;font-family:"Murecho","Noto Sans JP",-apple-system,"Hiragino Sans",sans-serif;line-height:1.5}.nxP.on{display:flex}
.nxP button,.nxP input,.nxP select{font-family:inherit;color:inherit;border:0;background:none;padding:0;margin:0;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.nxP button:focus-visible,.nxP input:focus-visible{outline:2px solid #fff;outline-offset:2px}
.nxP .zhd{flex:none;display:flex;align-items:center;justify-content:space-between;padding:calc(8px + env(safe-area-inset-top)) 8px 4px 20px}.nxP .zhd b{font-size:18px}.nxP .zx{width:48px;height:48px;display:flex;align-items:center;justify-content:center}
.nxP .zbd{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 20px calc(28px + env(safe-area-inset-bottom))}.nxP .zbd>*{max-width:480px;margin-left:auto;margin-right:auto}
.nxP .zms{flex:none;text-align:center;font-size:14px;color:#ffd66b;min-height:22px;padding:0 20px}
.nxP h3{font-size:13px;font-weight:700;color:#dcc8ff;margin:20px auto 6px;padding:0;border:0;letter-spacing:0}
.nxP .zcd{background:rgba(255,255,255,.045);border:1px solid #37304d;border-radius:18px;padding:14px 16px;margin-bottom:10px}
.nxP .zbig{font-family:"Saira","NumFX",sans-serif;font-weight:600;font-size:34px;line-height:1.15}
.nxP .zsm{font-size:12px;color:#c9c5d6}.nxP .znt{font-size:13px;color:#c9c5d6;margin-top:14px}
.nxP .zr{display:flex;align-items:center;gap:8px;min-height:44px;border-bottom:1px solid #2e2842}.nxP .zr:last-child{border-bottom:0}
.nxP .zr .zt{flex:1;min-width:0}.nxP .zr .zt b{display:block;font-size:14px;font-weight:600;overflow-wrap:anywhere}.nxP .zy{font-family:"Saira",sans-serif;font-weight:600;font-size:16px;flex:none}
.nxP .zpl{flex:none;width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:#c9c5d6;margin-right:-10px}
.nxP .zbtn{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;min-height:48px;border-radius:24px;background:#b98cff;color:#17082e;font-size:15px;font-weight:700;margin-top:10px}
.nxP .zbtn.zs{background:#32264e;color:#fff}.nxP .zbtn:disabled{opacity:.45}
.nxP .zseg{display:flex;gap:6px}.nxP .zseg button{flex:1;height:44px;border-radius:22px;background:#262138;color:#e2e2e6;font-size:14px}.nxP .zseg button.on{background:#f2f2f5;color:#0b0b0e;font-weight:700}
.nxP .zin{display:flex;align-items:center;gap:8px;height:48px;border-bottom:1px solid #6a6284;margin-top:6px}.nxP .zin span{color:#c9c5d6;font-size:13px;flex:none;min-width:48px}
.nxP .zin input{flex:1;min-width:0;height:44px;font-size:16px;color-scheme:dark;-webkit-appearance:none;appearance:none}
.nxP .zbar{height:8px;border-radius:4px;background:#2a2440;overflow:hidden;margin-top:8px}.nxP .zbar i{display:block;height:100%;background:#b98cff;border-radius:4px}
.nxP .zq{padding:2px 0 10px;font-size:14px}.nxP .zq div{display:flex;gap:8px;margin-top:8px}.nxP .zq button{flex:1;height:44px;border-radius:22px;background:#32264e;font-weight:700}.nxP .zq .zd{background:#ff6b6b;color:#25040a}
.nxP .zpos{color:#7cf0a8}.nxP .zneg{color:#ff9aa8}
.nxP .zar{width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:#dcc8ff}
#nxToast{position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translate(-50%,-140%);z-index:60;width:min(360px,calc(100% - 24px));box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:18px;background:rgba(28,22,48,.96);border:1px solid #6b55a8;color:#fff;font:600 13px "Murecho","Noto Sans JP",sans-serif;visibility:hidden;transition:transform .35s,visibility 0s .35s;text-align:left;-webkit-tap-highlight-color:transparent}
#nxToast.on{transform:translate(-50%,0);visibility:visible;transition:transform .35s}#nxToast small{display:block;font-weight:400;color:#c9c5d6;font-size:12px}
@media (prefers-reduced-motion: reduce){#nxToast{transition:none}}`;document.head.appendChild(css2);

const X=ic('<path d="M6 6l12 12M18 6L6 18"/>',24),TR=ic('<path d="M4 7h16M9.500 7V4.500h5V7M6.500 7l1 13h9l1-13M10 11v5.500M14 11v5.500"/>',20);
function panel(id,title){const el=document.createElement('div');el.className='nxP';el.id=id;el.setAttribute('role','dialog');el.setAttribute('aria-label',title);
  el.innerHTML=`<div class="zhd"><b>${title}</b><button class="zx" aria-label="閉じる">${X}</button></div><div class="zms" role="status"></div><div class="zbd"></div>`;
  document.body.appendChild(el);const p={el,bd:el.querySelector('.zbd'),ms:el.querySelector('.zms'),draw:()=>{}};
  el.querySelector('.zx').onclick=()=>{el.classList.remove('on');data();};
  p.open=()=>{p.ms.textContent='';p.draw();el.classList.add('on');p.bd.scrollTop=0;};return p;}
async function keep(p,msg){const el=document.createElement('i');try{render();}catch(_){}try{renderSettings();}catch(_){}await Promise.race([save(el),wait(5000)]);p.ms.textContent=/できま/.test(el.textContent)?'保存できなかったよ。電波を確認してね':msg;}
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const md2=s=>{const d=new Date(s+'T00:00');return (d.getMonth()+1)+'/'+d.getDate();};
const prevK=k=>{let [y,m]=k.split('-').map(Number);m--;if(!m){m=12;y--;}return y+'-'+String(m).padStart(2,'0');};
const nextK=k=>{let [y,m]=k.split('-').map(Number);m++;if(m>12){m=1;y++;}return y+'-'+String(m).padStart(2,'0');};
const lsG=k=>{try{return localStorage.getItem(k);}catch(_){return null;}},lsS=(k,v)=>{try{localStorage.setItem(k,v);}catch(_){}};
const WHO={'自分':'MARU','心愛':'KOKOA','2人':'2人'};

/* ===== 1. 支払いのお知らせ ===== */
const NT=panel('nxNt','支払いのお知らせ');
const dueIn=n=>{try{const L=[...overdueList().map(x=>({...x,od:1,diff:-1})),...dueList().L.filter(x=>x.diff>=0&&x.diff<=n)];return L.filter(x=>!isPaid(x.pk));}catch(_){return [];}};
const ND=()=>+S.notifyDays||10;
function ics(){
  const esc2=s=>String(s).replace(/[\\;,]/g,m=>'\\'+m).replace(/\n/g,'\\n'),dd=d=>ymd(d).replace(/-/g,''),N0=ND(),L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//CoaMaru//koamaru//JA','CALSCALE:GREGORIAN','X-WR-CALNAME:こあまる家の支払い'];
  const alarm=()=>['BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:支払いの'+N0+'日前','TRIGGER:-P'+(N0-1)+'DT15H','END:VALARM','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:支払いは明日','TRIGGER:-PT15H','END:VALARM'];
  const ev=(uid,title,d,rr)=>{const e=new Date(d);e.setDate(e.getDate()+1);L.push('BEGIN:VEVENT','UID:'+uid+'@coamaru','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,''),'DTSTART;VALUE=DATE:'+dd(d),'DTEND;VALUE=DATE:'+dd(e),'SUMMARY:'+esc2(title));if(rr)L.push(rr);L.push(...alarm(),'END:VEVENT');};
  const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return (h>>>0).toString(36);};let n=0;
  const rep=(id,name,amt,day,w)=>{if(!(+day>=1&&+day<=31))return;const nd=nextDue(+day).date;ev('m-'+hash(id),`【こあまる家】${name} ¥${N(amt)}（${WHO[w]||'MARU'}）`,nd,'RRULE:FREQ=MONTHLY;BYMONTHDAY='+(+day<=28?+day:-1));n++;};
  ((S.fixed||{}).me||[]).forEach(f=>rep(fid('me',f),f.label,f.amount,f.day,'自分'));((S.fixed||{}).ko||[]).forEach(f=>rep(fid('ko',f),f.label,f.amount,f.day,'心愛'));
  (S.subs||[]).forEach(s=>rep(sid(s),s.name,s.amount,s.day,s.who||'自分'));
  Object.values(S.extras||{}).flat().forEach(x=>{if(!x||!x.date||x.date<todayStr)return;const pk=xid(x)+'|'+x.date;if(isPaid(pk))return;ev('x-'+hash(pk),`【こあまる家】${splitL(x.label)[0]} ¥${N(x.amount)}（${WHO[x.who]||'MARU'}）`,new Date(x.date+'T00:00'));n++;});
  L.push('END:VCALENDAR');return {text:L.join('\r\n'),n};}
async function toCal(){const {text,n}=ics();if(!n){NT.ms.textContent='入れる支払いがないよ';return;}
  const f=new File([text],'koamaru-shiharai.ics',{type:'text/calendar'});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'こあまる家の支払い'});NT.ms.textContent='共有の画面から「カレンダー」を選んでね';return;}}catch(e){if(e&&e.name==='AbortError')return;}
  const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download='koamaru-shiharai.ics';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);
  NT.ms.textContent='ファイルを開いて、カレンダーに追加してね';}
NT.draw=()=>{const L=dueIn(ND()),perm=('Notification' in window)?Notification.permission:'none',on=lsG('nxTo')!=='0';
  NT.bd.innerHTML=`<h3>${ND()}日以内の支払い</h3><div class="zcd">${L.length?L.map(x=>`<div class="zr"><div class="zt"><b>${E(splitL(x.n)[0])}</b><span class="zsm">${x.od?'<span class="zneg">未払い</span>':x.diff===0?'今日':x.diff===1?'明日':'あと'+x.diff+'日'}　${(x.date.getMonth()+1)+'/'+x.date.getDate()}　${WHO[x.w]||'MARU'}</span></div><span class="zy">¥${N(x.a)}</span></div>`).join(''):'<p class="zsm" style="margin:6px 0">近い支払いはないよ</p>'}</div>
  <h3>アプリを開いたとき</h3><div class="zcd"><div class="zr"><div class="zt"><b>上にお知らせを出す</b><span class="zsm">${ND()}日以内の支払いがあると、1日1回出るよ</span></div><button class="zpl" data-n="tog" role="switch" aria-checked="${on}" aria-label="アプリを開いたときのお知らせ" style="width:56px">${on?'<b style="color:#b98cff">ON</b>':'<span>OFF</span>'}</button></div>
  <div class="zr"><div class="zt"><b>スマホの通知</b><span class="zsm">${perm==='granted'?'許可ずみ。開いたとき、今日・明日の支払いを通知で出すよ':perm==='denied'?'ブロックされているよ。スマホの設定から許可できるよ':perm==='none'?'このスマホでは使えないよ':'許可すると、開いたときに今日・明日の支払いを通知で出すよ'}</span></div>${perm==='default'?'<button class="zpl" data-n="perm" style="width:64px;color:#b98cff;font-weight:700">許可</button>':''}</div></div>
  <h3>アプリを開かなくても知らせる</h3><div class="zcd"><p class="zsm" style="margin:0">スマホのカレンダーに支払い日を入れると、<b style="color:#fff">${ND()}日前と前日の朝9時</b>にカレンダーが知らせてくれるよ。毎月の支払いは、毎月くり返しで入るよ。</p><button class="zbtn" data-n="cal">カレンダーに入れる</button><p class="zsm" style="margin:8px 0 0">金額や日にちを変えたときは、前の予定を消してからもう一度入れてね。</p></div>`;};
NT.bd.addEventListener('click',async e=>{const b=e.target.closest('[data-n]');if(!b)return;const a=b.dataset.n;
  if(a==='tog'){lsS('nxTo',lsG('nxTo')==='0'?'1':'0');NT.draw();}
  else if(a==='perm'){try{await Notification.requestPermission();}catch(_){}NT.draw();notifyNow(true);}
  else if(a==='cal')toCal();});
const toast=document.createElement('button');toast.id='nxToast';toast.type='button';toast.setAttribute('aria-live','polite');document.body.appendChild(toast);
let tt,tgo=null;toast.onclick=()=>{toast.classList.remove('on');try{tgo?tgo():window.nxPay&&window.nxPay();}catch(_){}};
function notifyNow(force){
  if(!force&&(document.getElementById('nxS')||!window.__nxReady))return setTimeout(()=>notifyNow(force),800);
  const day=todayStr,L=dueIn(ND());if(!L.length)return;
  if(lsG('nxTo')!=='0'&&(force||lsG('nxTd')!==day)){lsS('nxTd',day);tgo=null;const x=L[0],more=L.length-1;
    toast.innerHTML=`${ic('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.300 21a1.940 1.940 0 0 0 3.400 0"/>',22)}<span>${x.od?'未払い':x.diff===0?'今日':x.diff===1?'明日':'あと'+x.diff+'日'}：${E(splitL(x.n)[0])} ¥${N(x.a)}${more?` ほか${more}件`:''}<small>タップで支払いの一覧</small></span>`;
    toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),7000);}
  try{if(('Notification' in window)&&Notification.permission==='granted'){const S2=L.filter(x=>x.diff<=1),k='nxNn'+day;if(S2.length&&(force||lsG(k)!=='1')){lsS(k,'1');
    const body=S2.map(x=>`${x.od?'未払い':x.diff===0?'今日':'明日'} ${splitL(x.n)[0]} ¥${N(x.a)}`).join('\n'),o={body,icon:'icon-192.png',tag:'koamaru-pay'};
    (navigator.serviceWorker&&navigator.serviceWorker.ready?navigator.serviceWorker.ready.then(r=>r.showNotification('こあまる家の支払い',o)):Promise.reject()).catch(()=>{try{new Notification('こあまる家の支払い',o);}catch(_){}});}}}catch(_){}
}
setTimeout(()=>notifyNow(false),1500);document.addEventListener('visibilitychange',()=>{if(!document.hidden)notifyNow(false);});

/* ===== 2. 貯金 ===== */
const SV=panel('nxSv','貯金');let svW='2人',svAsk='';
SV.draw=()=>{const now=+S.savedNow||0,G=(S.goals||[]).filter(g=>g&&g.name),log=(S.saveLog||[]).slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')||b.id-a.id);
  const goal=g=>{const tg=+g.target||0,p=tg>0?Math.min(1,now/tg):0;let left='';if(g.ym){const [y,m]=g.ym.split('-').map(Number),t=new Date(todayStr+'T00:00'),n=Math.max(0,(y-t.getFullYear())*12+(m-(t.getMonth()+1)));left=`${y}年${m}月まで・あと${n}か月`;
      if(tg>now&&n>0)left+=`・毎月 ¥${N(Math.ceil((tg-now)/n))} で達成`;}
    return `<div class="zcd"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><b style="font-size:15px">${E(g.name)}</b><span class="zy">${tg?Math.round(p*100)+'%':''}</span></div><div class="zbar"><i style="width:${(p*100).toFixed(1)}%"></i></div><div class="zsm" style="margin-top:6px">${tg?`¥${N(now)} ／ 目標 ¥${N(tg)}`:'目標額は設定から入れられるよ'}${left?'<br>'+left:''}</div></div>`;};
  SV.bd.innerHTML=`<div class="zcd" style="text-align:center"><div class="zsm">2人の貯金</div><div class="zbig">¥${N(now)}</div>${+S.saving?`<div class="zsm">毎月の予定 ¥${N(S.saving)}</div>`:''}</div>
  ${G.map(goal).join('')}
  <h3>貯金を記録する</h3><div class="zcd"><div class="zin"><span>金額</span><input id="svA" inputmode="numeric" autocomplete="off" placeholder="0" aria-label="金額"></div>
  <div class="zin"><span>日付</span><input id="svD" type="date" value="${todayStr}" aria-label="日付"></div><div class="zin"><span>メモ</span><input id="svM" autocomplete="off" placeholder="なくてOK" aria-label="メモ"></div>
  <div class="zseg" style="margin-top:12px" role="group" aria-label="だれが">${['自分','心愛','2人'].map(w=>`<button data-s="w" data-v="${w}" class="${svW===w?'on':''}" aria-pressed="${svW===w}">${WHO[w]}</button>`).join('')}</div>
  <div style="display:flex;gap:8px"><button class="zbtn" data-s="in">入れた</button><button class="zbtn zs" data-s="out">引き出した</button></div></div>
  <h3>記録</h3><div class="zcd">${log.length?log.map(l=>`<div class="zr"><div class="zt"><b class="${l.amount<0?'zneg':'zpos'}">${l.amount<0?'引き出し':'入金'}</b><span class="zsm">${md2(l.date)}　${WHO[l.who]||''}${l.memo?'　'+E(l.memo):''}</span></div><span class="zy ${l.amount<0?'zneg':''}">${l.amount<0?'−':'+'}¥${N(l.amount)}</span><button class="zpl" data-s="ask" data-i="${l.id}" aria-label="この記録を削除">${TR}</button></div>${svAsk==l.id?`<div class="zq">この記録を消す？ 貯金の合計からも戻すよ。<div><button data-s="no">やめる</button><button class="zd" data-s="del" data-i="${l.id}">削除する</button></div></div>`:''}`).join(''):'<p class="zsm" style="margin:6px 0">まだ記録がないよ</p>'}</div>
  <p class="znt">記録しても、ホームの利用可能額は変わらないよ。</p>`;};
SV.bd.addEventListener('input',e=>{if(e.target.id==='svA'){const v=e.target.value.replace(/[^\d]/g,'');e.target.value=v?(+v).toLocaleString('ja-JP'):'';}});
let svBusy=false;
SV.bd.addEventListener('click',async e=>{const b=e.target.closest('[data-s]');if(!b||svBusy)return;const a=b.dataset.s;
  if(a==='w'){svW=b.dataset.v;SV.bd.querySelectorAll('[data-s="w"]').forEach(x=>{const on=x.dataset.v===svW;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});return;}
  if(a==='ask'){svAsk=b.dataset.i;SV.draw();return;}if(a==='no'){svAsk='';SV.draw();return;}
  svBusy=true;try{
    if(a==='in'||a==='out'){const n=+String($('svA').value).replace(/[^\d]/g,'');if(!n){SV.ms.textContent='金額を入れてね';$('svA').focus();return;}
      const amt=a==='in'?n:-n;S.saveLog=S.saveLog||[];S.saveLog.push({id:Date.now(),date:$('svD').value||todayStr,amount:amt,who:svW,memo:$('svM').value.trim().slice(0,40)});S.savedNow=(+S.savedNow||0)+amt;
      SV.draw();await keep(SV,a==='in'?`¥${N(n)} 入れたよ`:`¥${N(n)} 引き出したよ`);}
    else if(a==='del'){const L=S.saveLog||[],i=L.findIndex(l=>String(l.id)===b.dataset.i);if(i>=0){S.savedNow=(+S.savedNow||0)-(+L[i].amount||0);L.splice(i,1);}svAsk='';SV.draw();await keep(SV,'削除したよ');}
  }finally{svBusy=false;}});

/* ===== 3. 2人の精算 ===== */
const ST=panel('nxSt','2人の精算');let stK=null,stAsk=false;
function settle(k){const R=(EXP||[]).filter(e=>e&&e.date&&keyOf(e.date)===k),inc=S.incomes||{},half=(S.settleRatio||'half')==='half',rk=half?.5:((+inc.ko||0)/((+inc.me||0)+(+inc.ko||0)||1));
  let koOwe=0,meOwe=0,both=0,bMe=0,bKo=0,cross=0;
  R.forEach(e=>{const a=+e.amount||0;if(!a)return;const p=payerOf(e)==='心愛'?'心愛':'マル',w=e.who||'自分';
    const koShare=w==='2人'?a*rk:w==='心愛'?a:0;if(w==='2人'){both+=a;if(p==='心愛')bKo+=a;else bMe+=a;}else if((w==='心愛')!==(p==='心愛'))cross+=a;
    if(p==='マル')koOwe+=koShare;else meOwe+=a-koShare;});
  return {net:Math.round(koOwe-meOwe),both,bMe,bKo,cross,rk,n:R.length};}
ST.draw=()=>{const k=stK||P,s=settle(k),done=(S.settled||{})[k],rest=done?s.net-(+done.net||0):s.net,dir=rest>0?'KOKOA → MARU':rest<0?'MARU → KOKOA':'';
  ST.bd.innerHTML=`<div style="display:flex;align-items:center;justify-content:center;gap:4px"><button class="zar" data-t="p" aria-label="前の期間">${ic('<path d="M14 6l-6 6 6 6"/>',20)}</button><b style="font-size:14px;min-width:120px;text-align:center">${labelOf(k)}</b><button class="zar" data-t="n" aria-label="次の期間">${ic('<path d="M10 6l6 6-6 6"/>',20)}</button></div>
  <div class="zcd" style="text-align:center;margin-top:8px">${rest?`<div class="zsm">${done?'精算したあとに増えた分':'精算する金額'}</div><div class="zbig">¥${N(Math.abs(rest))}</div><div style="font-size:15px;font-weight:700;color:#dcc8ff;letter-spacing:.05em">${dir}</div><div class="zsm" style="margin-top:4px">${rest>0?'心愛がマルに払う':'マルが心愛に払う'}</div>`:`<div class="zbig" style="font-size:26px">${s.n?'精算はいらないよ':'まだ記録がないよ'}</div>`}${done?`<div class="zsm" style="margin-top:8px">✓ ${md2(done.at)} に ¥${N(Math.abs(done.net))} 精算ずみ</div>`:''}
  ${rest?`<button class="zbtn" data-t="ok">精算した</button>`:''}${done?(stAsk?`<div class="zq" style="margin-top:8px">精算ずみを取り消す？<div><button data-t="no">やめる</button><button class="zd" data-t="undo">取り消す</button></div></div>`:`<button class="zbtn zs" data-t="ask">精算ずみを取り消す</button>`):''}</div>
  <h3>くわしく</h3><div class="zcd"><div class="zr"><div class="zt"><b>2人の出費</b><span class="zsm">MARU ¥${N(s.bMe)}・KOKOA ¥${N(s.bKo)} 払った</span></div><span class="zy">¥${N(s.both)}</span></div>
  <div class="zr"><div class="zt"><b>相手の分を立て替え</b><span class="zsm">相手の個人の出費を払った分</span></div><span class="zy">¥${N(s.cross)}</span></div></div>
  <h3>2人の出費の分け方</h3><div class="zseg" role="group" aria-label="分け方">${[['half','半分ずつ'],['income','給料の割合']].map(([v,l])=>`<button data-t="r" data-v="${v}" class="${(S.settleRatio||'half')===v?'on':''}" aria-pressed="${(S.settleRatio||'half')===v}">${l}</button>`).join('')}</div>
  <p class="znt">${(S.settleRatio||'half')==='half'?'「2人」で記録した出費を半分ずつで計算しているよ。':`「2人」の出費を給料の割合（MARU ${Math.round((1-s.rk)*100)}：KOKOA ${Math.round(s.rk*100)}）で分けているよ。`}記録した出費だけで計算していて、家賃などの固定費やサブスクは入っていないよ。</p>`;};
let stBusy=false;
ST.bd.addEventListener('click',async e=>{const b=e.target.closest('[data-t]');if(!b||stBusy)return;const a=b.dataset.t,k=stK||P;
  if(a==='p'){stK=prevK(k);stAsk=false;ST.ms.textContent='';ST.draw();return;}if(a==='n'){stK=nextK(k);stAsk=false;ST.ms.textContent='';ST.draw();return;}
  if(a==='ask'){stAsk=true;ST.draw();return;}if(a==='no'){stAsk=false;ST.draw();return;}
  stBusy=true;try{
    if(a==='r'){S.settleRatio=b.dataset.v;ST.draw();await keep(ST,'分け方を変えたよ');}
    else if(a==='ok'){const s=settle(k);S.settled=S.settled||{};S.settled[k]={net:s.net,at:todayStr};ST.draw();await keep(ST,'精算ずみにしたよ');}
    else if(a==='undo'){if(S.settled)delete S.settled[k];stAsk=false;ST.draw();await keep(ST,'取り消したよ');}
  }finally{stBusy=false;}});
ST.open0=ST.open;ST.open=()=>{stK=P;stAsk=false;ST.open0();};

/* ===== 5. 月のふりかえり ===== */
/* ===== 早見表（ホームの左下）：出費・支払い予定・サブスク・使っていい額を1画面で見る。ここでは何も書きかえない ===== */
const QV=panel('nxQv','早見表');
const css38=document.createElement('style');css38.textContent=`#nxQv{z-index:184}html:not(#a):not(#b) body #nxQv .zhd{margin-bottom:0!important}#nxQv .zms{display:none}#nxQv .zhd i{font:500 12px var(--mN);color:#cfc4ea;margin:0 auto 0 12px;letter-spacing:.02em;white-space:nowrap}
html:not(#a):not(#b) body #nxQv .zbd{position:relative;overflow:hidden!important;padding:0!important;margin-bottom:calc(8px + env(safe-area-inset-bottom))}#nxQv .qw{position:absolute;left:50%;top:0;width:390px;margin-left:-195px;transform-origin:50% 0;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;padding:6px 0 4px}
#nxQv .n{font-family:var(--mN)!important;font-weight:500;font-variant-numeric:tabular-nums;white-space:nowrap}#nxQv .qg{position:relative;height:260px;flex:none}html:not(#a):not(#b) body #nxQv .qg svg text{font-family:'Chakra Petch',Saira,'Zen Kaku Gothic New',sans-serif!important}html:not(#a):not(#b) body #nxQv{background:linear-gradient(rgba(5,4,12,.9),rgba(5,4,12,.9)),url(night.svg) center bottom/100% auto no-repeat,#05050c!important}#nxQv .qg svg{position:absolute;left:0;top:0}#nxQv .qg button{position:absolute;border-radius:50%}
#nxQv .qv{position:absolute;left:0;right:0;top:86px;text-align:center;pointer-events:none;color:#fff;font-size:25px;line-height:32px;letter-spacing:-.02em}#nxQv .qt{position:absolute;left:100px;width:190px;top:207px;text-align:center}#nxQv .qt small{display:block;font-size:11.5px;line-height:18px;color:#d9ccf5}#nxQv .qt .n{font-size:31px;line-height:38px;color:#fff;text-shadow:0 0 14px rgba(185,140,255,.55)}
#nxQv .qe{display:block;height:8px;margin:0 -30px 2px}#nxQv section{flex:none;padding:0 30px}#nxQv .qh{display:flex;align-items:center;gap:8px;width:100%;height:38px;text-align:left;color:#fff}#nxQv .qh b{font-size:14px;font-weight:700;letter-spacing:.04em}#nxQv .qh .n{margin-left:auto;font-size:17px}#nxQv .qh svg{color:#b9a3e6;margin:0 -5px 0 -5px}
#nxQv .qi{display:grid;grid-template-columns:46px minmax(0,1fr) auto auto;align-items:center;gap:8px;height:32px;border-top:1px solid rgba(185,140,255,.16)}#nxQv .qi .d{font-size:15px;color:#d9c2ff}#nxQv .qi b{font-size:14px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#nxQv .qi small{font-size:11px;color:#bdb7cc;white-space:nowrap}#nxQv .qi .y{font-size:16px;min-width:66px;text-align:right}
#nxQv .qs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:22px;border-top:1px solid rgba(185,140,255,.16);padding-top:3px}#nxQv .qs>div{display:flex;align-items:center;gap:8px;height:29px;font-size:13px}#nxQv .qs i{flex:none;width:8px;height:8px;border-radius:50%;background:#7fe3b4;box-shadow:0 0 6px rgba(127,227,180,.7)}#nxQv .qs span:nth-child(2){flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#nxQv .qs .n{font-size:14px}#nxQv .qs .off{color:#a7a1b6}#nxQv .qs .off i{background:none;border:1.5px solid #8d86a0;box-shadow:none}
#nxQv .qf{display:flex;justify-content:space-between;gap:10px;font-size:12px;line-height:18px;padding-top:4px;color:#cfcadd}#nxQv .qf:empty{display:none}#nxQv .q0{margin:0;font-size:13px;line-height:32px;color:#cfcadd}
html:not(#a):not(#b) body #nxQv .bad{color:#ff8f9c!important;-webkit-text-fill-color:#ff8f9c!important}html:not(#a):not(#b) body #nxQv .qi.od :is(.d,small){color:#ff9aa8!important;-webkit-text-fill-color:#ff9aa8!important}html:not(#a):not(#b) body #nxQv .qi.ck small{color:#ffd76a!important;-webkit-text-fill-color:#ffd76a!important}html:not(#a):not(#b) body #nxQv :is(.qi.ck .y,.qs .off .n){color:#a7a1b6!important;-webkit-text-fill-color:#a7a1b6!important}`;document.head.appendChild(css38);
QV.el.querySelector('.zhd b').insertAdjacentHTML('afterend','<i></i>');
const qH=(a,t,v)=>`<button class="qh" data-q="${a}"><b>${t}</b><span class="n">${v}</span>${ic('<path d="M9 6l6 6-6 6"/>',18)}</button>`,qE=u=>`<svg class="qe" width="390" height="8" viewBox="0 0 390 8" fill="none" stroke="${V}" stroke-width="1.5" aria-hidden="true"><path d="${u?'M32 7H138L148 1H242L252 7H358':'M32 1H138L148 7H242L252 1H358'}"/></svg>`;
// 画面の高さに合わせて、全部が1画面に入る大きさにする（スクロールなし）。余ったら、間を広げる
function qFit(){const w=QV.bd.firstElementChild,W=QV.bd.clientWidth,H=QV.bd.clientHeight;if(!w||!H)return;w.style.height='auto';const k=Math.min(W/390,H/w.offsetHeight,1.25);w.style.height=H/k+'px';w.style.transform=`scale(${k})`;}
addEventListener('resize',()=>{if(QV.el.classList.contains('on'))QV.draw();});
QV.draw=()=>{const q=need(),used=spend(NOWK).t,inc=q.inc,t0=new Date(todayStr+'T00:00'),r=v=>inc>0?Math.max(0,Math.min(1,v/inc)):0,by=L=>[...L].sort((a,b)=>(+b.amount||0)-(+a.amount||0)),am=L=>L.reduce((a,x)=>a+(+x.amount||0),0),sb=S.subs||[],on=by(sb.filter(x=>x.use)),of=by(sb.filter(x=>!x.use));
  const pay=[...q.od.map(x=>({...x,od:1})),...q.up,...q.ck.map(x=>({...x,ck:1}))].sort((a,b)=>a.date-b.date),pv=q.ups+q.ods,sh=QV.bd.clientHeight/Math.max(1,QV.bd.clientWidth),sn=sh<1.6?8:12,A=[...on.map(x=>[x,1]),...of.map(x=>[x,0])],tk=[[0,'0'],[.5,'50'],[1,'100']],s1=v=>v>=1e4?man1(v):'¥'+N(v);
  const ex=[q.nrs?'記録のない支払い ¥'+N(q.nrs):'',q.sv?'貯金 ¥'+N(q.sv):''].filter(Boolean).join('・'),u=r(used),pc=Math.round(inc>0?used/inc*100:0);
  QV.el.querySelector('.zhd i').textContent=labelOf(NOWK).replace(/ /g,'')+'・あと'+q.days+'日';
  // 支払い予定は、画面に入るだけ出す（6件まで。せまい画面でも3件）
  for(let pn=6;pn>2;pn--){QV.bd.innerHTML=`<div class="qw"><div class="qg"><svg width="390" height="272" viewBox="0 0 390 272" aria-hidden="true">${TRIDEF}${mgauge(195,104,84,u,[...Array(11)].map((_,i)=>[i/10,i]),x=>x>=.8,u>=.8,'qvw')}<text x="195" y="133" text-anchor="middle" font-size="11" font-weight="500" letter-spacing="1" fill="#e6dcff">現在の出費</text><rect x="171" y="151" width="48" height="20" rx="4" fill="#05040b" stroke="#6a6285"/><text x="195" y="165.600" text-anchor="middle" font-family="'Chakra Petch',Saira,sans-serif" font-size="13" font-weight="500" fill="${u>=.8?'#ff7a8e':'#fff'}">${pc}<tspan font-size="9.500" fill="#c3a6ff" dx="1.500">%</tspan></text>${mgauge(54,206,40,r(pv),tk,x=>x>=.8,r(pv)>=.8,'qvw2',s1(pv),'これから払う')}${mgauge(336,206,40,r(q.free),tk,x=>x<=.2,r(q.free)<=.2,'qvw3',s1(Math.max(0,q.free)),'使っていい')}</svg>
  <div class="qv n" style="font-size:${N(used).length>8?18:N(used).length>6?22:25}px">¥${N(used)}</div><button data-q="ls" aria-label="現在の出費 ¥${N(used)}。使ったお金の一覧を開く" style="left:107px;top:14px;width:176px;height:176px"></button><button data-q="py" aria-label="これから払う ¥${N(pv)}。支払いの一覧を開く" style="left:8px;top:160px;width:92px;height:92px"></button>
  <div class="qt"><small${q.free<0?' class="bad"':''}>${q.free<0?'¥'+N(-q.free)+' 足りない見こみ':q.tl<0?'今日は使いすぎ':'今日あと使える額'}</small><span class="n${q.free<0||q.tl<0?' bad':''}">${q.tl<0?'−':''}¥${N(Math.abs(q.tl))}</span></div></div>
  <section>${qE(0)}${qH('py','次の支払い予定','¥'+N(pv))}${pay.slice(0,pn).map(x=>{const n=Math.round((x.date-t0)/864e5);return `<div class="qi${x.ck?' ck':x.od?' od':''}"><span class="n d">${x.date.getMonth()+1}/${x.date.getDate()}</span><b>${E(x.n)}</b><small>${x.ck?'もう払った？':x.od?'未払い':n===0?'今日':n===1?'明日':'あと'+n+'日'}</small><span class="n y">¥${N(x.a)}</span></div>`;}).join('')||'<p class="q0">給料日までの支払いはないよ</p>'}<div class="qf">${pay.length>pn||q.ck.length?`<span>${pay.length>pn?'ほか'+(pay.length-pn)+'件':''}</span><span>${q.ck.length?'「もう払った？」は合計に入れてないよ':''}</span>`:''}</div>${ex||q.no?`<div class="qf" style="padding-top:0"><span>${ex?'ほかに引いたお金：'+ex:'支払い日が決まっていない'+q.no+'件は入ってないよ'}</span></div>`:''}</section>
  <section>${qE(1)}${qH('sb','サブスク',sb.length?'月 ¥'+N(am(sb)):'')}${sb.length?`<div class="qs">${A.slice(0,A.length>sn?sn-1:sn).map(([x,u])=>`<div class="${u?'':'off'}"><i></i><span>${E(x.name||'名前なし')}</span><span class="n">¥${N(+x.amount||0)}</span></div>`).join('')}${A.length>sn?`<div class="off"><span></span><span>ほか${A.length-sn+1}件</span></div>`:''}</div><div class="qf"><span>使用中 ${on.length}件　¥${N(am(on))}</span><span>未使用 ${of.length}件　¥${N(am(of))}</span></div>`:'<p class="q0">まだ登録がないよ</p>'}</section></div>`;
  if(QV.bd.firstElementChild.offsetHeight*QV.bd.clientWidth/390<=QV.bd.clientHeight)break;}
  if(QV.el.classList.contains('on'))qFit();};
{const o=QV.open;QV.open=()=>{QV.el.classList.add('on');o();qFit();};}
QV.bd.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const a=b.dataset.q;if(a==='ls')LS.open();else if(a==='py')openY();else press('bgSb');});
// ほかの画面で直して戻ってきたら、数字を新しくする
document.addEventListener('click',()=>{if(QV.el.classList.contains('on'))setTimeout(()=>{const y=QV.bd.scrollTop;try{QV.draw();}catch(_){}QV.bd.scrollTop=y;},60);});
const RV=panel('nxRv','月のふりかえり');let rvK=null;
function spend(k){const R=(EXP||[]).filter(e=>e&&e.date&&keyOf(e.date)===k);let t=0;const C={};let big=null;
  R.forEach(e=>{const a=+e.amount||0;t+=a;const c=e.category||'その他';C[c]=(C[c]||0)+a;if(!big||a>+big.amount)big=e;});return {t,C,big,n:R.length};}
RV.draw=()=>{const k=rvK||P,s=spend(k),pv=spend(prevK(k)),c=calc(k),top=Object.entries(s.C).sort((a,b)=>b[1]-a[1]),[y,m]=k.split('-').map(Number);
  const start=new Date(y,m-1,25),end=new Date(y,m,24),t0=new Date(todayStr+'T00:00'),days=Math.max(1,Math.round(((k===NOWK?t0:end)-start)/864e5)+1);
  const diff=s.t-pv.t,svIn=(S.saveLog||[]).filter(l=>l.date&&keyOf(l.date)===k).reduce((a,l)=>a+(+l.amount||0),0),st=settle(k),done=(S.settled||{})[k];
  const say=[];if(!s.n)say.push('この期間はまだ記録がないよ。');else{
    if(pv.n){const up=Object.entries(s.C).map(([cc,v])=>[cc,v-(pv.C[cc]||0)]).sort((a,b)=>b[1]-a[1])[0];
      say.push(diff>0?`前の期間より ¥${N(diff)} 多く使ったよ。${up&&up[1]>0?`いちばん増えたのは「${up[0]}」（+¥${N(up[1])}）。`:''}`:diff<0?`前の期間より ¥${N(-diff)} 少なくすんだよ。えらい！`:'前の期間とほぼ同じ使い方だよ。');}
    if(top[0]&&s.t>0&&top[0][1]/s.t>=.4)say.push(`「${top[0][0]}」が全体の${Math.round(top[0][1]/s.t*100)}%をしめているよ。`);
    say.push((+c.left||0)<0?`今のままだと ¥${N(-c.left)} 足りなくなりそう。次の給料までは少しおさえよう。`:`のこり ¥${N(c.left)}。${k===NOWK?'このまま給料日まで乗りきれそう！':''}`);}
  RV.bd.innerHTML=`<div style="display:flex;align-items:center;justify-content:center;gap:4px"><button class="zar" data-v="p" aria-label="前の期間">${ic('<path d="M14 6l-6 6 6 6"/>',20)}</button><b style="font-size:14px;min-width:120px;text-align:center">${labelOf(k)}</b><button class="zar" data-v="n" aria-label="次の期間">${ic('<path d="M10 6l6 6-6 6"/>',20)}</button></div>
  <div class="zcd" style="margin-top:8px"><div class="zsm">使った額（記録した出費）</div><div class="zbig">¥${N(s.t)}</div><div class="zsm">${pv.n?(diff>0?`<span class="zneg">前の期間より +¥${N(diff)}</span>`:diff<0?`<span class="zpos">前の期間より −¥${N(-diff)}</span>`:'前の期間と同じ'):'前の期間の記録はないよ'}　・1日あたり ¥${N(s.t/days)}</div></div>
  <div class="zcd" style="border-color:#6b55a8">${say.map(x=>`<p style="margin:4px 0;font-size:14px">${E(x)}</p>`).join('')}</div>
  ${top.length?`<h3>多かったもの</h3><div class="zcd">${top.slice(0,5).map(([cc,v])=>`<div class="zr"><div class="zt"><b>${E(cc)}</b><div class="zbar" style="margin-top:4px"><i style="width:${(v/top[0][1]*100).toFixed(1)}%"></i></div></div><span class="zy">¥${N(v)}</span></div>`).join('')}</div>`:''}
  ${s.big?`<h3>いちばん大きかった出費</h3><div class="zcd"><div class="zr"><div class="zt"><b>${E(s.big.item||s.big.shop||s.big.category||'')}</b><span class="zsm">${md2(s.big.date)}　${E(s.big.category||'')}</span></div><span class="zy">¥${N(s.big.amount)}</span></div></div>`:''}
  <h3>この期間のお金</h3><div class="zcd"><div class="zr"><div class="zt"><b>2人の収入</b></div><span class="zy">¥${N(c.inc)}</span></div><div class="zr"><div class="zt"><b>のこり（利用可能額）</b></div><span class="zy ${(+c.left||0)<0?'zneg':''}">${(+c.left||0)<0?'−':''}¥${N(c.left)}</span></div><div class="zr"><div class="zt"><b>貯金に入れた</b></div><span class="zy">¥${N(svIn)}</span></div></div>`;};
RV.bd.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;const k=rvK||P;rvK=b.dataset.v==='p'?prevK(k):nextK(k);RV.draw();RV.bd.scrollTop=0;});
RV.open0=RV.open;RV.open=()=>{rvK=P;RV.open0();};
// 給料日の3日前から、その期間に1回だけ自動で開く
(function auto(){if(document.getElementById('nxS')||!window.__nxReady)return setTimeout(auto,1000);
  const [y,m]=NOWK.split('-').map(Number),left=Math.round((new Date(y,m,25)-new Date(todayStr+'T00:00'))/864e5),key='nxRv'+NOWK;
  if(left<=3&&lsG(key)!=='1'&&spend(NOWK).n){lsS(key,'1');setTimeout(()=>{if(!document.querySelector('.nxP.on,#nxY.on,#nxE.on'))RV.open();},900);}})();

/* ===== 8. 今期の出費の一覧（ホームの右のメーターから開く） ===== */
const LS=panel('nxLs','使ったお金');let lsK=null,lsC='',lsO='',lsD='',lsF=null,lsBusy=false; // lsF＝直している途中の内容
const css4=document.createElement('style');css4.textContent=`
#nxLs .fs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:12px -20px 4px;padding:0 20px}#nxLs .fs::-webkit-scrollbar{display:none}
#nxLs .fc{flex:none;height:44px;padding:0 14px;border-radius:22px;border:1px solid rgba(185,140,255,.28);color:#c9c5d6;font-size:14px;display:flex;align-items:center;gap:6px;white-space:nowrap}#nxLs .fc svg{width:17px;height:17px}
#nxLs .fc.on{color:#fff;font-weight:700;border-color:${V};background:radial-gradient(ellipse at 50% 120%,rgba(185,140,255,.5),rgba(185,140,255,.08) 75%);box-shadow:0 0 12px rgba(185,140,255,.3)}
#nxLs h3{display:flex;justify-content:space-between}
#nxLs .lr{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;text-align:left;color:#fff}#nxLs .lw{border-bottom:1px solid #2e2842}#nxLs .lw:last-child{border-bottom:0}
#nxLs .li{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(185,140,255,.45);color:#d9c2ff;display:flex;align-items:center;justify-content:center}#nxLs .li svg{width:17px;height:17px}
#nxLs .le{padding:2px 0 16px}#nxLs .le label{display:block;font-size:12px;color:#c9c5d6;margin:10px 0 4px}#nxLs .le input,#nxLs .le select{width:100%;box-sizing:border-box;height:46px;padding:0 14px;border-radius:23px;border:1px solid rgba(185,140,255,.35)!important;background:#262138!important;color:#fff;font-size:16px;color-scheme:dark;-webkit-appearance:none;appearance:none;text-overflow:ellipsis}#nxLs .le .ea{font-family:"Saira",sans-serif!important;font-size:22px;font-weight:600}#nxLs .g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 10px}#nxLs .lb{display:flex;gap:8px;margin-top:16px}#nxLs .lb button{flex:1;height:48px;border-radius:24px;border:1px solid #6a6284;font-size:15px}#nxLs .lb .ok{flex:2;border-color:${V};background:${V};color:#17082e;font-weight:700}
#nxLs .lt{flex:1;min-width:0}#nxLs .lt b{display:block;font-size:15px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#nxLs .lx{padding:0 0 14px 46px;font-size:13px;line-height:1.7;color:#c9c5d6;overflow-wrap:anywhere}#nxLs .lx button{height:44px;padding:0 18px;margin:8px 8px 0 0;border-radius:22px;border:1px solid #ff8f9c;color:#ff9aa8;font-size:14px}#nxLs .lx button.e{border-color:${V};background:${V};color:#17082e;font-weight:700}#nxLs .lx button.k{border-color:#6a6284;color:#e2e2e6}#nxLs .lx button.r{background:#d9405a;color:#fff;font-weight:700}`;document.head.appendChild(css4);
const lsCat=e=>{const m=typeof OLDMAP!=='undefined'&&OLDMAP[e.category];return m||e.category||'その他';},lsPay=e=>(e.payer==='心愛'||(!e.payer&&e.who==='心愛'))?1:0;
function lsForm(e){const f=lsF,op=(A,v)=>A.map(([k,t])=>`<option value="${E(k)}"${k===v?' selected':''}>${E(t)}</option>`).join(''),cs=CATS.includes(f.cat)?CATS:[f.cat,...CATS];
  const M=[0,1].flatMap(o=>{const A=psM(o);if(o===f.o&&f.m&&!A.includes(f.m))A.push(f.m);return A.map(m=>[o+'|'+m,(o?'KOKOA ':'MARU ')+m]);});if(!f.m)M.unshift([f.o+'|',(f.o?'KOKOA':'MARU')+' 支払方法なし']);
  return `<div class="le"><label for="lsA">金額</label><input id="lsA" class="ea" data-f="amount" inputmode="numeric" autocomplete="off" value="${N(f.amount)}"><label for="lsI">内容</label><input id="lsI" data-f="item" maxlength="40" autocomplete="off" enterkeyhint="done" value="${E(f.item)}">
  <div class="g2"><div><label for="lsT">日付</label><input id="lsT" type="date" data-f="date" value="${f.date}"></div><div><label for="lsG">カテゴリ</label><select id="lsG" data-f="cat">${op(cs.map(c=>[c,c]),f.cat)}</select></div></div>
  <label for="lsP">どちらの、何で払ったか</label><select id="lsP" data-f="pay">${op(M,f.o+'|'+f.m)}</select>
  <label for="lsW">だれの分</label><select id="lsW" data-f="w">${op(WFOR,f.w)}</select>
  ${f.cat==='ガソリン'?`<label for="lsR">車</label><select id="lsR" data-f="car">${op([['me',(S.carNames||{}).me||'GR86'],['ko',(S.carNames||{}).ko||'パッソ']],f.car)}</select><div class="g2"><div><label for="lsL">給油した量（L）</label><input id="lsL" data-fx="1" data-f="liters" inputmode="decimal" autocomplete="off" value="${E(f.liters)}"></div><div><label for="lsM">メーター（km）</label><input id="lsM" data-fx="1" data-f="odo" inputmode="numeric" autocomplete="off" value="${E(f.odo)}"></div></div><div class="g2"><div><label for="lsRg">給油前の残り（km）</label><input id="lsRg" data-fx="1" data-f="range" inputmode="numeric" autocomplete="off" value="${E(f.range)}"></div><div><label for="lsRh">給油後の残り（km）</label><input id="lsRh" data-fx="1" data-f="after" inputmode="numeric" autocomplete="off" value="${E(f.after)}"></div></div>`:''}
  <div class="lb"><button data-l="ex">やめる</button><button class="ok" data-l="es">${lsBusy?'保存中…':'保存する'}</button></div></div>`;}
function lsEdit(id){const e=(EXP||[]).find(e=>e&&e.id===id);if(!e)return;lsF={id,amount:+e.amount||0,item:e.item||'',date:e.date,cat:lsCat(e),o:lsPay(e),w:['自分','心愛','2人'].includes(e.who)?e.who:lsPay(e)?'心愛':'自分',m:e.method||'',car:e.car||(lsPay(e)?'ko':'me'),liters:+e.liters>0?String(e.liters):'',odo:+e.odo>0?String(e.odo):'',range:e.range==null?'':String(e.range),after:+e.after>0?String(e.after):''};}
async function lsSave(){const f=lsF,e=(EXP||[]).find(e=>e&&e.id===f.id);if(!e||!db){LS.ms.textContent='この記録が見つからないよ';return;}
  const am=Math.round(f.amount);if(!(am>0)){LS.ms.textContent='金額を入れてね';return;}if(!/^\d{4}-\d{2}-\d{2}$/.test(f.date)){LS.ms.textContent='日付を入れてね';return;}
  if([e.date,f.date].some(d=>typeof isLocked==='function'&&isLocked(keyOf(d)))){LS.ms.textContent='確定済みの期間だよ。ホームで鍵を開けてね';return;}
  const u={},pay=f.o?'心愛':'マル',it=f.item.trim();if(am!==+e.amount)u.amount=am;if(it!==(e.item||''))u.item=it;if(f.date!==e.date){u.date=f.date;u.ts=f.date===todayStr?Date.now():new Date(f.date+'T12:00').getTime();}
  if(f.cat!==lsCat(e)){u.category=f.cat;}
  {const w0=['自分','心愛','2人'].includes(e.who)?e.who:lsPay(e)?'心愛':'自分';if(f.w!==w0)u.who=f.w;if(f.w!==w0||(f.cat!==lsCat(e)&&f.w!=='2人'))u.kind=f.w==='2人'||LIVING.includes(f.cat)?'2人の生活費':'個人';}
  if(f.o!==lsPay(e))u.payer=pay;if(f.m!==(e.method||''))u.method=f.m;
  if(f.cat==='ガソリン'){const n=v=>+String(v).normalize('NFKC').replace(/[^\d.]/g,'')||0,L=n(f.liters),K=Math.round(n(f.odo));if(f.car!==e.car)u.car=f.car;if(L!==(+e.liters||0))u.liters=L;if(K!==(+e.odo||0))u.odo=K;const G=String(f.range==null?'':f.range).normalize('NFKC').replace(/\D/g,''),G0=e.range==null?'':String(e.range);if(G!==G0)u.range=G===''?null:+G;const H=Math.round(n(f.after));if(H!==(+e.after||0))u.after=H||null;}
  if(!Object.keys(u).length){lsF=null;return;}
  lsBusy=true;LS.draw();LS.bd.inert=true;let r='ng';try{r=await Promise.race([db.collection('expenses').doc(f.id).update(u).then(()=>'ok'),wait(8000).then(()=>'late')]);}catch(_){}
  lsBusy=false;LS.bd.inert=false;if(r==='ng'){LS.ms.textContent='直せなかったよ。もう一度ためしてね';return;}
  const mv=keyOf(f.date)!==(lsK||P);lsF=null;LS.ms.textContent=r==='late'?'電波が弱いみたい。つながったら直るよ':mv?'直したよ。'+labelOf(keyOf(f.date))+'に移ったよ':'直したよ';}
LS.bd.addEventListener('input',e=>{const f=e.target.dataset.f;if(!lsF||!f)return;const v=e.target.value;if(f==='amount')lsF.amount=Math.min(99999999,+v.normalize('NFKC').replace(/\D/g,'')||0);else if(['item','liters','odo','range','after'].includes(f))lsF[f]=v;});
LS.bd.addEventListener('change',e=>{const t=e.target,f=t.dataset.f;if(!lsF||!f||lsBusy)return;if(f==='amount'){t.value=N(lsF.amount);return;}if(f==='date'){if(t.value)lsF.date=t.value;else t.value=lsF.date;return;}
  if(f==='pay'){const i=t.value.indexOf('|');const o=+t.value.slice(0,i);if(o!==lsF.o&&lsF.w===(lsF.o?'心愛':'自分')){lsF.w=o?'心愛':'自分';const q=$('lsW');if(q){q.value=lsF.w;try{syncSel(q);}catch(_){}}}lsF.o=o;lsF.m=t.value.slice(i+1);}else if(f==='w')lsF.w=t.value;else if(f==='car')lsF.car=t.value;else if(f==='cat'){lsF.cat=t.value;const y=LS.bd.scrollTop;LS.draw();LS.bd.scrollTop=y;}});
// 配分：MARU と KOKOA が、それぞれ何にいくら払ったか（払った人で分ける。だれの分かは見ない）。カテゴリを押すと中身の記録が出る
let lsV=0,shW=0,shO='';
const css40=document.createElement('style');css40.textContent=`#nxLs .sm{position:relative;margin:10px -6px 0}#nxLs .sm svg{display:block;width:100%;height:auto}#nxLs .sm button{position:absolute;top:0;width:50%;height:100%;border-radius:14px}#nxLs .sm button:focus-visible{outline:2px solid ${V}}
#nxLs .sb2{display:flex;gap:3px;height:12px;margin:8px 0 6px}#nxLs .sb2 i{display:block;min-width:3px;border-radius:3px}#nxLs .sl{display:flex;align-items:center;justify-content:space-between;font-size:13px;margin-bottom:14px}
#nxLs .cb{display:block;height:5px;border-radius:3px;background:#2b2540;margin-top:7px;overflow:hidden}#nxLs .cb i{display:block;height:100%;min-width:3px;border-radius:3px}#nxLs .cr{min-height:62px}#nxLs .cr .zy{text-align:right}#nxLs .cr .zy small{display:block;font-size:12px;font-weight:500;color:#cfc4ea}
#nxLs .shd{padding:0 0 12px 46px}#nxLs .shd div{display:flex;align-items:baseline;gap:8px;font-size:13px;line-height:1.5;padding:7px 0;border-top:1px solid #2e2842}#nxLs .shd span:nth-child(1){flex:none;width:38px;color:#cfc4ea}#nxLs .shd span:nth-child(2){flex:1;min-width:0;overflow-wrap:anywhere}#nxLs .shd small{color:#b9b3cb;font-size:12px}#nxLs .shd span:nth-child(3){flex:none}`;document.head.appendChild(css40);
function lsShare(k,A,sum){const ia=incOf(k),xi=(S.extraIncome||{})[k]||[],NM=['MARU','KOKOA'],CL=[V,'#ff8fc2'],T=sum(A);
  const W=[0,1].map(o=>{const L=A.filter(e=>lsPay(e)===o),inc=(o?ia.ko:ia.me)+sum(xi.filter(x=>(x.who==='心愛'?1:0)===o));return {L,t:sum(L),inc,q:inc>0?sum(L)/inc:0};});
  const F=`font-family="'Chakra Petch',Saira,sans-serif" font-weight="500" text-anchor="middle"`,m=o=>{const w=W[o],x=o?268:92,bad=w.q>=.8,on=shW===o;
    return `<g${on?'':' opacity=".5"'}>${sgauge(x,72,60,Math.min(1,w.q),bad,o,[.8,1])}<text x="${x}" y="79" ${F} font-size="${N(w.t).length>8?14:17}" fill="${bad?'#ff6b7e':'#fff'}">¥${N(w.t)}</text><text x="${x}" y="113" ${F} font-size="11" letter-spacing="1.200" fill="${o?'#ff8fc2':'#d9c2ff'}">${NM[o]}</text><text x="${x}" y="152" ${F} font-size="12" fill="#dcdae6" style="font-family:'Zen Kaku Gothic New',sans-serif">${w.inc>0?'収入の'+Math.round(w.q*100)+'%':'収入は未入力'}</text>${on?`<path d="M${x-26} 163H${x+26}" stroke="${CL[o]}" stroke-width="2.500" stroke-linecap="round"/>`:''}</g>`;};
  let h=`<div class="sm"><svg viewBox="0 0 360 168" aria-hidden="true">${TRIDEF}${m(0)}${m(1)}</svg>${[0,1].map(o=>`<button data-l="sw" data-v="${o}" aria-pressed="${shW===o}" aria-label="${NM[o]}が払った額 ¥${N(W[o].t)}。中身を見る" style="${o?'right':'left'}:0"></button>`).join('')}</div>`;
  if(!T)return h+'<p class="znt" style="text-align:center;padding-top:16px">この期間の出費はまだないよ</p>';
  const p0=Math.round(W[0].t/T*100);h+=`<div class="sb2" aria-hidden="true">${W.map((w,o)=>w.t?`<i style="flex:${w.t} 1 0;background:${CL[o]}"></i>`:'').join('')}</div><div class="sl"><span style="color:#c6a8ff">MARU ${p0}%</span><span>2人の合計 ¥${N(T)}</span><span style="color:#ff8fc2">KOKOA ${100-p0}%</span></div>`;
  const w=W[shW],C={};w.L.forEach(e=>{const c=lsCat(e);(C[c]=C[c]||[]).push(e);});const cs=Object.entries(C).map(([c,L])=>[c,L,sum(L)]).sort((a,b)=>b[2]-a[2]);if(shO&&!C[shO])shO='';
  h+=`<h3><span style="color:${shW?'#ff8fc2':'#c6a8ff'}">${NM[shW]}が払ったもの</span><span>${w.L.length}件</span></h3>`;if(!cs.length)return h+'<p class="znt" style="text-align:center">まだ記録がないよ</p>';
  return h+`<div class="zcd" style="padding:4px 14px">${cs.map(([c,L,v])=>{const op=shO===c,q=v/w.t*100;return `<div class="lw"><button class="lr cr" data-l="so" data-c="${E(c)}" aria-expanded="${op}"><span class="li">${icC(c)}</span><span class="lt"><b>${E(c)}</b><span class="cb"><i style="width:${q.toFixed(1)}%;background:${CL[shW]}"></i></span></span><span class="zy">¥${N(v)}<small>${q<1?'1%未満':Math.round(q)+'%'}・${L.length}件</small></span></button>${op?`<div class="shd">${[...L].sort((a,b)=>b.date.localeCompare(a.date)||b.amount-a.amount).map(e=>`<div><span>${+e.date.slice(5,7)}/${+e.date.slice(8)}</span><span>${E(e.item||e.shop||c)}${e.method?` <small>${E(e.method)}</small>`:''}</span><span>¥${N(e.amount)}</span></div>`).join('')}</div>`:''}</div>`;}).join('')}</div>`;}
// グラフ：日ごとの出費の棒。家賃・返済・サブスクなど毎月決まった支払い（need() の td と同じ決まり）は棒に入れず、下の一覧にだけ出す。1日だけ飛びぬけて多い日は、棒を途中で切って～の印をつける
let dgD='';
function lsDay(k,A,sum){const lk=new Set(Object.values(S.payLink||{})),fx=e=>lk.has(e.id)||FIXEDC.includes(nowC(e.category)||e.category),[y,m]=k.split('-').map(Number),f2=n=>String(n).padStart(2,'0'),D=[];
  for(let d=new Date(y,m-1,25),z=new Date(y,m,24);d<=z;d.setDate(d.getDate()+1))D.push({d:d.getFullYear()+'-'+f2(d.getMonth()+1)+'-'+f2(d.getDate()),n:d.getDate(),w:d.getDay(),v:0});
  const BY={};D.forEach(x=>BY[x.d]=x);A.forEach(e=>{if(!fx(e)&&BY[e.date])BY[e.date].v+=+e.amount||0;});
  const now=k===NOWK,q=now?need().day:0,past=D.filter(x=>x.d<=todayStr),vs=past.map(x=>x.v).filter(v=>v>0).sort((a,b)=>a-b),mx=Math.max(0,...D.map(x=>x.v)),cap=Math.max(q*1.6,(vs[vs.length>>1]||0)*4),cut=mx>cap*1.25&&cap>0,raw=Math.max(cut?cap:mx,q*1.15,1000);
  const e10=10**Math.floor(Math.log10(raw)),top=[1,1.5,2,3,4,5,6,8,10].map(a=>a*e10).find(a=>a>=raw);
  if(!BY[dgD])dgD=now?todayStr:(D.reduce((a,x)=>x.v>a.v?x:a,D[0])).d;
  const X0=36,X1=350,Y0=150,H=120,st=(X1-X0)/D.length,bw=Math.min(8,st-2.2),yy=v=>Y0-Math.min(1,v/top)*H,ax=v=>v>=1e4?+(v/1e4).toFixed(1)+'万':N(v),T1=`style="font:500 11px 'Chakra Petch','Saira','Zen Kaku Gothic New','Noto Sans JP',sans-serif!important"`,sel=BY[dgD],si=D.indexOf(sel);
  let g='';[0,.5,1].forEach(t=>{const Y=Y0-t*H;g+=`<path d="M${X0} ${Y}H${X1}" stroke="#${t?'2b2540':'5a5178'}"/><text x="${X0-5}" y="${Y+4}" text-anchor="end" ${T1} fill="#b9b3cb">${ax(top*t)}</text>`;});
  g+=`<rect x="${X0+si*st}" y="${Y0-H-6}" width="${st}" height="${H+6}" rx="3" fill="rgba(217,204,245,.13)"/>`;
  D.forEach((x,i)=>{const cx=X0+(i+.5)*st,on=x===sel,ov=q>0&&x.v>q,h=Math.max(3,Y0-yy(x.v)),l=cx-bw/2,rr=Math.min(3,h);
    if(x.v>0){g+=`<path d="M${l} ${Y0}V${Y0-h+rr}Q${l} ${Y0-h} ${l+rr} ${Y0-h}H${l+bw-rr}Q${l+bw} ${Y0-h} ${l+bw} ${Y0-h+rr}V${Y0}Z" fill="${ov?'#ff6b7e':V}"${on?'':' opacity=".72"'}/>`;
      if(x.v>top)g+=`<path d="M${l-2} ${Y0-H+17}l${bw/2+2} -5l${bw/2+2} 5" fill="none" stroke="#0a0813" stroke-width="3.500"/>`;}
    if(i%5===0||x.d===todayStr&&i%5>1&&i%5<4)g+=`<text x="${cx}" y="${Y0+16}" text-anchor="middle" ${T1} fill="${x.d===todayStr?'#fff':'#b9b3cb'}">${x.d===todayStr?'今日':x.n===1||!i?+x.d.slice(5,7)+'/'+x.n:x.n}</text>`;});
  if(q)g+=`<path d="M${X0} ${yy(q)}H${X1}" stroke="#fff" stroke-width="1.200" stroke-dasharray="4 4" opacity=".8"/>`;
  const L=A.filter(e=>e.date===dgD).sort((a,b)=>fx(a)-fx(b)||b.amount-a.amount),ft=sum(L.filter(fx)),c0=sum(past.map(x=>({amount:x.v}))),av=past.length?Math.round(c0/past.length):0;
  const sub=q&&dgD===todayStr?(sel.v>q?`1日の分より <b style="color:#ff7a8e">¥${N(sel.v-q)}</b> 多い`:`1日の分まで あと <b>¥${N(q-sel.v)}</b>`):ft?`ほかに決まった支払い ¥${N(ft)}`:sel.d>todayStr?'これからの日':sel.v?`1日の平均より ¥${N(Math.abs(sel.v-av))} ${sel.v>=av?'多い':'少ない'}`:'使っていない日';
  return `<div class="dgh"><div><small>${dl(dgD)}</small><span class="n">¥${N(sel.v)}</span></div><p>${sub}</p></div>
  <div class="dg" tabindex="0" role="slider" aria-label="日にちを選ぶ" aria-valuemin="1" aria-valuemax="${D.length}" aria-valuenow="${si+1}" aria-valuetext="${dl(dgD)} ¥${N(sel.v)}" data-n="${D.length}" data-d0="${D[0].d}"><svg viewBox="0 0 360 172" aria-hidden="true">${g}</svg></div>
  <div class="dgk"><span>1日の平均 <b>¥${N(av)}</b></span>${q?`<span><i></i>今日の1日の分 <b>¥${N(q)}</b></span>`:''}</div>
  <h3><span>${dl(dgD)} の記録</span><span>${L.length?L.length+'件':''}</span></h3>${L.length?`<div class="zcd" style="padding:4px 14px">${L.map(e=>{const c=lsCat(e),o=lsPay(e);return `<div class="lw"><button class="lr" data-l="go" data-id="${E(e.id)}"><span class="li">${icC(c)}</span><span class="lt"><b>${E(e.item||e.shop||c)}</b><span class="zsm">${E(c)}・<span style="color:${o?'#ff8fc2':'#c6a8ff'}">${o?'KOKOA':'MARU'}</span>${fx(e)?'・決まった支払い':''}</span></span><span class="zy">¥${N(e.amount)}</span></button></div>`;}).join('')}</div>`:'<p class="znt" style="text-align:center">この日の記録はないよ</p>'}
  <p class="znt" style="font-size:12px">家賃・返済・サブスクなど、毎月決まった支払いは棒に入れていないよ。</p>`;}
const dgPick=e=>{const w=LS.bd.querySelector('.dg');if(!w)return;const b=w.getBoundingClientRect(),n=+w.dataset.n,i=Math.max(0,Math.min(n-1,Math.floor(((e.clientX-b.left)/b.width*360-36)/314*n)));dgGo(i);};
const dgGo=i=>{const w=LS.bd.querySelector('.dg');if(!w||i<0||i>=+w.dataset.n)return;const d=new Date(w.dataset.d0+'T00:00');d.setDate(d.getDate()+i);const v=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(v===dgD)return;dgD=v;const y=LS.bd.scrollTop,f=document.activeElement===w;LS.draw();LS.bd.scrollTop=y;if(f)LS.bd.querySelector('.dg').focus();};
let dgOn=false;LS.bd.addEventListener('pointerdown',e=>{if(e.target.closest('.dg')){dgOn=true;dgPick(e);}});addEventListener('pointermove',e=>{if(dgOn)dgPick(e);});['pointerup','pointercancel'].forEach(t=>addEventListener(t,()=>{dgOn=false;}));
LS.bd.addEventListener('keydown',e=>{const w=e.target.closest('.dg'),s={ArrowLeft:-1,ArrowRight:1}[e.key];if(w&&s){e.preventDefault();dgGo(+w.getAttribute('aria-valuenow')-1+s);}});
{const c=document.createElement('style');c.textContent=`#nxLs .dgh{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin:16px 0 6px}#nxLs .dgh small{display:block;font-size:13px;color:#d9ccf5}#nxLs .dgh .n{font:500 31px/36px var(--mN);color:#fff;text-shadow:0 0 14px rgba(185,140,255,.5)}#nxLs .dgh p{margin:0 0 5px;font-size:13px;color:#d9ccf5;text-align:right}#nxLs .dgh p b{color:#fff;font-family:var(--mN);font-weight:600}
#nxLs .dg{margin:0 -6px;touch-action:pan-y;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;outline:none}#nxLs .dg:focus-visible{outline:2px solid ${V};border-radius:10px}html body #nxLs .dg svg text{font-family:'Chakra Petch','Saira','Zen Kaku Gothic New','Noto Sans JP',sans-serif!important}#nxLs .dg svg{display:block;width:100%;height:auto;pointer-events:none}
#nxLs .dgk{display:flex;justify-content:space-between;gap:8px;font-size:12px;color:#c9c5d6;margin:4px 0 2px}#nxLs .dgk b{color:#fff;font-family:var(--mN);font-weight:600}#nxLs .dgk i{display:inline-block;width:16px;border-top:1.5px dashed #fff;vertical-align:middle;margin-right:6px}`;document.head.appendChild(c);}
LS.draw=()=>{const k=lsK||P,A=(EXP||[]).filter(e=>e&&e.date&&keyOf(e.date)===k),sum=L=>L.reduce((a,e)=>a+(+e.amount||0),0),T=sum(A),C={};
  A.forEach(e=>{const c=lsCat(e);C[c]=(C[c]||0)+(+e.amount||0);});if(lsC&&!C[lsC])lsC='';
  const cs=Object.entries(C).sort((a,b)=>b[1]-a[1]),L=A.filter(e=>!lsC||lsCat(e)===lsC).sort((a,b)=>b.date.localeCompare(a.date)||(+b.ts||0)-(+a.ts||0)),t=sum(L),inc=+calc(k).inc||0,lk=typeof isLocked==='function'&&isLocked(k);
  const old=LS.bd.querySelector('.fs'),sx=old?old.scrollLeft:0;let h=`<div style="display:flex;align-items:center;justify-content:center;gap:4px"><button class="zar" data-l="p" aria-label="前の期間">${ic('<path d="M14 6l-6 6 6 6"/>',20)}</button><b style="font-size:14px;min-width:120px;text-align:center">${labelOf(k)}</b><button class="zar" data-l="n" aria-label="次の期間">${ic('<path d="M10 6l6 6-6 6"/>',20)}</button></div>
  <div class="zseg" style="margin:8px 0 0" role="group" aria-label="見かた">${['一覧','配分','グラフ'].map((t,i)=>`<button data-l="v" data-v="${i}" class="${lsV===i?'on':''}" aria-pressed="${lsV===i}">${t}</button>`).join('')}</div>`;if(lsV){LS.bd.innerHTML=h+(lsV===2?lsDay:lsShare)(k,A,sum);return;}
  h+=`<div class="zcd" style="margin-top:12px"><div class="zsm">${lsC?E(lsC)+'に使った額':'この期間に使った額'}　${L.length}件</div><div class="zbig">¥${N(t)}</div><div class="zsm">${lsC?(T>0?`全体（¥${N(T)}）の${Math.round(t/T*100)}%`:''):inc>0?`2人の収入 ¥${N(inc)} の${Math.round(T/inc*100)}%`:'2人の収入はまだ入っていないよ'}</div></div>`;
  if(cs.length>1)h+=`<div class="fs" role="group" aria-label="カテゴリでしぼる"><button class="fc${lsC?'':' on'}" data-l="c" data-c="" aria-pressed="${!lsC}">すべて</button>${cs.map(([c,v])=>`<button class="fc${c===lsC?' on':''}" data-l="c" data-c="${E(c)}" aria-pressed="${c===lsC}">${icC(c)}${E(c)}　¥${N(v)}</button>`).join('')}</div>`;
  if(!L.length)h+='<p class="znt" style="text-align:center;padding-top:24px">この期間の出費はまだないよ</p>';
  let d='';L.forEach(e=>{if(e.date!==d){if(d)h+='</div>';d=e.date;h+=`<h3><span>${dl(d)}</span><span>¥${N(sum(L.filter(x=>x.date===d)))}</span></h3><div class="zcd" style="padding:4px 14px">`;}
    const c=lsCat(e),o=lsPay(e),op=lsO===e.id;
    h+=`<div class="lw"><button class="lr" data-l="o" data-id="${E(e.id)}" aria-expanded="${op}"><span class="li">${icC(c)}</span><span class="lt"><b>${E(e.item||e.shop||c)}</b><span class="zsm">${E(c)}・<span style="color:${o?'#ff8fc2':'#c6a8ff'}">${o?'KOKOA':'MARU'}</span>${e.method?'・'+E(e.method):''}</span></span><span class="zy">¥${N(e.amount)}</span></button>`;
    if(op&&lsF&&lsF.id===e.id&&!lk)h+=lsForm(e);else if(op){const x=[e.who==='2人'?'2人の分':e.who==='心愛'&&!o?'KOKOAの分':e.who==='自分'&&o?'MARUの分':'',e.item&&e.shop?'お店：'+E(e.shop):'',e.memo?'メモ：'+E(e.memo):'',c==='ガソリン'&&+e.liters>0?E(e.liters)+'L':''].filter(Boolean).join('・');
      h+=`<div class="lx">${x?`<div>${x}</div>`:''}${lk?'確定済みの期間だから、直す・消すにはホームで鍵を開けてね':lsD===e.id?`<div style="color:#fff">この記録を消す？ 元には戻せないよ</div><button class="r" data-l="del" data-id="${E(e.id)}">${lsBusy?'消しています…':'消す'}</button><button class="k" data-l="no">やめる</button>`:`<button class="e" data-l="ed" data-id="${E(e.id)}">直す</button><button data-l="ask" data-id="${E(e.id)}">消す</button>`}</div>`;}
    h+='</div>';});if(d)h+='</div>';
  LS.bd.innerHTML=h;const f=LS.bd.querySelector('.fs');if(f)f.scrollLeft=sx;};
LS.bd.addEventListener('click',async e=>{const b=e.target.closest('[data-l]');if(!b||lsBusy)return;const a=b.dataset.l,k=lsK||P,y=LS.bd.scrollTop;LS.ms.textContent='';
  if(a==='p'||a==='n'){lsK=a==='p'?prevK(k):nextK(k);lsC=lsO=lsD=shO='';lsF=null;LS.draw();LS.bd.scrollTop=0;return;}
  if(a==='v'){lsV=+b.dataset.v;lsF=null;lsO=lsD='';LS.draw();LS.bd.scrollTop=0;return;}if(a==='go'){lsV=0;lsC='';lsO=b.dataset.id;lsD='';LS.draw();const x=LS.bd.querySelector('.lr[aria-expanded=true]');if(x)x.scrollIntoView({block:'center'});return;}if(a==='sw'){shW=+b.dataset.v;shO='';LS.draw();LS.bd.scrollTop=y;return;}if(a==='so'){shO=shO===b.dataset.c?'':b.dataset.c;LS.draw();LS.bd.scrollTop=y;return;}
  if(a==='ed')lsEdit(b.dataset.id);else if(a==='ex')lsF=null;else if(a==='es')await lsSave();
  else if(a==='c'){lsC=b.dataset.c;lsO=lsD='';lsF=null;}else if(a==='o'){lsF=null;lsO=lsO===b.dataset.id?'':b.dataset.id;lsD='';}else if(a==='ask')lsD=b.dataset.id;else if(a==='no')lsD='';
  else if(a==='del'){const id=b.dataset.id;if(lsD!==id||!db)return;lsBusy=true;LS.draw();LS.bd.scrollTop=y;let r='ng';
    try{r=await Promise.race([db.collection('expenses').doc(id).delete().then(()=>'ok'),wait(8000).then(()=>'late')]);}catch(_){}
    lsBusy=false;if(r!=='ng')lsO=lsD='';LS.ms.textContent=r==='ok'?'消したよ':r==='late'?'電波が弱いみたい。つながったら消えるよ':'消せなかったよ。もう一度ためしてね';}
  LS.draw();LS.bd.scrollTop=y;});
LS.open0=LS.open;LS.open=()=>{lsK=P;lsV=0;shW=me();lsC=lsO=lsD=shO='';lsF=null;LS.ms.textContent='';LS.open0();LS.bd.scrollTop=0;};
$('nxUsed').onclick=()=>LS.open();$('nxTdB').onclick=()=>{LS.open();lsV=2;dgD='';LS.draw();}; // TODAY は日ごとのグラフ、PERIOD は一覧

/* ===== 9. お店のマスタ（設定の「お店」）。ここのお店がそのままカテゴリになる ===== */
const SP=panel('nxSp','お店');let spAsk='',spEd='',spBusy=false;
const css5=document.createElement('style');css5.textContent=`:is(#nxSp,#nxCt,#nxPm) .sn{flex:1;min-width:0;height:44px;border:0!important;border-bottom:1px solid #6a6284!important;border-radius:0!important;background:none!important;box-shadow:none!important;padding:0 2px!important;color:#fff;font-size:16px}:is(#nxSp,#nxCt,#nxPm) .sn:focus-visible{outline:none;border-bottom:2px solid ${V}!important}
:is(#nxSp,#nxCt,#nxPm) .sr{display:flex;align-items:center;gap:4px;min-height:56px;border-bottom:1px solid #2e2842}:is(#nxSp,#nxCt,#nxPm) .sr:last-child{border-bottom:0}:is(#nxSp,#nxCt,#nxPm) .sr b{flex:1;min-width:0;font-size:15px;overflow-wrap:anywhere}:is(#nxSp,#nxCt,#nxPm) .sb{flex:none;height:44px;padding:0 16px;border-radius:22px;background:${V};color:#17082e;font-size:14px;font-weight:700}:is(#nxSp,#nxCt,#nxPm) .sb.g{background:none;color:#dcc8ff;font-weight:400;padding:0 10px}`;document.head.appendChild(css5);
const spName=(v,self)=>{const n=String(v||'').replace(/[<>&"'`|\\]/g,'').trim().slice(0,20),k=shKey(n);if(!n)return ['','お店の名前を入れてね'];
  if(KEEPC.concat(DROPC).some(c=>shKey(c)===k))return ['','「'+n+'」はお店の名前には使えないよ'];if(shops().some(x=>x.n!==self&&shKey(x.n)===k))return ['','「'+n+'」はもうあるよ'];return [n,''];};
SP.draw=()=>{const o=$('spN'),v=o?o.value:'',L=shopV(),us=S.shopSort!=='me';
  SP.bd.innerHTML=`<h3>お店を追加</h3><div class="zcd"><div style="display:flex;gap:10px;align-items:center"><input id="spN" class="sn" autocomplete="off" maxlength="20" enterkeyhint="done" placeholder="例：コスモス" aria-label="お店の名前"><button class="sb" data-h="add">追加</button></div></div>
  <h3>並び順</h3><div class="zseg" role="group" aria-label="お店の並び順">${[['use','よく使う順'],['me','自分で並べる']].map(([k,t])=>`<button data-h="sort" data-n="${k}" class="${us===(k==='use')?'on':''}" aria-pressed="${us===(k==='use')}">${t}</button>`).join('')}</div>
  <h3><span>登録したお店</span></h3><div class="zcd" style="padding:4px 14px">${L.length?L.map((x,i)=>spEd===x.n?`<div class="sr"><input id="spE" class="sn" autocomplete="off" maxlength="20" enterkeyhint="done" value="${E(x.n)}" aria-label="新しい名前"><button class="sb" data-h="save">保存</button><button class="sb g" data-h="no">やめる</button></div>`:`<div class="sr"><b>${E(x.n)}</b>${!us&&i?`<button class="zar" data-h="up" data-n="${E(x.n)}" aria-label="${E(x.n)}を上へ">${ic('<path d="M12 19V6M6 11l6-6 6 6"/>',19)}</button>`:''}<button class="zar" data-h="ed" data-n="${E(x.n)}" aria-label="${E(x.n)}の名前を変える">${ic('<path d="M4 20l1-4L16.500 4.500l3 3L8 19zM14 7l3 3"/>',19)}</button><button class="zpl" data-h="ask" data-n="${E(x.n)}" aria-label="${E(x.n)}を消す">${TR}</button></div>${spAsk===x.n?`<div class="zq">「${E(x.n)}」を消す？ 今までの記録は残るよ<div><button data-h="no">やめる</button><button class="zd" data-h="del" data-n="${E(x.n)}">消す</button></div></div>`:''}`).join(''):'<p class="znt">まだないよ。上から追加してね</p>'}</div>
  <p class="znt">ここのお店が、そのまま出費のカテゴリになるよ。上から4つは、出費の入力ですぐ押せる場所に出るよ。${us?'最近3か月でよく使った順に、自動で並ぶよ。':''}名前を変えると、今までの記録も新しい名前になるよ。</p>`;$('spN').value=v;};
async function spDo(a,n){if(spBusy)return;SP.ms.textContent='';const A=S.shops||(S.shops=[]),i=A.findIndex(x=>x&&x.n===n);let msg='';
  if(a==='ask'){spAsk=n;spEd='';SP.draw();return;}if(a==='no'){spAsk=spEd='';SP.draw();return;}
  if(a==='ed'){spEd=n;spAsk='';SP.draw();const x=$('spE');x.focus();x.setSelectionRange(x.value.length,x.value.length);return;}
  if(a==='add'){const [m,er]=spName($('spN').value);if(er){SP.ms.textContent=er;$('spN').focus();return;}A.push({n:m});S.shopGone=(S.shopGone||[]).filter(x=>x!==m);if(S.shopMap)delete S.shopMap[m];$('spN').value='';msg='「'+m+'」を追加したよ';}
  else if(a==='save'){const old=spEd,j=A.findIndex(x=>x&&x.n===old),[m,er]=spName($('spE').value,old);if(er){SP.ms.textContent=er;return;}spEd='';if(j<0||m===old){SP.draw();return;}
    A[j].n=m;const M=S.shopMap=S.shopMap||{};Object.keys(M).forEach(k=>{if(M[k]===old)M[k]=m;});M[old]=m;delete M[m];S.shopGone=(S.shopGone||[]).filter(x=>x!==m);msg='「'+m+'」に変えたよ';}
  else if(a==='sort'){if((S.shopSort==='me')===(n==='me'))return;spAsk=spEd='';S.shopSort=n;msg=n==='me'?'矢印で並べられるよ':'よく使う順にしたよ';}
  else if(a==='up'){if(i<1)return;[A[i-1],A[i]]=[A[i],A[i-1]];msg='並びを変えたよ';}
  else if(a==='del'){if(i<0)return;A.splice(i,1);S.shopGone=[...new Set([...(S.shopGone||[]),n])];spAsk='';msg='消したよ';}
  else return;
  spBusy=true;try{syncCats();SP.draw();await keep(SP,msg);}finally{spBusy=false;}}
SP.bd.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing)return;if(e.target.id==='spN'){e.preventDefault();spDo('add');}else if(e.target.id==='spE'){e.preventDefault();spDo('save');}});
SP.bd.addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(b)spDo(b.dataset.h,b.dataset.n);});
const spOpen=SP.open;SP.open=()=>{spAsk=spEd='';SP.ms.textContent='';spOpen();};
window.shopNames=()=>shops().map(x=>x.n);try{syncCats();}catch(_){}

/* ===== 9の2. カテゴリと支払方法の編集（設定の「カテゴリ」「支払方法」） ===== */
const UPI=ic('<path d="M12 19V6M6 11l6-6 6 6"/>',19),EDI=ic('<path d="M4 20l1-4L16.500 4.500l3 3L8 19zM14 7l3 3"/>',19),edClean=v=>String(v||'').replace(/[<>&"'`|\\]/g,'').trim().slice(0,20);
const css9=document.createElement('style');css9.textContent=`:is(#nxCt,#nxPm) .sr .ci{flex:none;width:30px;height:30px;color:#d9c2ff;display:flex;align-items:center;justify-content:center}:is(#nxCt,#nxPm) .sr .ci svg{width:19px;height:19px}:is(#nxCt,#nxPm) .sr small{flex:none;font-size:11.5px;color:#b9b3cb;padding:0 4px}
#nxCt .lv{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:4px 0 12px;font-size:13px;color:#dcdae6;border-bottom:1px solid #2e2842}`;document.head.appendChild(css9);
// 1つの画面のつくり。kind＝'cat' か 'pay'。並べ替え・名前の変更・消す・追加は同じ操作
const CT=panel('nxCt','カテゴリ'),PM=panel('nxPm','支払方法');let edA='',edE='',edL=null,edK='me',edB=false;
const edRow=(n,i,o={})=>edE===n?`<div class="sr"><input id="edE" class="sn" autocomplete="off" maxlength="20" enterkeyhint="done" value="${E(n)}" aria-label="新しい名前"><button class="sb" data-h="save">保存</button><button class="sb g" data-h="no">やめる</button></div>${o.x||''}`
  :`<div class="sr">${o.ic!=null?`<span class="ci">${o.ic}</span>`:''}<b>${E(n)}</b>${o.t?`<small>${o.t}</small>`:''}${i?`<button class="zar" data-h="up" data-n="${E(n)}" aria-label="${E(n)}を上へ">${UPI}</button>`:''}${o.lock?'':`<button class="zar" data-h="ed" data-n="${E(n)}" aria-label="${E(n)}を直す">${EDI}</button><button class="zpl" data-h="ask" data-n="${E(n)}" aria-label="${E(n)}を消す">${TR}</button>`}</div>${edA===n?`<div class="zq">「${E(n)}」を消す？ 今までの記録は残るよ<div><button data-h="no">やめる</button><button class="zd" data-h="del" data-n="${E(n)}">消す</button></div></div>`:''}`;
const edAdd=(t,ph)=>`<h3>${t}</h3><div class="zcd"><div style="display:flex;gap:10px;align-items:center"><input id="edN" class="sn" autocomplete="off" maxlength="20" enterkeyhint="done" placeholder="${ph}" aria-label="名前"><button class="sb" data-h="add">追加</button></div></div>`;
const edKeep=(p,h)=>{const o=p.bd.querySelector('#edN'),v=o?o.value:'',y=p.bd.scrollTop;p.bd.innerHTML=h;p.bd.querySelector('#edN').value=v;p.bd.scrollTop=y;};
CT.draw=()=>{syncCats();const C=catV(),us=S.catSort!=='me';edKeep(CT,edAdd('カテゴリを追加','例：美容')+`<h3>並び順</h3><div class="zseg" role="group" aria-label="カテゴリの並び順">${[['use','よく使う順'],['me','自分で並べる']].map(([k,t])=>`<button data-h="sort" data-n="${k}" class="${us===(k==='use')?'on':''}" aria-pressed="${us===(k==='use')}">${t}</button>`).join('')}</div><h3><span>今のカテゴリ</span></h3><div class="zcd" style="padding:4px 14px">${C.map((x,i)=>{const k=catKind(x),lk=LOCKC.includes(x.n),on=edL==null?k==='liv':edL;return edRow(x.n,us?0:i,{ic:icC(x.n),lock:lk,t:lk?'固定':k==='liv'?'生活費':'',x:k==='fix'?'':`<div class="lv"><span>生活費に数える</span><button class="zpl" data-h="liv" role="switch" aria-checked="${on}" aria-label="生活費に数える" style="width:56px">${on?'<b style="color:#b98cff">ON</b>':'<span>OFF</span>'}</button></div>`});}).join('')}</div>
  <p class="znt">お店の次に、上から順番に、出費の入力ですぐ押せる場所に出るよ。${us?'最近3か月でよく使った順に、自動で並ぶよ。':''}名前を変えると、今までの記録も新しい名前で見えるよ。</p><p class="znt">「固定」の3つは、燃費やサブスクの計算に使っているから、名前を変えたり消したりはできないよ。TRIALみたいなお店は、設定の「お店」で編集してね。</p>`);};
PM.draw=()=>{const L=nxPM(edK);edKeep(PM,`<div class="zseg" role="group" aria-label="だれの支払方法">${[['me','MARU'],['ko','KOKOA']].map(([k,t])=>`<button data-h="who" data-n="${k}" class="${edK===k?'on':''}" aria-pressed="${edK===k}">${t}</button>`).join('')}</div>`+edAdd((edK==='ko'?'KOKOA':'MARU')+'の支払方法を追加','例：楽天カード')+`<h3>今の支払方法</h3><div class="zcd" style="padding:4px 14px">${L.map((n,i)=>edRow(n,i)).join('')}</div>
  <p class="znt">上から順番に、出費の入力に並ぶよ。名前を変えると、今までの記録も新しい名前で見えるよ。</p>`);};
const edErr=(p,t,id)=>{p.ms.textContent=t;const q=p.bd.querySelector(id);if(q)q.focus();},edRen=(M,o,n)=>{Object.keys(M).forEach(k=>{if(M[k]===o)M[k]=n;});M[o]=n;delete M[n];return M;};
const payType=n=>/デビット|debit|銀行|バンク|bank|口座|振込|引落|引き落/i.test(n)?'debit':/カード|card/i.test(n)?'card':/後払い|あと払い|ペイディ|paidy/i.test(n)?'later':/pay|ペイ|suica|icoca|sugoca|nimoca|edy|waon|nanaco/i.test(n)?'wallet':'cash';
async function edDo(p,a,n){if(edB)return;p.ms.textContent='';const cat=p===CT;let msg='';
  if(a==='who'){edK=n;edA=edE='';p.draw();return;}if(a==='ask'){edA=n;edE='';p.draw();return;}if(a==='no'){edA=edE='';edL=null;p.draw();return;}
  if(a==='liv'){const v=p.bd.querySelector('#edE').value,x=catL().find(x=>x.n===edE);edL=!(edL==null?catKind(x)==='liv':edL);p.draw();p.bd.querySelector('#edE').value=v;return;}
  if(a==='ed'){edE=n;edA='';edL=null;p.draw();const x=p.bd.querySelector('#edE');x.focus();x.setSelectionRange(x.value.length,x.value.length);return;}
  if(a==='sort'){if(!cat||(S.catSort==='me')===(n==='me'))return;edA=edE='';S.catSort=n;msg=n==='me'?'矢印で並べられるよ':'よく使う順にしたよ';}
  else if(cat){const A=S.cats=catL().map(x=>({...x})),G=()=>S.catGone=(S.catGone||[]),chk=(v,self)=>{const m=edClean(v),k=shKey(m);return !m?['','名前を入れてね']:A.some(x=>x.n!==self&&shKey(x.n)===k)?['','「'+m+'」はもうあるよ']:shops().some(x=>shKey(x.n)===k)?['','「'+m+'」は「お店」にもうあるよ']:[m,''];};
    if(a==='add'){const [m,er]=chk(p.bd.querySelector('#edN').value);if(er)return edErr(p,er,'#edN');const g=G().find(x=>x.n===m);S.catGone=G().filter(x=>x.n!==m);if(S.catMap)delete S.catMap[m];A.splice(Math.max(0,A.findIndex(x=>x.n==='その他')),0,g||{n:m});p.bd.querySelector('#edN').value='';msg='「'+m+'」を追加したよ';}
    else if(a==='save'){const x=A.find(x=>x.n===edE);if(!x||LOCKC.includes(edE))return;const old=edE,[m,er]=chk(p.bd.querySelector('#edE').value,old);if(er)return edErr(p,er,'#edE');const l0=x.l;if(edL!=null)x.l=edL;const l=edL;edE='';edL=null;if(m===old&&(l==null||l===l0)){p.draw();return;}
      if(m!==old){x.b=x.b||old;x.n=m;S.catMap=edRen(S.catMap||{},old,m);S.catGone=G().filter(y=>y.n!==m);}msg=m!==old?'「'+m+'」に変えたよ':'直したよ';}
    else if(a==='up'){const i=A.findIndex(x=>x.n===n);if(i<1)return;[A[i-1],A[i]]=[A[i],A[i-1]];msg='並びを変えたよ';}
    else if(a==='del'){const i=A.findIndex(x=>x.n===n);if(i<0||LOCKC.includes(n))return;S.catGone=[...G().filter(x=>x.n!==n),A[i]];A.splice(i,1);edA='';msg='消したよ';}else return;}
  else{const M=S.methods=S.methods||{},A=M[edK]=M[edK]||[],who=edK==='ko'?'心愛':'マル',H=S.payHide=S.payHide||{},PMp=S.payMap=S.payMap||{},mp=PMp[edK]=PMp[edK]||{};if(!A.length)A.push({name:'現金',type:'cash'});
    const V=S.payV=S.payV||{},v=payV(edK),isV=q=>q===v.n&&!A.some(x=>x.name===q),setV=o=>{V[edK]={...v,...o};},vAt=nxPM(edK).indexOf(v.n);
    const chk=(v,self)=>{const m=edClean(v),k=nk(m);return !m?['','名前を入れてね']:nxPM(edK).some(x=>x!==self&&nk(x)===k)?['','「'+m+'」はもうあるよ']:[m,''];};
    if(a==='add'){const [m,er]=chk(p.bd.querySelector('#edN').value);if(er)return edErr(p,er,'#edN');delete mp[m];if(H[edK]&&(m==='振込'||m===v.n)){H[edK]=false;setV({n:m,i:99});}else A.push({name:m,type:payType(m)});p.bd.querySelector('#edN').value='';msg='「'+m+'」を追加したよ';}
    else if(a==='save'){const old=edE,x=isV(old)?{set name(q){setV({n:q});}}:A.find(x=>x.name===old),[m,er]=chk(p.bd.querySelector('#edE').value,old);if(!x)return;if(er)return edErr(p,er,'#edE');edE='';if(m===old){p.draw();return;}x.name=m;edRen(mp,old,m);
      const f=who+'|'+old,t=who+'|'+m,fx=(L,k)=>(L||[]).forEach(y=>{if(y&&y[k]===f)y[k]=t;});((S.fixed||{})[edK]||[]).forEach(y=>{if(y&&y.from===old)y.from=m;});(S.subs||[]).forEach(y=>{if(y&&y.from===old&&((y.who==='心愛')===(edK==='ko')))y.from=m;});Object.values(S.extras||{}).forEach(L=>fx(L,'from'));Object.values(S.extraIncome||{}).forEach(L=>fx(L,'to'));msg='「'+m+'」に変えたよ';}
    else if(a==='up'){const L=nxPM(edK),j=L.indexOf(n);if(j<1)return;if(isV(n))setV({i:j-1});else if(isV(L[j-1]))setV({i:j});else{const i=A.findIndex(x=>x.name===n);if(i<1)return;[A[i-1],A[i]]=[A[i],A[i-1]];}msg='並びを変えたよ';}
    else if(a==='del'){if(nxPM(edK).length<2){edA='';p.draw();p.ms.textContent='1つは残しておいてね';return;}const i=A.findIndex(x=>x.name===n);if(isV(n))H[edK]=true;if(i>=0){if(!H[edK]&&v.i<99&&nxPM(edK).indexOf(n)<vAt)setV({i:v.i-1});A.splice(i,1);}edA='';msg='消したよ';}else return;}
  edB=true;try{syncPay();syncCats();p.draw();await keep(p,msg);}finally{edB=false;}}
[CT,PM].forEach(p=>{p.bd.addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(b)edDo(p,b.dataset.h,b.dataset.n);});
  p.bd.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing)return;const a={edN:'add',edE:'save'}[e.target.id];if(a){e.preventDefault();edDo(p,a);}});
  const o=p.open;p.open=()=>{edA=edE='';edL=null;edK=me()?'ko':'me';p.ms.textContent='';o();};});

/* ===== 10. 毎月の固定費の一覧（設定の「固定費」・支払いの一覧の下から開く） ===== */
const FX=panel('nxFx','毎月の固定費');let fxF=null,fxAsk='',fxBusy=false; // fxF＝追加・編集中の内容（i<0は追加）
const css6=document.createElement('style');css6.textContent=`#nxFx .fr{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;text-align:left;color:#fff}#nxFx .fw{border-bottom:1px solid #2e2842}#nxFx .fw:last-child{border-bottom:0}
#nxFx .fi{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(185,140,255,.45);color:#d9c2ff;display:flex;align-items:center;justify-content:center}#nxFx .fi svg{width:17px;height:17px}#nxFx .ft{flex:1;min-width:0}#nxFx .ft b{display:block;font-size:15px;font-weight:600;overflow-wrap:anywhere}#nxFx .pd{color:#8ce0b0}
#nxFx h3{display:flex;justify-content:space-between}#nxFx .s3{display:flex;justify-content:space-between;font-size:14px;margin-top:8px;color:#dcdae6}#nxFx .s3.t{border-top:1px solid #37304d;padding-top:8px;color:#fff;font-weight:700}
#nxFx .le{padding:2px 0 16px}#nxFx .le label{display:block;font-size:12px;color:#c9c5d6;margin:10px 0 4px}#nxFx .le input,#nxFx .le select{width:100%;box-sizing:border-box;height:46px;padding:0 14px;border-radius:23px;border:1px solid rgba(185,140,255,.35)!important;background:#262138!important;color:#fff;font-size:16px;-webkit-appearance:none;appearance:none;text-overflow:ellipsis}#nxFx .g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 10px}
#nxFx .lb{display:flex;gap:8px;margin-top:16px}#nxFx .lb button{flex:1;height:48px;border-radius:24px;border:1px solid #6a6284;font-size:15px}#nxFx .lb .ok{flex:2;border-color:${V};background:${V};color:#17082e;font-weight:700}#nxFx .lb .dl{border-color:#ff8f9c;color:#ff9aa8}#nxFx .lb .rd{background:#d9405a;border-color:#d9405a;color:#fff;font-weight:700}`;document.head.appendChild(css6);
const fxL=o=>((S.fixed=S.fixed||{})[o]=S.fixed[o]||[]),fxCat=f=>{let c='その他';try{c=catOf(f)||c;}catch(_){c=f.cat||c;}return c;};
const fxForm=()=>{const f=fxF,op=(A,v)=>A.map(([k,t])=>`<option value="${E(k)}"${String(k)===String(v)?' selected':''}>${E(t)}</option>`).join(''),C=KEEPC.includes(f.cat)?KEEPC:[f.cat,...KEEPC];
  return `<div class="le"><label for="fxN">名前</label><input id="fxN" data-f="label" maxlength="30" autocomplete="off" enterkeyhint="done" placeholder="例：家賃" value="${E(f.label)}"><label for="fxA">金額（毎月）</label><input id="fxA" data-f="amount" inputmode="numeric" autocomplete="off" value="${f.amount?N(f.amount):''}">
  <div class="g2"><div><label for="fxD">支払い日</label><select id="fxD" data-f="day">${op([['','決めない'],...Array.from({length:31},(_,i)=>[i+1,(i+1)+'日'])],f.day)}</select></div><div><label for="fxO">だれの</label><select id="fxO" data-f="o">${op([['me','MARU'],['ko','KOKOA']],f.o)}</select></div></div>
  <label for="fxC">カテゴリ</label><select id="fxC" data-f="cat">${op(C.map(c=>[c,c]),f.cat)}</select>
  ${fxAsk?`<p class="znt" style="color:#fff">この固定費を消す？ 今までの出費の記録は残るよ</p><div class="lb"><button data-x="no">やめる</button><button class="rd" data-x="del">消す</button></div>`:`<div class="lb">${f.i>=0?'<button class="dl" data-x="ask">消す</button>':''}<button data-x="ex">やめる</button><button class="ok" data-x="sv">${f.i>=0?'保存する':'追加する'}</button></div>`}</div>`;};
FX.draw=()=>{const sum=L=>L.reduce((a,f)=>a+(+f.amount||0),0),m=sum(fxL('me')),k=sum(fxL('ko')),sb=sum(S.subs||[]);
  const sec=o=>{const L=fxL(o).map((f,i)=>({f,i})).sort((a,b)=>(+a.f.day||99)-(+b.f.day||99));if(!L.length)return '';
    return `<h3><span style="color:${o==='ko'?'#ff8fc2':'#c6a8ff'}">${o==='ko'?'KOKOA':'MARU'}</span><span>¥${N(sum(fxL(o)))}</span></h3><div class="zcd" style="padding:4px 14px">${L.map(({f,i})=>{const pk=+f.day>0?fid(o,f)+'|'+occOf(f.day,NOWK):'',ok=pk&&isPaid(pk)&&!movedTo(pk),op=fxF&&fxF.i===i&&fxF.o0===o;
      return `<div class="fw"><button class="fr" data-x="op" data-o="${o}" data-i="${i}" aria-expanded="${!!op}"><span class="fi">${icC(fxCat(f))}</span><span class="ft"><b>${E(f.label||'（名前なし）')}</b><span class="zsm">${+f.day>0?'毎月'+f.day+'日':'日にち未定'}${ok?'　<span class="pd">今期は支払い済み</span>':''}</span></span><span class="zy">¥${N(+f.amount||0)}</span></button>${op?fxForm():''}</div>`;}).join('')}</div>`;};
  FX.bd.innerHTML=`<div class="zcd"><div class="zsm">固定費の合計（毎月）</div><div class="zbig">¥${N(m+k)}</div><div class="s3"><span>サブスク　${(S.subs||[]).length}件</span><span>¥${N(sb)}</span></div><div class="s3 t"><span>あわせて毎月</span><span>¥${N(m+k+sb)}</span></div></div>
  ${fxF&&fxF.i<0?`<h3>固定費を追加</h3><div class="zcd">${fxForm()}</div>`:'<button class="zbtn zs" data-x="new">＋ 固定費を追加</button>'}${sec('me')}${sec('ko')}${m+k||fxL('me').length+fxL('ko').length?'':'<p class="znt" style="text-align:center;padding-top:16px">まだ登録がないよ。上から追加してね</p>'}
  <p class="znt">押すと直せるよ。支払い日を入れておくと、支払いの一覧にも出るよ。払ったときは、出費に記録すると利用可能額に反映されるよ。</p>`;};
// 名前・日にち・持ち主を変えたとき、支払い済みの印をつけかえる（前の月が未払いに見えないように）
function fxMove(oid,od,nid,nd){if(!(nd>0)||oid===nid&&+od===+nd)return;S.paid=S.paid||{};const LN=S.payLink||{};let K=keyOf(TRACK_FROM);const end=nextK(NOWK),mv=[];
  for(let i=0;i<120;i++){const b=nid+'|'+occOf(nd,K),a=+od>0?oid+'|'+occOf(od,K):'';if(a){if(S.paid[a]!=null)mv.push([a,b,S.paid[a],LN[a]]);}else if(occOf(nd,K)<todayStr&&S.paid[b]==null)mv.push(['',b,1]);if(K>=end)break;K=nextK(K);}
  mv.forEach(([a])=>{if(a){delete S.paid[a];delete LN[a];}});mv.forEach(([,b,v,l])=>{S.paid[b]=v;if(l)LN[b]=l;});}
async function fxSave(){const f=fxF,lb=String(f.label).trim(),am=Math.round(+f.amount||0);if(!lb){FX.ms.textContent='名前を入れてね';return;}if(!(am>0)){FX.ms.textContent='金額を入れてね';return;}
  if(fxL(f.o).some((x,i)=>String(x.label||'').trim()===lb&&!(f.i===i&&f.o0===f.o))){FX.ms.textContent='「'+lb+'」はもうあるよ';return;}
  const old=f.i>=0?fxL(f.o0)[f.i]:null,nw={...(old||{}),label:lb,amount:am,day:f.day?+f.day:'',cat:f.cat};if(old&&f.o!==f.o0)delete nw.from;
  fxMove(old?fid(f.o0,old):'',old?old.day:0,fid(f.o,nw),nw.day);
  if(old&&f.o===f.o0)fxL(f.o)[f.i]=nw;else{if(old)fxL(f.o0).splice(f.i,1);fxL(f.o).push(nw);}
  fxF=null;fxBusy=true;try{render();}catch(_){}FX.draw();await keep(FX,old?'直したよ':'「'+lb+'」を追加したよ');fxBusy=false;}
FX.bd.addEventListener('input',e=>{const f=e.target.dataset.f;if(!fxF||!f)return;if(f==='amount')fxF.amount=Math.min(99999999,+e.target.value.normalize('NFKC').replace(/\D/g,'')||0);else if(f==='label')fxF.label=e.target.value;});
FX.bd.addEventListener('change',e=>{const t=e.target,f=t.dataset.f;if(!fxF||!f)return;if(f==='amount')t.value=fxF.amount?N(fxF.amount):'';else if(['day','o','cat'].includes(f))fxF[f]=t.value;});
FX.bd.addEventListener('click',async e=>{const b=e.target.closest('[data-x]');if(!b||fxBusy)return;const a=b.dataset.x,y=FX.bd.scrollTop;FX.ms.textContent='';
  if(a==='sv'){await fxSave();return;}
  if(a==='new'){fxF={i:-1,o:me()?'ko':'me',o0:'',label:'',amount:0,day:'',cat:'その他'};fxAsk='';}
  else if(a==='op'){const o=b.dataset.o,i=+b.dataset.i;fxAsk='';if(fxF&&fxF.i===i&&fxF.o0===o)fxF=null;else{const f=fxL(o)[i];fxF={i,o,o0:o,label:f.label||'',amount:+f.amount||0,day:+f.day>0?+f.day:'',cat:fxCat(f)};}}
  else if(a==='ex'){fxF=null;fxAsk='';}else if(a==='ask')fxAsk='1';else if(a==='no')fxAsk='';
  else if(a==='del'){fxL(fxF.o0).splice(fxF.i,1);fxF=null;fxAsk='';fxBusy=true;try{render();}catch(_){}FX.draw();await keep(FX,'消したよ');fxBusy=false;return;}
  FX.draw();FX.bd.scrollTop=y;if(a==='new')$('fxN').focus();});
const fxOpen=FX.open;FX.open=()=>{fxF=null;fxAsk='';FX.ms.textContent='';fxOpen();};

/* ===== 11. ガソリンの残り（ホームの車の枠から開く） ===== */
const FU=panel('nxFu','ガソリン');let fuW='me',fuBusy=false;
const css7=document.createElement('style');css7.textContent=`#fxKp [data-k="."]{width:100%!important;min-width:0;justify-self:stretch!important}#nxFu .tb{display:flex;border:1px solid rgba(185,140,255,.28);border-radius:23px;background:rgba(12,9,24,.55);margin-bottom:10px}#nxFu .tb button{flex:1;height:44px;border-radius:22px;color:#aaa5bd;font-size:15px;border:1px solid transparent}#nxFu .tb .on{color:#fff;font-weight:700;border-color:${V};background:radial-gradient(ellipse at 50% 120%,rgba(185,140,255,.5),rgba(185,140,255,.08) 75%)}
#nxFu .sg{display:flex;align-items:center;gap:8px;margin:14px 0 4px}#nxFu .sg>span{font-size:14px;font-weight:700;color:#a9a3bb}#nxFu .sb{flex:1;display:flex;border-bottom:1.5px solid ${V}}#nxFu .sb button{flex:1;height:52px;display:flex;align-items:center;justify-content:space-around}#nxFu .sb i{display:block;width:calc(100% - 3px);height:34px;background:#3a3450;border-radius:2px}
#nxFu .g3{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 10px;margin-top:12px}#nxFu .g3 b{font-family:"Saira","NumFX",sans-serif;font-size:20px;font-weight:600}
#nxFu .fl{display:flex;align-items:center;gap:10px;min-height:58px;border-bottom:1px solid #2e2842}#nxFu .fl:last-child{border-bottom:0}#nxFu .fl label{flex:1;font-size:15px}#nxFu .fl label small{display:block;font-size:12px;color:#c9c5d6}#nxFu .fl input{width:84px;height:44px;box-sizing:border-box;padding:0 12px;text-align:right;border-radius:22px;border:1px solid rgba(185,140,255,.35)!important;background:#262138!important;color:#fff;font-size:16px;-webkit-appearance:none;appearance:none}#nxFu .fl span{width:34px;font-size:13px;color:#c9c5d6}`;document.head.appendChild(css7);
FU.draw=()=>{const w=fuW,C0=(S.fuel||{})[w]||{},f=fuelOf(w),n=f.seg,c=fuCol(n),r1=x=>(Math.round(x*10)/10).toLocaleString('ja-JP'),left=f.lv==null?0:Math.floor(f.km/Math.max(.01,f.day));
  let bd=0,us=0;try{const g=(calc(NOWK).gasBy||{})[w]||{};bd=+g.b||0;us=+g.used||0;}catch(_){}
  FU.bd.innerHTML=`<div class="tb" role="group" aria-label="車">${['me','ko'].map(k=>`<button data-u="${k}" class="${k===w?'on':''}" aria-pressed="${k===w}">${E(fuN(k))}</button>`).join('')}</div>
  <div class="zcd"><div class="zsm">いまの残り（目安）</div><div class="zbig">${n<0?'まだわからないよ':'約'+f.km+'<span style="font-size:.55em">km 走れる</span>'}</div>
  <div class="sg"><span>E</span><div class="sb" role="group" aria-label="残りを合わせる">${Array.from({length:f.fn},(_,i)=>`<button data-g="${i+1}" aria-label="${i+1}目盛りに合わせる"><i style="${i<n?'background:'+c:''}"></i></button>`).join('')}</div><span>F</span></div>
  <p class="znt" style="margin-top:4px">本物のメーターとちがうときは、目盛りを押すか、車に出ている「あと何km」を入れると合わせられるよ。</p>
  <div class="fl" style="border-bottom:0"><label for="fuN0">車の「あと何km」に合わせる</label><input id="fuN0" data-fx="1" data-k="now" inputmode="numeric" autocomplete="off" placeholder="—" value=""><span>km</span></div>
  ${n<0?'':`<div class="g3"><div><div class="zsm">残りの量</div><b>約${r1(f.lv)}L</b></div><div><div class="zsm">なくなるまで</div><b>約${left}日</b></div><div><div class="zsm">1日に減る量</div><b>約${r1(f.per)}L</b></div><div><div class="zsm">1目盛り減るのは</div><b>約${r1((fuMap(f.pts,.7,1,0)-fuMap(f.pts,.3,1,0))/(.4*f.fn)/Math.max(.01,f.per))}日</b></div></div>`}</div>
  <button class="zbtn" data-u="add">給油を記録する</button>
  <p class="znt">${f.last?`前の給油　${md2(f.last.date)}　¥${N(f.last.amount)}${+f.last.liters>0?'　'+E(f.last.liters)+'L':'（量は金額から計算）'}`:'給油を記録すると、その分だけ増えるよ。'}</p>
  <h3>計算に使う数字</h3><div class="zcd" style="padding:4px 14px"><div class="fl"><label for="fuD">1日に走る距離<small>${f.ds}</small></label><input id="fuD" data-fx="1" data-k="day" inputmode="decimal" autocomplete="off" value="${r1(f.day).replace(/,/g,'')}"><span>km</span></div><div class="fl"><label for="fuC">会社まで（片道）<small>往復して計算するよ</small></label><input id="fuC" data-fx="1" data-k="cm" inputmode="decimal" autocomplete="off" placeholder="—" value="${+(C0.cm)||''}"><span>km</span></div><div class="fl"><label for="fuV">1週間に出勤する日</label><input id="fuV" data-fx="1" data-k="wd" inputmode="numeric" autocomplete="off" placeholder="5" value="${+(C0.wd)||''}"><span>日</span></div><div class="fl"><label for="fuE">燃費<small>${f.es}</small></label><input id="fuE" data-fx="1" data-k="eff" inputmode="decimal" autocomplete="off" value="${r1(f.eff)}"><span>km/L</span></div><div class="fl"><label for="fuT">タンクの大きさ</label><input id="fuT" data-fx="1" data-k="tank" inputmode="decimal" autocomplete="off" value="${r1(f.tank)}"><span>L</span></div></div>
  <p class="znt">車のメーターに出る平均燃費を入れると、もっと正確になるよ。空にすると、記録からの計算か目安に戻るよ。</p>
  <h3>今期のガソリン予算</h3><div class="zcd"><div class="zr"><div class="zt"><b>残り</b><span class="zsm">予算 ¥${N(bd)}　使った ¥${N(us)}</span></div><span class="zy${bd-us<0?' zneg':''}">${bd-us<0?'−':''}¥${N(Math.abs(bd-us))}</span></div></div><button class="zbtn zs" data-u="old">シミュレーター・分析を見る</button>`;};
const fuSet=(w,o)=>{S.fuel=S.fuel||{};S.fuel[w]=Object.assign({},S.fuel[w],o);};
const fuKeep=async m=>{fuBusy=true;const y=FU.bd.scrollTop;try{render();}catch(_){}FU.draw();FU.bd.scrollTop=y;data();await keep(FU,m);data();fuBusy=false;};
FU.bd.addEventListener('click',async e=>{const b=e.target.closest('[data-u],[data-g]');if(!b||fuBusy)return;const a=b.dataset.u;FU.ms.textContent='';
  if(b.dataset.g){const f=fuelOf(fuW),g=+b.dataset.g,F=f.fn,k=g===1&&f.seg>=0&&f.seg<=1?0:g;fuSet(fuW,{lv:Math.round((k?fuMap(f.pts,(k-.03)/F,1,0):0)*100)/100,at:todayStr,ts:Date.now()});await fuKeep(k===F?'満タンに合わせたよ':k?k+'目盛りに合わせたよ':'残りを空に合わせたよ');return;}
  if(a==='me'||a==='ko'){fuW=a;FU.draw();return;}
  if(a==='add'){const w=fuW;FU.el.querySelector('.zx').click();openE();st.cat='ガソリン';st.car=w;drawE();return;}
  if(a==='old'){FU.el.querySelector('.zx').click();try{window.GCAR=fuW;}catch(_){}press('jvGas');}});
FU.bd.addEventListener('change',async e=>{const t=e.target,k=t.dataset.k;if(!k||fuBusy)return;const v=parseFloat(String(t.value).normalize('NFKC').replace(/[^\d.]/g,'')),mx={day:999,eff:60,tank:120,now:1500,cm:300,wd:7}[k],ok=v>0&&v<=mx,x=ok?Math.round(v*10)/10:null;
  if(!ok&&String(t.value).trim()!==''){FU.ms.textContent='数字を確かめてね';FU.draw();return;}
  if(k==='now'){if(!ok)return;const f=fuelOf(fuW);fuSet(fuW,{lv:Math.round((x/f.eff+f.tank*.06)*1000)/1000,at:todayStr,ts:Date.now()});await fuKeep('あと'+N(x)+'kmに合わせたよ');return;}
  const lv=fuelOf(fuW).lv; // 数字を変えても、いまの残りはそのまま。これからの減り方だけ変わる
  if(k==='eff'){S.carEff=S.carEff||{};if(ok)S.carEff[fuW]=x;else delete S.carEff[fuW];}else if(k==='cm'||k==='wd'){fuSet(fuW,{[k]:x});const c=S.fuel[fuW],cm=+c.cm||0;fuSet(fuW,cm>0?{wd:+c.wd||5,day:Math.round(cm*2*(+c.wd||5)/7*10)/10}:k==='cm'?{day:null,wd:null}:{});}else fuSet(fuW,k==='day'?{day:x,cm:null,wd:null}:{[k]:x});
  if(lv!=null)fuSet(fuW,{lv:Math.round(Math.min(lv,fuelOf(fuW).tank)*1000)/1000,at:todayStr,ts:Date.now()});
  await fuKeep(ok?'保存したよ':'元に戻したよ');});
window.nxFuel=w=>{fuW=w;FU.ms.textContent='';FU.open();};

/* ===== 6. メールの報告（マルのGmailから。中身は mail の Apps Script が読む） ===== */
const MAIL_URL=window.COAMARU_MAIL_URL||'https://script.google.com/macros/s/AKfycbwQOZaxpRME-902oeY71jeivLkc1F2UToQk5ZBdTJ68OuHityecpyx6A4jw-t3D7b73aQ/exec'; // 開けるのは2人のログインだけ
const mlSkip=x=>/run failed|run cancelled|\bPR\b|開始のお知らせ/i.test(x.s||'');
const ML=panel('nxMl','メールの報告');let mlL=null,mlSt='',mlBusy=false,mlAt=0;
const MK={warn:['確認してね','#ff6b6b'],pay:['支払い','#ffc857'],paid:['支払い済み','#2ef2b0'],book:['予約','#7fd4ff'],ship:['配達','#b98cff']};
const mlSeen=()=>+lsG('nxMlS')||0,mlNew=()=>(mlL||[]).filter(x=>x.at>mlSeen());
const mlDay=d=>{const n=Math.round((new Date(d+'T00:00')-new Date(todayStr+'T00:00'))/864e5);return md2(d)+(n===0?'（今日）':n===1?'（明日）':n>1&&n<=10?`（あと${n}日）`:'');};
const mlRow=x=>{const [t,c]=MK[x.k]||['メール','#c9c5d6'];return `<div class="zr" style="padding:8px 0"><span aria-hidden="true" style="flex:none;width:9px;height:9px;border-radius:50%;background:${c}"></span><div class="zt"><b>${E(x.n)}</b><span class="zsm" style="display:block;overflow-wrap:anywhere">${E(x.s)}</span><span class="zsm" style="color:${c}">${t}${x.d?'　'+mlDay(x.d):''}${mlOk.has(x)?'・記録ずみ':''}</span></div>${x.a?`<span class="zy">¥${N(x.a)}</span>`:''}</div>`;};
/* 記録がないかも：支払いが終わったメールと、記録した出費を照らし合わせる。金額が同じ（または名前が同じで近い金額）で、メールの3日前〜6日後の記録があれば「記録ずみ」。
   メール1通に記録1件（近い日どうしから結びつける）。同じ金額のメールが2日以内に2通きたら、同じ支払いのお知らせとして1つにまとめる。「記録しない」は S.mailNo に残して、もう聞かない */
const mlName=x=>{const m=String(x.s||'').match(/「(.+?)」の定期購入/);return (m?m[1]:x.n||'').trim();},mlKey=x=>x.at+'_'+(+x.a||0),mlYmd=x=>ymd(new Date(x.at));
const mlPaid=x=>!/解約|キャンセル|有効になり|まもなく|予定|失敗|できません|返金|払い戻し/.test(x.s||'')&&(x.k==='paid'||(x.k==='pay'&&+x.a>0&&/更新しました|領収|明細|(支払い?|決済|購入)(が|を)?(完了|しました)|ありがとう|receipt/i.test(x.s||'')));
let mlOk=new Set();
function mlMiss(){
  const no=S.mailNo||{},t=d=>new Date(d+'T00:00').getTime(),L=[];
  (mlL||[]).filter(mlPaid).sort((a,b)=>(b.k==='paid')-(a.k==='paid')||a.at-b.at).forEach(x=>{const y=+x.a>0&&L.find(y=>+y.x.a===+x.a&&Math.abs(y.x.at-x.at)<=2*864e5);if(y)y.o.push(x);else L.push({x,o:[x]});});
  const C=[];L.forEach((m,i)=>(EXP||[]).forEach(e=>{if(!e||!e.date)return;const d=Math.round((t(e.date)-t(mlYmd(m.x)))/864e5);if(d<-3||d>6)return;
    const a=+m.x.a||0,nm=[e.item,e.shop].some(v=>pmName(v,mlName(m.x)));if(a>0?+e.amount===a||(nm&&Math.abs(+e.amount-a)<=a*.15):nm)C.push([Math.abs(d)-(nm?.5:0),i,e.id]);}));
  C.sort((a,b)=>a[0]-b[0]);const hi=new Set(),he=new Set();for(const [,i,id] of C)if(!hi.has(i)&&!he.has(id)){hi.add(i);he.add(id);}
  mlOk=new Set(L.flatMap((m,i)=>hi.has(i)?m.o:[]));
  return L.filter((m,i)=>!hi.has(i)&&!m.o.some(x=>no[mlKey(x)])).map(m=>m.x).sort((a,b)=>b.at-a.at);
}
// 「記録する」：まとめて記録の確認画面を、メールの内容を入れた形で開く（押しただけでは記録しない）
function mlRec(x){const n=mlName(x),a=+x.a||0,o=psParse(`${mlYmd(x)} マル 1円`),q=o.rows[0];if(!q)return;
  q.item=n.slice(0,40);q.amount=a;q.on=true;q.dup='';q.gs=0;const sb=SUBW.test(pmK(n))||/定期購入|Google Play|weekly|monthly|yearly|premium|プレミアム/i.test(x.s+' '+n);
  q.cat=sb&&CATS.includes('サブスク')?'サブスク':nowC(guessCat(n))||'その他';q.m=(q.cat==='サブスク'&&debitOf(psM(0)))||q.m;if(!a)q.w='メールから金額が読めなかったよ。金額を入れてね';
  PS.open();psR=[q];psBad=[];psT='';psDone='';PS.draw();PS.bd.scrollTop=0;}
const mlCard=(x,i)=>`<div class="zcd"><div class="zr" style="padding:2px 0 10px"><div class="zt"><b>${E(mlName(x))}</b><span class="zsm" style="display:block">${mlDay(mlYmd(x))}のメール</span></div><span class="zy">${+x.a>0?'¥'+N(x.a):'金額不明'}</span></div><div class="lb" style="display:flex;gap:8px"><button class="zbtn zs" style="flex:1;margin:0" data-m="no" data-i="${i}">記録しない</button><button class="zbtn" style="flex:1.5;margin:0" data-m="rec" data-i="${i}">記録する</button></div></div>`;
window.nxMiss=mlMiss;let mlMark=0,mlM=[];
ML.draw=()=>{mlM=mlMiss();const L=mlL||[],nw=L.filter(x=>x.at>mlMark),ol=L.filter(x=>x.at<=mlMark),up=ol.filter(x=>x.d&&x.d>=todayStr&&x.k!=='paid').sort((a,b)=>a.d.localeCompare(b.d)),rest=ol.filter(x=>!up.includes(x));
  ML.bd.innerHTML=(mlSt?`<div class="zcd"><p style="margin:0;font-size:14px">${mlSt}</p></div>`:'')+(mlM.length?`<h3 style="color:#ffd76a">記録がないかも　${mlM.length}件</h3><p class="zsm" style="margin:0 0 10px">支払いのメールは来ているけど、同じ金額の出費が見つからないよ。</p>${mlM.map(mlCard).join('')}`:'')+(mlL?`<h3>新しいメール</h3><div class="zcd">${nw.length?nw.map(mlRow).join(''):'<p class="zsm" style="margin:6px 0">新しい報告はないよ</p>'}</div>
  ${up.length?`<h3>これからの予定</h3><div class="zcd">${up.map(mlRow).join('')}</div>`:''}
  ${rest.length?`<h3>前に見たメール</h3><div class="zcd">${rest.slice(0,15).map(mlRow).join('')}</div>`:''}`:mlSt?'':'<p class="zsm" style="margin-top:20px">読みこみ中…</p>')+`<button class="zbtn zs" data-m="re">もう一度読みこむ</button><p class="znt">この2週間のメールから、支払い・予約・配達だけを出しているよ。金額や日にちは自動で読み取ったものだから、大事なものは元のメールも見てね。</p>`;};
async function mlLoad(force){
  if(!MAIL_URL||mlBusy||(!force&&Date.now()-mlAt<240000))return;const u=window.firebase&&firebase.auth&&firebase.auth().currentUser;if(!u)return;
  mlBusy=true;mlAt=Date.now();
  try{const t=await u.getIdToken(),r=await fetch(MAIL_URL,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({t})}),j=await r.json();
    if(!j.ok)throw j.code;mlL=(j.items||[]).filter(x=>!mlSkip(x));mlSt='';}
  catch(e){mlSt=e==='denied'?'このアカウントでは見られないよ。':'⚠️ メールが読めなかったよ。電波か、Googleの許可を確認してね。';}
  mlBusy=false;const a=$('stAccMl');if(a&&a._up)a._up();if(ML.el.classList.contains('on')){ML.draw();lsS('nxMlS',Math.max(mlSeen(),...(mlL||[]).map(x=>x.at)));}else mlToast();try{window.nxData();}catch(_){}}
function mlToast(){if(lsG('nxTo')==='0')return;const M=mlMiss(),mk=todayStr+M.map(mlKey).join(),ms=M.length&&lsG('nxMmT')!==mk,L=ms?M:mlNew();if(!L.length)return;const k=String(L[0].at);if(!ms&&lsG('nxMlT')===k)return;
  if(document.getElementById('nxS')||!window.__nxReady||toast.classList.contains('on')||document.querySelector('.nxP.on,#nxY.on,#nxE.on'))return setTimeout(mlToast,1500);
  const x=L[0],nw=mlNew()[0];tgo=()=>ML.open();if(ms){lsS('nxMmT',mk);if(nw)lsS('nxMlT',String(nw.at));}else lsS('nxMlT',k);
  toast.innerHTML=`${ic('<path d="M4 6h16v12H4zM4 7l8 6 8-6"/>',22)}<span>${ms?'記録がないかも':(MK[x.k]||['メール'])[0]}：${E(ms?mlName(x):x.n)}${x.a?' ¥'+N(x.a):x.d?' '+md2(x.d):''}${L.length>1?` ほか${L.length-1}件`:''}<small>${ms?'支払いのメール・タップで記録できる':'新しいメール・タップで見る'}</small></span>`;
  toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),7000);}
{const c=document.createElement('style');c.textContent='html body #nxY .mlb{display:flex!important;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin:12px 0 4px;padding:12px 14px;border:1.2px solid #ffd76a!important;border-radius:12px!important;background:rgba(255,215,106,.08)!important;color:#ffe7a6!important;text-align:left;font-size:15px;font-weight:700}#nxY .mlb span{flex:1}#nxY .mlb small{display:block;margin-top:2px;font-size:12px;font-weight:400;color:#d9d3e6}';document.head.appendChild(c);}
ML.open0=ML.open;ML.open=()=>{mlMark=mlSeen();ML.open0();if(mlL)lsS('nxMlS',Math.max(mlMark,...mlL.map(x=>x.at)));mlLoad(false);};
ML.bd.addEventListener('click',async e=>{const b=e.target.closest('[data-m]');if(!b)return;const x=mlM[+b.dataset.i];
  if(b.dataset.m==='rec'){if(x)mlRec(x);return;}
  if(b.dataset.m==='no'){if(!x||!await window.nxAsk(`「${mlName(x)}」は記録しない？ もう聞かないようにするよ。`,'記録しない'))return;(S.mailNo=S.mailNo||{})[mlKey(x)]=1;const y=ML.bd.scrollTop;render();ML.draw();ML.bd.scrollTop=y;
    const el=document.createElement('i');await Promise.race([save(el),wait(5000)]);ML.ms.textContent=/できま/.test(el.textContent)?'保存できなかったよ。電波を確認してね':'もう聞かないようにしたよ';return;}
ML.ms.textContent='読みこみ中…';await mlLoad(true);ML.ms.textContent=mlSt?'':'最新だよ';});
if(MAIL_URL){setTimeout(()=>mlLoad(false),3000);setInterval(()=>{if(!document.hidden)mlLoad(false);},60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)mlLoad(false);});}

/* ===== 7. まとめて記録（文を貼り付けて、確認してから出費に入れる） ===== */
const PS=panel('nxPs','まとめて記録');let psT='',psR=[],psBad=[],psBusy=false,psDone='';
const css3=document.createElement('style');css3.textContent=`
#nxPs textarea{display:block;width:100%;box-sizing:border-box;min-height:132px;padding:12px 14px;border-radius:18px;border:1px solid #6a6284;background:rgba(255,255,255,.045);color:#fff;font:400 16px/1.6 "Murecho","Noto Sans JP",sans-serif;resize:vertical;-webkit-appearance:none;appearance:none}
#nxPs textarea::placeholder{color:#a79cc0}
#nxPs textarea:focus-visible,#nxPs select:focus-visible{outline:2px solid #fff;outline-offset:2px}
#nxPs .ph{display:flex;align-items:center;gap:8px}#nxPs .ph input{height:44px;font-size:16px;border:0!important;border-bottom:1px solid #6a6284!important;border-radius:0!important;box-shadow:none!important;background:none!important;padding:0 2px!important;-webkit-appearance:none;appearance:none}
#nxPs .pn{flex:1;min-width:0}#nxPs .pa{width:92px;text-align:right;font-family:"Saira",sans-serif!important;font-weight:600}
#nxPs .pg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}
#nxPs .pf{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) minmax(0,.95fr) minmax(0,.95fr);gap:6px;margin-top:10px;align-items:end}#nxPs .pf label{display:block;font-size:11.5px;font-weight:700;color:#dcd2f2;white-space:nowrap;letter-spacing:-.02em}#nxPs .pf input{display:block;width:100%;height:44px;margin-top:4px;padding:0 8px!important;font-size:16px;text-align:right}
#nxPs .pg select,#nxPs .pg input{width:100%;box-sizing:border-box;height:44px;padding:0 12px;border-radius:22px;background:#262138;color:#fff;font-size:16px;color-scheme:dark;-webkit-appearance:none;appearance:none;text-overflow:ellipsis}
#nxPs .pc{flex:none;width:44px;height:44px;display:flex;align-items:center;justify-content:center;margin-left:-10px}
#nxPs .pc i{width:26px;height:26px;border-radius:50%;border:2px solid #8d84a8;box-sizing:border-box;display:flex;align-items:center;justify-content:center}#nxPs .pc.on i{background:#b98cff;border-color:#b98cff;color:#17082e}
#nxPs .off .pg,#nxPs .off .ph input{opacity:.5}#nxPs .pw{margin:8px 0 0;font-size:13px;color:#ffd66b}`;document.head.appendChild(css3);
const psM=o=>nxPM(o?'ko':'me');
const psDef=o=>{const A=psM(o);return A.includes(st.pay[o])?st.pay[o]:A[0];};
const nk=s=>String(s).normalize('NFKC').toLowerCase().replace(/\s/g,'');
const okD=(y,m,d)=>{const x=new Date(y,m-1,d);return x.getMonth()===m-1&&x.getDate()===d?ymd(x):'';};
const PCAT={'住民税':'税金','市民税':'税金','市県民税':'税金','自動車税':'税金','固定資産税':'税金','所得税':'税金','デート':'デート・旅行','旅行':'デート・旅行','趣味':'趣味・買い物','買い物':'趣味・買い物','医療':'医療・病院','病院':'医療・病院','スマホ':'スマホ・通信','通信':'スマホ・通信','ガス代':'光熱費','電気代':'光熱費','水道代':'光熱費','食材':'食費','ペット用品':'ペット'};
// 日付の言葉なら YYYY-MM-DD、日付でなければ null、ありえない日なら ''
function psDate(w){
  const t=new Date(todayStr+'T00:00'),b=n=>{const d=new Date(t);d.setDate(d.getDate()-n);return ymd(d);};
  if(w==='今日')return b(0);if(w==='昨日')return b(1);if(w==='一昨日'||w==='おととい')return b(2);
  w=w.replace(/[(（][日月火水木金土][)）]$/,'');
  let m=w.match(/^(\d{4})[-\/.年](\d{1,2})[-\/.月](\d{1,2})日?$/);if(m)return okD(+m[1],+m[2],+m[3]);
  m=w.match(/^(\d{1,2})(?:\/|月)(\d{1,2})日?$/);if(!m)return null;
  const y=t.getFullYear(),d=okD(y,+m[1],+m[2]);
  return d&&new Date(d+'T00:00')-t>31*864e5?okD(y-1,+m[1],+m[2]):d; // 年明けに「12/25」と書いたら去年
}
function psParse(text){
  syncCats();  const rows=[],bad=[];let day=todayStr;
  for(const raw of String(text).split(/\n/)){
    let l=raw.normalize('NFKC').replace(/[|\t、]/g,' ').replace(/^\s*[-*・•]\s*/,'').replace(/\*\*/g,'').trim();
    if(!l||/^[-=\s:]+$/.test(l)||/^(合計|小計|総計)/.test(l))continue;
    const r={on:true,item:'',amount:0,date:'',cat:'',o:null,m:'',w2:null,car:'',liters:0,odo:0};
    const all=[...new Set([...psM(0),...psM(1)])];
    // すきまの入った支払方法の名前（例「楽天 カード」）は先に取り出す
    for(const n of all.filter(n=>/\s/.test(n))){const N0=n.normalize('NFKC'),i=l.toLowerCase().indexOf(N0.toLowerCase());if(i>=0){r.m=n;l=l.slice(0,i)+' '+l.slice(i+N0.length);break;}}
    for(const x of CATS.filter(n=>/\s/.test(n)).map(n=>({n}))){const q=x.n.normalize('NFKC'),i=l.toLowerCase().indexOf(q.toLowerCase());if(i>=0){r.cat=x.n;l=l.slice(0,i)+' '+l.slice(i+q.length);break;}}
    const rest=[],yen=[],num=[];
    for(let w of l.split(/\s+/).filter(Boolean)){
      const d=psDate(w);if(d!==null&&!r.date){r.date=d||'x';continue;}
      if(/^(マル|まる|maru|自分)$/i.test(w)){r.o=0;continue;}if(/^(心愛|ここあ|kokoa)$/i.test(w)){r.o=1;continue;}if(/^(2人|二人|ふたり|both)$/i.test(w)){r.w2='2人';continue;}{const q=w.match(/^(マル|まる|maru|自分|心愛|ここあ|kokoa|彼女|2人|二人|ふたり)の?分$/i);if(q){r.w2=/^(心愛|ここあ|kokoa|彼女)$/i.test(q[1])?'心愛':/人|ふたり/.test(q[1])?'2人':'自分';continue;}}
      const c=nowC(w)||nowC(PCAT[w])||(CATS.find(x=>shKey(x)===shKey(w)))||(shops().find(x=>shKey(x.n)===shKey(w))||{}).n;if(!c&&DROPC.includes(w)){r.old=w;continue;}if(c&&!r.cat){r.cat=c;if(c!==w&&shKey(c)!==shKey(w)&&!CATS.some(x=>x.split('・').includes(w)))rest.push(w);continue;}
      const k=!r.m&&(all.find(n=>nk(n)===nk(w))||[0,1].map(o=>{const M=(S.payMap||{})[o?'ko':'me']||{},q=Object.keys(M).find(q=>nk(q)===nk(w));return q&&psM(o).includes(M[q])?M[q]:'';}).find(Boolean));if(k){r.m=k;continue;}
      let m;const cn=S.carNames||{};
      if([cn.me||'GR86','GR86'].some(n=>nk(n)===nk(w))){r.car='me';continue;}if([cn.ko||'パッソ','パッソ','PASSO'].some(n=>nk(n)===nk(w))){r.car='ko';continue;}
      if(m=w.match(/^(\d+(?:\.\d+)?)(?:l|リットル)$/i)){r.liters=+m[1];continue;}if(m=w.match(/^給油後(?:の?残り)?([\d,]+)km$/i)){r.after=+m[1].replace(/,/g,'');continue;}if(m=w.match(/^(?:給油前(?:の?残り)?|残り?|あと)([\d,]+)km$/i)){r.range=+m[1].replace(/,/g,'');continue;}if(m=w.match(/^([\d,]+)km$/i)){r.odo=+m[1].replace(/,/g,'');continue;}
      if(m=w.match(/^(.*?)(?:¥([\d,]+)円?|([\d,]*\d)円)$/)){yen.push(+(m[2]||m[3]).replace(/,/g,''));if(m[1])rest.push(m[1]);continue;}
      if(/^\d[\d,]*$/.test(w)){num.push([+w.replace(/,/g,''),rest.length,w]);rest.push(null);continue;}
      rest.push(w);
    }
    if(!yen.length&&num.length===1){yen.push(num[0][0]);num.length=0;}
    num.forEach(([,i,w])=>{rest[i]=w;});
    r.item=rest.filter(x=>x!==null&&x!==undefined).join(' ').slice(0,40);
    if(r.date==='x'){bad.push([raw,'日付が正しくないよ']);continue;}
    if(!yen.length&&!num.length&&r.date&&!r.item&&!r.cat){day=r.date;continue;} // 日付だけの行は、その下の行の日付になる
    if(yen.length!==1||!(yen[0]>0)||yen[0]>99999999){bad.push([raw,yen.length>1||num.length>1?'金額が2つ以上あるよ。1行に1つずつ書いてね':'金額が見つからないよ']);continue;}
    r.amount=yen[0];r.date=r.date||day;
    if(!r.cat&&r.old&&!r.item)r.item=r.old;
    if(!r.cat){const t=r.item,g=/ガソリン|給油/.test(t)?'ガソリン':/住民税|市民税|県民税|自動車税|軽自動車税|固定資産税|所得税|税金/.test(t)?'税金':/猫|キャットフード|ペット(?!ボトル)/.test(t)?'ペット':/カフェ|ランチ|ディナー|レストラン|外食|居酒屋|ラーメン/.test(t)?'外食':/スーパー|コンビニ|食材|弁当/.test(t)?'食費':/洗剤|ドラッグ|ティッシュ|シャンプー/.test(t)?'日用品':guessCat(t);r.cat=nowC(g)||'その他';r.gs=1;}
    const pmp=o=>{const q=((S.payMap||{})[o?'ko':'me']||{})[r.m];return q&&psM(o).includes(q)?q:'';}; // 前の名前で書いてあったら、その人の今の名前に
    if(r.o===null){const me0=me();if(r.m&&!psM(me0).includes(r.m)&&pmp(me0))r.m=pmp(me0);r.o=r.m&&!psM(me0).includes(r.m)?1-me0:me0;}
    if(r.m&&!psM(r.o).includes(r.m)&&pmp(r.o))r.m=pmp(r.o);
    if(r.m&&!psM(r.o).includes(r.m)){r.w=(r.o?'KOKOA':'MARU')+'に「'+r.m+'」がないから、支払方法を確認してね';r.m='';}
    if(!r.m)r.m=(r.cat==='サブスク'&&debitOf(psM(r.o)))||psDef(r.o);
    if(r.cat==='ガソリン'&&!r.car)r.car=r.o?'ko':'me';
    rows.push(r);
  }
  // 同じ記録を弾く：①もう記録ずみ（同じ日・同じ金額） ②貼り付けた中で重なっている行 ③近い日に同じ金額（口座は日付がずれるので、知らせるだけ）
  const used=new Set(),seen=new Set(),day0=d=>new Date(d+'T00:00').getTime(),A=(EXP||[]).filter(e=>e&&e.date),nm=e=>(e.item||e.category)+' '+md2(e.date);
  const hit=(r,f)=>{const e=A.find(e=>!used.has(e.id)&&+e.amount===r.amount&&f(e));if(e)used.add(e.id);return e;};
  rows.forEach(r=>{const e=hit(r,e=>e.date===r.date);if(e){r.on=false;r.dup=`もう記録があるから外したよ（${nm(e)}）。別のものなら四角を押してね`;}});
  rows.forEach(r=>{const k=[r.date,r.amount,nk(r.item),r.cat,r.o,r.m].join('|');if(seen.has(k)&&!r.dup){r.on=false;r.dup='上と同じ行だから外したよ。2回買ったなら四角を押してね';}seen.add(k);});
  rows.forEach(r=>{if(r.dup)return;const e=hit(r,e=>Math.abs(day0(e.date)-day0(r.date))<=3*864e5+36e5);if(e)r.dup=`近い日に同じ金額の記録があるよ（${nm(e)}）。同じものなら四角を押して外してね`;});
  return {rows,bad};
}
const WFOR=[['自分','MARUの分'],['心愛','KOKOAの分'],['2人','2人の分']],forOf=r=>r.w2||(r.o?'心愛':'自分');
const psLock=r=>typeof isLocked==='function'&&isLocked(keyOf(r.date));
const psOK=r=>r.on&&r.amount>0&&r.date&&!psLock(r);
function psSum(){const L=psR.filter(psOK),t=L.reduce((a,r)=>a+r.amount,0),b=PS.bd.querySelector('[data-p=go]'),n=PS.bd.querySelector('.pl');if(!b)return;
  b.disabled=psBusy||!L.length;b.textContent=psBusy?'記録中…':L.length?`${L.length}件　¥${N(t)} を記録する`:'記録するものを選んでね';
  let left=0;try{left=(+calc(NOWK).left||0)-L.filter(r=>keyOf(r.date)===NOWK).reduce((a,r)=>a+r.amount,0);}catch(_){}
  n.textContent=L.length?'記録すると、今期はあと '+(left<0?'−':'')+'¥'+N(left):'';}
PS.draw=()=>{
  if(!psR.length&&!psBad.length){PS.bd.innerHTML=`${psDone?`<div class="zcd" role="status"><b>${E(psDone)}</b></div>`:''}
  <h3>1行に1つずつ、貼り付けてね</h3><textarea id="nxPsT" aria-label="記録する文" autocomplete="off" placeholder="12/25 TRIAL 1,280円&#10;昨日 外食 2,400円 心愛 ランチ">${E(psT)}</textarea>
  <button class="zbtn zs" data-p="clip">コピーした文を貼り付ける</button><button class="zbtn" data-p="read">読み取る</button>
  <p class="znt">金額だけあれば読めるよ。日付がなければ今日、名前がなければ自分の記録になるよ。次の画面で確認してから記録するから、まだ入らないよ。</p>`;return;}
  const op=(A,v)=>A.map(([k,t])=>`<option value="${E(k)}"${k===v?' selected':''}>${E(t)}</option>`).join('');
  PS.bd.innerHTML=(psR.length?`<h3>確認してね（押すと直せるよ）</h3>${(n=>n?`<div class="zcd"><b>同じ記録を${n}件、外しておいたよ</b></div>`:'')(psR.filter(r=>r.dup&&!r.on).length)}`:'')+psR.map((r,i)=>{const lk=psLock(r);return `<div class="zcd${psOK(r)?'':' off'}" data-i="${i}"><div class="ph"><button class="pc${r.on&&!lk?' on':''}" data-p="on" aria-pressed="${r.on&&!lk}" aria-label="${E(r.item||r.cat)}を記録する"><i>${r.on&&!lk?ic('<path d="M5 12.500l4.500 4.500L19 7.500"/>',18):''}</i></button><input class="pn" data-f="item" aria-label="内容" placeholder="内容" autocomplete="off" value="${E(r.item)}"><label for="nxPa${i}" style="display:none">金額</label><span>¥</span><input class="pa" id="nxPa${i}" data-f="amount" aria-label="金額" inputmode="numeric" autocomplete="off" value="${N(r.amount)}"></div>
  <div class="pg"><input type="date" data-f="date" aria-label="日付" value="${r.date}"><select data-f="cat" aria-label="カテゴリ">${op(CATS.map(c=>[c,c]),r.cat)}</select><select data-f="pay" aria-label="支払方法">${op([0,1].flatMap(o=>psM(o).map(m=>[o+'|'+m,(o?'KOKOA ':'MARU ')+m])),r.o+'|'+r.m)}</select><select data-f="two" aria-label="だれの分">${op(WFOR,forOf(r))}</select>${r.cat==='ガソリン'?`<select data-f="car" aria-label="車">${op([['me',(S.carNames||{}).me||'GR86'],['ko',(S.carNames||{}).ko||'パッソ']],r.car||'me')}</select>`:''}</div>${r.cat==='ガソリン'?`<div class="pf">${[['liters','給油量 L','decimal',r.liters>0?r.liters:''],['odo','メーター km','numeric',r.odo>0?r.odo:''],['range','給油前 km','numeric',r.range>=0?r.range:''],['after','給油後 km','numeric',r.after>0?r.after:'']].map(([k,t,m,v])=>`<label>${t}<input data-fx="1" data-f="${k}" inputmode="${m}" maxlength="${k==='odo'?7:k==='liters'?6:4}" autocomplete="off" placeholder="—" value="${v}"></label>`).join('')}</div>`:''}
  ${[lk?'前の期間で確定済みだよ。ホームで前期にして鍵を開けると記録できるよ':'',r.dup,r.w,r.gs&&r.cat==='その他'?'カテゴリがわからなかったよ。お店などを選んでね':''].filter(Boolean).map(t=>`<p class="pw">${E(t)}</p>`).join('')}</div>`;}).join('')
  +(psBad.length?`<h3>読めなかった行</h3><div class="zcd">${psBad.map(([t,w])=>`<div class="zr"><div class="zt"><b>${E(t.trim())}</b><span class="zsm">${E(w)}</span></div></div>`).join('')}</div>`:'')
  +(psR.length?`<p class="pl zsm" aria-live="polite" style="text-align:center;margin-top:14px"></p><button class="zbtn" data-p="go"></button>`:'')+`<button class="zbtn zs" data-p="back">文を直す</button>`;psSum();
};
const psRead=()=>{const o=psParse(psT);psR=o.rows;psBad=o.bad;psDone='';PS.ms.textContent=psR.length||psBad.length?'':'文を貼り付けてね';PS.draw();if(psR.length||psBad.length)PS.bd.scrollTop=0;};
PS.bd.addEventListener('input',e=>{const t=e.target;if(t.id==='nxPsT'){psT=t.value;return;}const c=t.closest('[data-i]');if(!c)return;const r=psR[+c.dataset.i],f=t.dataset.f;
  if(f==='item')r.item=t.value.slice(0,40);else if(f==='liters'||f==='odo'||f==='range'||f==='after'){const v=t.value.normalize('NFKC').replace(/[^\d.]/g,''),n=v===''||isNaN(+v)?null:+v;if(f==='range')r.range=n==null?undefined:Math.round(n);else r[f]=n==null?0:f==='liters'?n:Math.round(n);}else if(f==='amount'){r.amount=Math.min(99999999,+t.value.normalize('NFKC').replace(/\D/g,'')||0);c.classList.toggle('off',!psOK(r));psSum();}});
PS.bd.addEventListener('change',e=>{const t=e.target,c=t.closest('[data-i]');if(!c||psBusy)return;const r=psR[+c.dataset.i],f=t.dataset.f;
  if(f==='amount'){t.value=N(r.amount);return;}if(f==='item'||f==='liters'||f==='odo'||f==='range'||f==='after')return;
  if(f==='date'){if(t.value)r.date=t.value;}else if(f==='cat'){r.cat=t.value;r.gs=0;if(r.cat==='ガソリン'&&!r.car)r.car=r.o?'ko':'me';}
  else if(f==='pay'){const i=t.value.indexOf('|');r.o=+t.value.slice(0,i);r.m=t.value.slice(i+1);r.w='';}else if(f==='two')r.w2=t.value;else if(f==='car')r.car=t.value;
  const y=PS.bd.scrollTop;PS.draw();PS.bd.scrollTop=y;});
async function psGo(){
  const L=psR.filter(psOK);if(psBusy||!L.length)return;psBusy=true;PS.ms.textContent='';PS.bd.inert=true;psSum();
  const now=Date.now(),one=(r,i)=>{const rec={item:r.item.trim(),date:r.date,amount:Math.round(r.amount),category:r.cat,who:forOf(r),kind:forOf(r)==='2人'||LIVING.includes(r.cat)?'2人の生活費':'個人',shop:'',memo:'',method:r.m,payer:r.o?'心愛':'マル',ts:r.date===todayStr?now+i:new Date(r.date+'T12:00').getTime()+i};
    if(r.cat==='ガソリン'){rec.car=r.car||'me';if(r.liters>0)rec.liters=r.liters;if(r.odo>0)rec.odo=r.odo;if(r.range>=0)rec.range=r.range;if(r.after>0)rec.after=r.after;}
    if(!db)return Promise.reject(new Error('no db'));return db.collection('expenses').add(rec);};
  const res=await Promise.all(L.map((r,i)=>Promise.race([Promise.resolve().then(()=>one(r,i)).then(()=>'ok',()=>'ng'),wait(8000).then(()=>'late')])));
  const ok=L.filter((r,i)=>res[i]!=='ng'),ng=L.filter((r,i)=>res[i]==='ng'),late=res.includes('late'),t=ok.reduce((a,r)=>a+r.amount,0);
  psBusy=false;PS.bd.inert=false;
  if(ng.length){psR=psR.filter(r=>!ok.includes(r));PS.ms.textContent=(ok.length?ok.length+'件は記録したよ。':'')+'残りの'+ng.length+'件は記録できなかったよ。もう一度押してね';}
  else{psDone=late?'電波が弱いみたい。つながったら入るから、アプリは閉じないで、同じものをもう一度記録しないでね':`${ok.length}件　¥${N(t)} を記録したよ`;psR=[];psBad=[];psT='';}
  PS.draw();PS.bd.scrollTop=0;
}
PS.bd.addEventListener('click',async e=>{const b=e.target.closest('[data-p]');if(!b||psBusy)return;const a=b.dataset.p;
  if(a==='on'){const r=psR[+b.closest('[data-i]').dataset.i];if(psLock(r))return;r.on=!r.on;const y=PS.bd.scrollTop;PS.draw();PS.bd.scrollTop=y;}
  else if(a==='read')psRead();else if(a==='go')psGo();else if(a==='back'){psR=[];psBad=[];PS.ms.textContent='';PS.draw();}
  else if(a==='clip'){let t='';try{t=await navigator.clipboard.readText();}catch(_){}if(t.trim()){psT=t;psRead();}else{PS.ms.textContent='上のわくを長押しして「ペースト」してね';const x=$('nxPsT');if(x)x.focus();}}});
PS.el.querySelector('.zx').addEventListener('click',()=>{psDone='';if(ML.el.classList.contains('on'))ML.draw();});
{const b=document.createElement('button');b.id='nxEp';b.innerHTML=ic('<rect x="6" y="4" width="12" height="17" rx="2.500"/><path d="M9.500 9h5M9.500 13h5M9.500 17h3"/>',17)+'まとめて';b.onclick=()=>{if(st.busy)return;closeE();PS.open();};$('nxEd').before(b);}

/* 「くわしく」のメーターの針も同じ形に（上向きで描き、回すのは今までのしくみのまま） */
{const l=$('exNd');if(l&&l.tagName==='line'){const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=ndl(l.getAttribute('x1'),+l.getAttribute('y1')+66,70,104,-90,2.8,false);for(const a of l.attributes)if(!/^(x|y|stroke)/.test(a.name)&&a.name!=='style')g.setAttribute(a.name,a.value);l.replaceWith(g);}}

/* ===== 入り口：設定のいちばん上 ===== */
(function(){const bx=document.querySelector('#stSheet .bx');if(!bx)return;const first=bx.querySelector('.acc');
  [['stAccIn','2人の収入',()=>{let v=0;try{v=+calc(P).inc||+calc(P).income||0;}catch(_){}return v?man1(v):'見る・直す';},{open:()=>press('jvInc')}],['stAccPs','まとめて記録',()=>'貼り付けて入力',PS],['stAccSp','お店',()=>shops().length+'件',SP],['stAccCt','カテゴリ',()=>catL().length+'件',CT],['stAccPm','支払方法',()=>nxPM(me()?'ko':'me').length+'件',PM],['stAccFx','固定費',()=>'¥'+N([...fxL('me'),...fxL('ko')].reduce((a,f)=>a+(+f.amount||0),0)),FX],['stAccSb','サブスク',()=>'¥'+N((S.subs||[]).reduce((a,x)=>a+(+x.amount||0),0)),{open:()=>press('bgSb')}],['stAccSv','貯金',()=>'¥'+N(+S.savedNow||0),SV],['stAccRv','月のふりかえり',()=>labelOf(P).replace(/ /g,''),RV],['stAccNt','支払いのお知らせ',()=>ND()+'日前',NT],...(MAIL_URL?[['stAccMl','メールの報告',()=>{let m=0;try{m=mlMiss().length;}catch(_){}const n=mlNew().length;return m?'記録なし '+m+'件':n?'新しい '+n+'件':'';},ML]]:[])].forEach(([id,t,sm,pn])=>{
    const a=document.createElement('div');a.className='acc';a.id=id;a.innerHTML=`<button type="button" class="ah"><span>${t}</span><span class="sm"></span><span class="ch">${typeof LI==='function'?LI('chevron-right'):'›'}</span></button>`;
    const up=()=>{try{a.querySelector('.sm').textContent=sm();}catch(_){}};up();a._up=up;
    a.querySelector('.ah').onclick=()=>{$('stSheet').classList.remove('on');pn.open();};first?bx.insertBefore(a,first):bx.appendChild(a);});
  try{icons();}catch(_){}
  const st=$('stSheet');if(st)new MutationObserver(()=>{if(st.classList.contains('on'))bx.querySelectorAll('#stAccIn,#stAccSb,#stAccSp,#stAccFx,#stAccSv,#stAccSt,#stAccRv,#stAccNt,#stAccMl,#stAccCt,#stAccPm').forEach(a=>a._up&&a._up());}).observe(st,{attributes:true,attributeFilter:['class']});
})();
window.nxOpenPanel=n=>({qv:QV,fu:FU,fx:FX,sp:SP,ls:LS,ps:PS,sv:SV,st:ST,rv:RV,nt:NT,ml:ML})[n].open();
// 開いているあいだに記録が変わったら描きなおす
try{const R1=window.render;window.render=function(){try{syncCats();}catch(_){}const r=R1.apply(this,arguments);try{document.querySelectorAll('.nxP.on').forEach(el=>{const p={nxQv:QV,nxSv:SV,nxSt:ST,nxRv:RV,nxNt:NT,nxLs:LS,nxMl:ML}[el.id];const ae=document.activeElement;if(p&&!(ae&&ae.tagName==='INPUT'&&el.contains(ae)))p.draw();});}catch(_){}return r;};}catch(_){}
})();

/* ---------- 設定に「SoNa」を置く ---------- */
(function(){const bx=document.querySelector('#stSheet .bx');if(!bx)return;const a=document.createElement('div');a.className='acc';a.id='stAccS';
a.innerHTML='<button type="button" class="ah"><span>SoNa</span><span class="sm">話して記録・相談</span><span class="ch">'+(typeof LI==='function'?LI('chevron-right'):'›')+'</span></button>';
a.querySelector('.ah').onclick=()=>{$('stSheet').classList.remove('on');press('jvSona');};
const b=$('stAccA');b?bx.insertBefore(a,b):bx.appendChild(a);try{icons();}catch(_){}
  // 3つのまとまりに分けて、数字キーと同じ黒いキーで2列×7段（銀のスイッチは、マルの指定でやめた）（スクロールなし）。アカウントは右上の小さいボタン。黄色いランプ＝記録がないメールあり
  const G=[['お金',['In','Fx','Sb','Sv','B','G']],['記録',['Ps','Ml','Rv','Nt']],['編集・そのほか',['Sp','Ct','Pm','S']]];let o=1;
  G.forEach(([t,I])=>{const h=document.createElement('div');h.className='sg';h.textContent=t;h.style.order=o++;bx.appendChild(h);I.forEach(i=>{const x=$('stAcc'+i);if(x)x.style.order=o++;});});
  {const h=document.querySelector('#stAccA .ah');if(h)h.setAttribute('aria-label','アカウント');}
  const fill=()=>{const m=$('stAccMl');if(m)m.classList.toggle('al',/記録なし/.test((m.querySelector('.sm')||{}).textContent||''));};
  fill();const sh=$('stSheet');let was=false;new MutationObserver(()=>{const on=sh.classList.contains('on');if(on&&!was)bx.querySelectorAll('.acc.on').forEach(x=>x.classList.remove('on'));was=on;if(on)setTimeout(fill,0);}).observe(sh,{attributes:true,attributeFilter:['class']});
  bx.addEventListener('click',()=>setTimeout(()=>{fill();if(!bx.querySelector('.acc.on'))bx.scrollTop=0;},0));
  const n={stAccB:'賞与',stAccS:'SoNa',stAccPs:'まとめて記録',stAccNt:'お知らせ',stAccRv:'ふりかえり',stAccMl:'メール'};for(const i in n){const x=document.querySelector('#'+i+' .ah>span');if(x)x.textContent=n[i];}
})();
// 全部の画面でおそろいの見た目（金属パネル・スイッチ・スタートボタン）。色や形はここの --m… を変えると、まとめて変わる
{const c=document.createElement('style');c.id='nxSkin';c.textContent=`:root{--mR:linear-gradient(155deg,#cfc7e6,#645c80 24%,#2b2540 52%,#81779f 80%,#3a3352);--mP:linear-gradient(rgba(255,255,255,.06),rgba(255,255,255,0) 46%) padding-box,repeating-linear-gradient(45deg,rgba(255,255,255,.030) 0 2px,transparent 2px 4px) padding-box,repeating-linear-gradient(-45deg,rgba(0,0,0,.38) 0 2px,transparent 2px 4px) padding-box,linear-gradient(#110e1c,#0a0811 60%,#150f25) padding-box,var(--mR) border-box;--mT:linear-gradient(to top,#4a4262 0,#2c2640 4.5px,#050409 5px,#050409 6.5px,rgba(255,255,255,.06) 7px,rgba(255,255,255,0) 16px) padding-box,linear-gradient(rgba(255,255,255,.06),rgba(255,255,255,0) 46%) padding-box,repeating-linear-gradient(45deg,rgba(255,255,255,.030) 0 2px,transparent 2px 4px) padding-box,repeating-linear-gradient(-45deg,rgba(0,0,0,.38) 0 2px,transparent 2px 4px) padding-box,linear-gradient(#110e1c,#0a0811 60%,#150f25) padding-box,var(--mR) border-box;--mK:linear-gradient(to top,#4a4262 0,#2c2640 4.5px,#050409 5px,#050409 6.5px,rgba(255,255,255,.07) 7px,rgba(255,255,255,0) 14px) padding-box,linear-gradient(rgba(255,255,255,.13),rgba(255,255,255,0) 3px) padding-box,linear-gradient(#0c0a14,#1d182b) padding-box,linear-gradient(170deg,#8f86ab,#3a3450 30%,#14111f 62%,#57506e) border-box;--mG:linear-gradient(to top,#e3d2ff 0 4px,#050409 4.5px,#050409 6px,rgba(200,160,255,.55) 6.5px,rgba(185,140,255,0) 26px) padding-box,linear-gradient(rgba(255,255,255,.16),rgba(255,255,255,0) 3px) padding-box,linear-gradient(#3a2170,#5a33a8) padding-box,linear-gradient(170deg,#e6d6ff,#8a62d8 30%,#3d2578 62%,#b48cff) border-box;--mL:linear-gradient(to top,#d9c2ff 0 4px,#050409 4.5px,#050409 6px,rgba(185,140,255,.62) 6.5px,rgba(185,140,255,0) 26px) padding-box,linear-gradient(rgba(255,255,255,.10),rgba(255,255,255,0) 3px) padding-box,linear-gradient(#0f0b1b,#241a3c) padding-box,linear-gradient(170deg,#cbb2ff,#5c3aa6 40%,#2a1c4c 70%,#a679ff) border-box;--mO:radial-gradient(ellipse at 50% 115%,rgba(185,140,255,.62),rgba(185,140,255,.12) 78%) padding-box,linear-gradient(#0d0a18,#07060d) padding-box,linear-gradient(155deg,#e6d6ff,#9a6df0 40%,#5c3aa6 70%,#c6a8ff) border-box;--mI:linear-gradient(#05040b,#0b0914) padding-box,linear-gradient(#2b2540,#6a6285) border-box;--mF:"Zen Kaku Gothic New","Murecho","Noto Sans JP",-apple-system,"Hiragino Sans",sans-serif;--mN:"Chakra Petch","Saira","NumFX","Zen Kaku Gothic New","Noto Sans JP",sans-serif;--mS:0 2px 8px rgba(0,0,0,.45),inset 0 0 0 1px rgba(0,0,0,.6)}
html body :is(.nxP,#nxY,#nxToast,#sbSheet .bx,#inSheet .bx,#stSheet .bx,#exSheet .bx,.sheet){font-family:var(--mF)!important}
/* 背景：どの画面も、ホームと同じ夜の橋 */
html body :is(.nxP,#nxY){background:linear-gradient(rgba(5,4,12,.62),rgba(5,4,12,.84) 40%,rgba(5,4,12,.8)),url(night.svg) center bottom/100% auto no-repeat,url(sky.svg) center -34vw/100% auto no-repeat,#05050c!important}
html body :is(#sbSheet,#inSheet,#stSheet,#gaSheet,#exSheet){align-items:stretch!important;background:#05050c!important}
html body :is(#sbSheet,#inSheet,#stSheet,#gaSheet,#exSheet) .bx{box-sizing:border-box!important;height:100%!important;max-height:none!important;border:0!important;border-radius:0!important;clip-path:none!important;padding:calc(8px + env(safe-area-inset-top)) 20px calc(28px + env(safe-area-inset-bottom))!important;background:linear-gradient(rgba(5,4,12,.62),rgba(5,4,12,.84) 40%,rgba(5,4,12,.8)),url(night.svg) center bottom/100% auto no-repeat fixed,url(sky.svg) center -34vw/100% auto no-repeat fixed,#05050c!important}
html body :is(#sbSheet,#inSheet,#stSheet,#gaSheet,#exSheet) .bx::before{display:none!important}
html body.kpon #exSheet .bx{padding-bottom:calc(var(--kph,300px) + 24px)!important}
/* 見出し：ホームの紫の線とおそろい */
html body :is(.nxP .zhd,#nxY .hd,#sbSheet h3,#inSheet h3,#stSheet h3,#exSheet h3){position:relative;box-sizing:border-box;min-height:52px!important;padding-bottom:12px!important;margin-bottom:8px!important;display:flex;align-items:center;justify-content:space-between;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='326' height='9' fill='none' stroke='%23b98cff' stroke-width='1.6'%3E%3Cpath d='M0 1.500H106L116 7H210L220 1.500H326'/%3E%3C/svg%3E") center bottom no-repeat!important}
html body :is(.nxP .zhd,#nxY .hd){padding:calc(8px + env(safe-area-inset-top)) 20px 12px!important;height:auto}
html body :is(.nxP .zhd b,#nxY .hd b,#sbSheet h3>span,#inSheet h3>span,#stSheet h3>span,#exSheet h3>span){font:700 18px/1.4 var(--mF)!important;letter-spacing:.08em!important;color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 0 12px rgba(185,140,255,.55)}
html body :is(.nxP .zx,#nxY .hd .x,#sbX,#inX,#stX,#exX){flex:none;width:44px!important;height:38px!important;border-radius:10px!important;border:1.2px solid transparent!important;background:var(--mK)!important;color:#e6dcff!important;font-size:18px!important;display:flex;align-items:center;justify-content:center;padding:0!important}
html body :is(.nxP .zx,#nxY .hd .x) svg{width:18px;height:18px}
/* 小見出し */
html body :is(.nxP .zbd h3,#nxY h3:not(.mh),#exSheet .lb,#inSheet .lb,#stSheet .lb){font:700 13px/1.5 var(--mF)!important;letter-spacing:.06em!important;color:#dcc8ff!important}
html body #nxY h3.od{color:#ff9aa8!important}html body #exSheet .lb::before{display:none!important}
/* 金属パネル */
html body :is(.nxP .zcd,#sbSheet .tot,#inSheet .tot,#stSheet .acc,#stSheet .sel,#nxToast){border:1.4px solid transparent!important;border-radius:14px!important;background:var(--mP)!important;box-shadow:var(--mS)!important}
html body #nxToast{box-shadow:0 6px 22px rgba(0,0,0,.6)!important}
html body #nxY .r{border:1.4px solid transparent!important;border-radius:14px;background:var(--mP);box-shadow:var(--mS);padding:6px 12px!important;margin-top:8px!important;margin-bottom:0}
html body #nxY .mc{border:1.4px solid transparent!important;border-radius:14px;background:linear-gradient(rgba(255,214,107,.10),rgba(255,214,107,.03)) padding-box,linear-gradient(#0d0a18,#07060d) padding-box,linear-gradient(155deg,#ffe9ae,#a8873a 28%,#4b3c18 55%,#d6ad4e 82%,#6b5522) border-box;box-shadow:var(--mS)}
html body #stSheet .acc{margin:0 0 10px!important}html body #stSheet .acc.on{background:var(--mP)!important;box-shadow:0 0 14px rgba(185,140,255,.35)!important}
html body #stSheet .acc>.ah{font:700 15px var(--mF)!important;letter-spacing:.04em;padding:14px 16px!important}html body #stSheet .acc>.ah .sm{font:600 13px var(--mN)!important;color:#d9c4ff!important}html body #stSheet .acc>.ah .ch{color:#a78fd6}
html body #stSheet .acc>.ah:active{background:rgba(185,140,255,.16)}
/* 数字 */
html body :is(.nxP .zbig,.nxP .zy,#nxY .y,#sbTot,#inT,#sbSheet .rw input:not(:first-of-type),#nxPs .pa,#nxLs .le .ea){font-family:var(--mN)!important;font-weight:600!important;letter-spacing:.01em}
html body :is(.nxP .zbig,#sbTot,#inT){color:#fff;text-shadow:0 0 12px rgba(185,140,255,.5)}html body :is(#sbTot,#inT){font-size:26px!important}
html body .nxP .zbig{font-size:32px}
/* ふつうのボタン＝スイッチ */
html body :is(.nxP .zbtn.zs,.nxP .zseg button,.nxP .zq button,.nxP .zar,#nxY .q button,#nxY .mq button,#nxLs .fc,#nxLs .lx button,#sbSheet .add,#sbSheet .per button,#inSheet .per button,#inSheet .b2,#inSheet .who button,#stSheet .mgrid button,#stSheet .mstep button,#exSheet .ch button,#exSheet #exCar button,#exSheet .mode button,#exSheet .spb){border:1.2px solid transparent!important;border-radius:12px!important;background:var(--mK)!important;box-shadow:0 2px 6px rgba(0,0,0,.5)!important;color:#e2dcf0!important;clip-path:none!important;font-family:var(--mF)!important;letter-spacing:.03em!important}
html body :is(.nxP .zar,#sbSheet .per button,#inSheet .per button){width:44px!important;height:38px!important;border-radius:10px!important;color:#dcc8ff!important}
html body :is(#sbSheet .add,#inSheet .b2){height:48px!important;font-size:15px!important;font-weight:700!important}
html body :is(#nxFx,#nxLs,#nxSp,#nxPs) .lb button:not(.ok){border:1.2px solid transparent!important;border-radius:12px!important;background:var(--mK)!important;color:#e2dcf0!important}
/* 選んでいるもの＝下から紫に光る */
html body :is(.nxP .zseg button.on,#nxLs .fc.on,#inSheet .who button.on,#stSheet .mgrid button.on,#exSheet .ch button.on,#exSheet #exCar button.on,#exSheet .mode button.on){background:var(--mO)!important;color:#fff!important;font-weight:700!important;box-shadow:0 0 12px rgba(185,140,255,.4)!important}
html body #exSheet .mode{padding:0!important;border:0!important;background:none!important;border-radius:0!important}html body #exSheet .mode button{height:44px!important}
html body #exSheet .ch button{min-height:42px;font-size:13.5px!important}
/* 決めるボタン＝スタートボタンふうの紫 */
html body :is(.nxP .zbtn:not(.zs),#nxY .mq .ok,#nxLs .lx button.e,.nxP .lb .ok,#exSheet .go,#inSheet .b1,#stSheet .acO.acIn,#nxE .go){border:1.4px solid transparent!important;border-radius:14px!important;background:var(--mG)!important;color:#fff!important;-webkit-text-fill-color:#fff;font-family:var(--mF)!important;font-weight:700!important;letter-spacing:.08em!important;clip-path:none!important;box-shadow:0 0 16px rgba(185,140,255,.45),inset 0 -2px 4px rgba(0,0,0,.3)!important}
html body :is(#exSheet .go,#inSheet .b1){height:52px!important;font-size:16px!important}
html body #exSheet.inc .go{background:linear-gradient(rgba(255,255,255,.18),rgba(255,255,255,.02) 50%) padding-box,linear-gradient(#237a4c,#16553a) padding-box,linear-gradient(155deg,#d8ffe8,#5bbf8a 24%,#1d5a3c 52%,#7cf0a8 80%,#2b6b4a) border-box!important;box-shadow:0 0 16px rgba(124,240,168,.35)!important}
/* 消す・注意＝赤いスイッチ */
html body :is(.nxP .zq .zd,#nxY .q .d,#nxLs .lx button.r,#stSheet .acO:not(.acIn)){border:1.2px solid transparent!important;border-radius:12px!important;background:linear-gradient(rgba(255,255,255,.14),rgba(255,255,255,0) 50%) padding-box,linear-gradient(#a52a42,#6d1628) padding-box,linear-gradient(165deg,#ffc2cb,#a8485a 30%,#4b1420 62%,#d9606f) border-box!important;color:#fff!important}
html body #nxLs .lx button:not(.e):not(.k):not(.r){color:#ff9aa8!important}
/* 入力欄＝くぼんだ表示窓 */
html body :is(.nxP input:not([type=checkbox]):not([type=radio]):not([type=file]),.nxP select,.nxP textarea,#sbSheet input,#inSheet input,#stSheet input,#exSheet input.t,#exSheet .gx input,#exSheet .sr input,#exSheet .sr select,#exSheet .stot input,#exSheet .selbtn,#inSheet .selbtn,#exSheet #exDate+button){box-sizing:border-box!important;border:1.2px solid transparent!important;border-radius:11px!important;background:var(--mI)!important;box-shadow:inset 0 2px 5px rgba(0,0,0,.7)!important;color:#fff!important;font-family:var(--mF)}
html body .nxP .zin{border-bottom:0!important}html body .nxP .zin input{padding:0 12px!important}
html body :is(.nxP .ph input,:is(#nxSp,#nxCt,#nxPm) .sn){padding:0 10px!important}
html body :is(.nxP,#sbSheet,#inSheet,#stSheet,#exSheet) :is(input,select,textarea):focus{border-color:#b98cff!important;outline:0}
html body :is(#nxLs .li,#nxFx .fi){border-radius:10px!important;border:1.2px solid transparent!important;background:var(--mK)!important;color:#c3a6ff!important}
/* チェック */
html body :is(#sbSheet .ck,#nxY .ck i,#nxPs .pc i){border-radius:8px!important;border:1.4px solid transparent!important;background:var(--mI)!important}
html body :is(#sbSheet .ck.on,#nxY .ck.on i,#nxPs .pc.on i){background:var(--mG)!important;color:#fff!important}
/* サブスク */
html body #sbSheet .rw{border-top:1px solid rgba(185,140,255,.16)!important}html body #sbSheet .hd{font:700 11px var(--mF)!important;letter-spacing:.04em!important;color:#cdc3e2!important}html body #sbSheet .rw input{height:42px;font-size:14px!important;padding:0 7px!important}html body :is(#sbSheet .note,#stSheet .hint,#stSheet .gn2,#stSheet .acN,#exSheet .gh2,#exSheet .sn){font-size:12.5px!important;color:#c9c5d6!important}
html body :is(#sbSheet .per span,#inSheet .per span){font:600 15px var(--mN)!important;color:#fff!important}html body #sbSheet .per{margin:10px 0 12px!important;gap:14px!important}
html body :is(#sbSheet .tot,#inSheet .tot)>span{font:700 13px var(--mF)!important;color:#efe8ff!important}
/* 区切り線・棒 */
html body :is(.nxP .zr,#nxLs .lw,#nxFx .fw,#nxFu .fl){border-bottom-color:rgba(185,140,255,.16)!important}
html body .nxP .zbar{background:#05040b;box-shadow:inset 0 0 0 1px #4a4263}html body .nxP .zbar i{background:linear-gradient(90deg,#7a4fd0,#c9a6ff);box-shadow:0 0 8px rgba(185,140,255,.7)}
/* くわしく：メーター */
html body #exSheet .sep{display:none}html body #exSheet .dial .cap{font:700 12px var(--mF)!important;letter-spacing:.14em!important;color:#e6dcff!important}html body #exSheet .dial .aft{font-family:var(--mF)!important;color:#dcc8ff!important;font-size:12px!important}html body #exSheet .dial :is(.amt2 input,.amt2 span,.aft b){font-family:var(--mN)!important;font-weight:600!important;color:#fff}html body #exSheet .dial .aft b.neg{color:#ff7a8e}
/* 日付・一覧から選ぶ画面と、数字のキー */
html body .sheet{border:1.4px solid transparent!important;border-bottom:0!important;border-radius:18px 18px 0 0!important;background:var(--mP)!important;box-shadow:0 -10px 34px rgba(0,0,0,.6)!important}html body .sheet::before{background:#b98cff!important;box-shadow:0 0 10px #b98cff!important}
html body :is(.dcell,.sopt){border-radius:10px!important;border:1.2px solid transparent!important;background:var(--mK)!important;font-family:var(--mF)!important}html body .dcell{font-family:var(--mN)!important}html body :is(.dcell.sel,.sopt.on){background:var(--mO)!important;color:#fff!important;box-shadow:0 0 12px rgba(185,140,255,.45)!important}
html body #fxKp{border-radius:18px 18px 0 0!important;background:linear-gradient(#17122a,#07060d)!important;box-shadow:0 -1.4px 0 #81779f,0 -14px 40px rgba(0,0,0,.6)!important}
html body #fxKp .gd button{border:1.2px solid transparent!important;border-radius:12px!important;background:var(--mK)!important;box-shadow:0 3px 7px rgba(0,0,0,.55),inset 0 -2px 3px rgba(0,0,0,.45)!important;color:#fff;font-family:var(--mN)!important;font-weight:500}html body #fxKp .gd .cl{color:#ff9aa8}html body #fxKp .gd .mv{color:#c3a6ff}html body #fxKp .gd .ok{background:var(--mG)!important;color:#fff!important;font-family:var(--mF)!important;font-weight:700;box-shadow:0 0 14px rgba(185,140,255,.45)!important}
html body #fxKp .gd button:active{transform:translateY(1.5px) scale(.98);box-shadow:0 0 14px rgba(185,140,255,.75),inset 0 0 16px rgba(185,140,255,.55)!important}html body #fxKp .pv{font-family:var(--mN)!important;font-weight:600}html body #fxKp .lb{font-family:var(--mF)}
/* ホームの下：コックピットのスイッチパネル */
html body #nx .ck0{position:absolute;left:20px;width:350px;bottom:16px;height:62px;box-sizing:border-box;border-radius:16px;border:1.4px solid transparent;background:var(--mP);box-shadow:0 4px 14px rgba(0,0,0,.6),inset 0 0 0 1px rgba(0,0,0,.6)}
html body #nx .nv.tg{width:122px;height:46px;bottom:24px;box-sizing:border-box;padding:0 0 5px!important;border:1.2px solid transparent!important;border-radius:10px!important;background:var(--mK)!important;box-shadow:0 0 0 2px #030207,0 3px 7px rgba(0,0,0,.6)!important;color:#fff!important;font:700 14px var(--mF)!important;letter-spacing:.04em;transition:transform .09s}html body #nx .nv.tg svg{color:#c3a6ff}
html body #nx .nv.eg{left:158px;width:74px;height:74px;bottom:10px;border-radius:50%;background:none!important;filter:drop-shadow(0 3px 8px rgba(0,0,0,.7)) drop-shadow(0 0 9px rgba(185,140,255,.45));transition:transform .09s}html body #nx .nv.eg svg{position:absolute;inset:0;width:100%;height:100%}html body #nx .nv.eg b{position:relative;top:-7px;font:700 15px var(--mF);letter-spacing:.06em;padding-left:.06em;color:#fff}
html body #nx .nv.eg:active{transform:scale(.94)}html body #nx .nv.tg:active{transform:perspective(220px) rotateX(-16deg)}
html body #nxE .key{background:var(--mK)!important;box-shadow:0 0 0 1.5px #030207,0 3px 7px rgba(0,0,0,.55)!important;padding-bottom:5px!important}html body #nxE .key:active{transform:perspective(220px) rotateX(-16deg);box-shadow:0 0 0 1.5px #030207,0 0 14px rgba(185,140,255,.75),inset 0 0 16px rgba(185,140,255,.5)!important}
html body #fxKp .gd button:not(.ok){box-shadow:0 0 0 1.5px #030207,0 3px 7px rgba(0,0,0,.55)!important;padding-bottom:5px}
/* 残りの丸いボタンもそろえる */
html body :is(:is(#nxSp,#nxCt,#nxPm) .sb,.sheet .btn.grad){border:1.4px solid transparent!important;border-radius:12px!important;background:var(--mG)!important;color:#fff!important;font-family:var(--mF)!important;font-weight:700;box-shadow:0 0 12px rgba(185,140,255,.4)!important}
html body :is(.sheet .btn.sub,.sheet .mini,#nxY button[data-y=fx]){border:1.2px solid transparent!important;border-radius:12px!important;background:var(--mK)!important;color:#e2dcf0!important;font-family:var(--mF)!important;box-shadow:0 2px 6px rgba(0,0,0,.5)!important}
html body .sheet :is(.dsel,.calhd b){font-family:var(--mN)!important;font-weight:600!important}
html body #nxFu .tb{border:1.4px solid transparent!important;border-radius:14px!important;overflow:hidden;background:var(--mP)!important;box-shadow:var(--mS)}html body #nxFu .tb button{border:0!important;border-radius:0!important;color:#cdc8dc;font-weight:700}html body #nxFu .tb .on{color:#fff;background:radial-gradient(ellipse at 50% 115%,rgba(185,140,255,.62),rgba(185,140,255,.10) 78%)!important;box-shadow:inset 0 -3px 0 -.5px #d9c2ff!important}
html body #inSheet .lb::before{display:none!important}
html body #inSheet .per{margin:10px 0 14px!important;gap:14px!important}
/* ログイン（見た目だけ） */
html body #authGate{background:linear-gradient(rgba(5,4,12,.35),rgba(5,4,12,.6)),url(night.svg) center bottom/100% auto no-repeat,url(sky.svg) center top/100% auto no-repeat,#05050c!important}
html body #authGate .box{box-sizing:border-box;border:1.4px solid transparent!important;border-radius:18px!important;background:var(--mP)!important;box-shadow:0 10px 40px rgba(0,0,0,.6)!important;font-family:var(--mF)!important}html body #authGate h1{font-family:var(--mN)!important;font-weight:600}html body #authGate p{color:#dcc8ff;font-size:13px}
html body #authGate input{box-sizing:border-box;border:1.2px solid transparent!important;border-radius:11px!important;background:var(--mI)!important;color:#fff!important;font-family:var(--mF)}
html body #authGate button:not(.sub){border:1.4px solid transparent!important;border-radius:14px!important;background:var(--mG)!important;color:#fff!important;font-family:var(--mF)!important;box-shadow:0 0 16px rgba(185,140,255,.45)!important}
/* 設定：表示窓つきのスイッチを2列に */
html body #stSheet .bx{position:relative;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(8px,1.5vh,13px) 12px;align-content:start;grid-auto-rows:max-content}html body #stSheet .bx>*{grid-column:1/-1}html body #stSheet .bx>h3{order:0;margin-bottom:0!important}
html body #stSheet .sg{margin:clamp(2px,.9vh,10px) 2px -3px;font:700 13px/20px var(--mF);letter-spacing:.06em;color:#cdb8ff}
html body #stSheet .bx>.acc:not(.on){grid-column:auto;margin:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;overflow:visible}
html body #stSheet .bx>.acc:not(.on)>.ah{position:relative;display:flex!important;align-items:center;justify-content:flex-start;gap:11px!important;width:100%;height:clamp(48px,7.7vh,62px);padding:0 6px 0 15px!important;border:1.3px solid transparent!important;border-radius:11px;background:linear-gradient(rgba(255,255,255,.13),rgba(255,255,255,.03) 46%,rgba(255,255,255,0) 47%) padding-box,linear-gradient(#262135,#100d1a 62%,#191426) padding-box,linear-gradient(180deg,#d9d6e6,#7d7692 22%,#3a3350 60%,#a79fc0) border-box!important;box-shadow:0 0 0 1.5px #030207,0 3px 6px rgba(0,0,0,.55)!important}html body #stSheet .bx>.acc:not(.on)>.ah:active{box-shadow:0 0 0 1.5px #030207,0 0 16px rgba(185,140,255,.8),inset 0 0 18px rgba(185,140,255,.6)!important}
html body #stSheet .acc>.ah>svg{flex:none;width:22px;height:22px;color:#c3a6ff}html body #stSheet .bx>.acc:not(.on)>.ah>svg{width:21px;height:21px;color:#c9b2ff!important}
html body #stSheet .bx>.acc:not(.on)>.ah>span{font:600 15px/1.3 var(--mF)!important;letter-spacing:.01em;white-space:nowrap;color:#fff;-webkit-text-fill-color:#fff;text-shadow:none}html body #stSheet .bx>.acc>.ah :is(.sm,.ch){display:none!important}
html body #stSheet .bx>.acc.al:not(.on)>.ah::after{content:"";position:absolute;top:50%;right:14px;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:#ffc832;box-shadow:0 0 8px 1px #ffb300}
html body #stSheet .bx>#stAccA:not(.on){position:absolute;top:calc(9px + env(safe-area-inset-top));right:76px;width:44px}html body #stSheet .bx>#stAccA:not(.on)>.ah{height:38px;padding:0!important;justify-content:center;background:var(--mB)!important;border-radius:10px}html body #stSheet .bx>#stAccA:not(.on)>.ah>svg{color:#f1f1f4!important}html body #stSheet .bx>#stAccA:not(.on)>.ah>span{display:none}
@media(max-width:345px){html body #stSheet .bx>.acc:not(.on)>.ah{gap:8px!important;padding-left:11px!important}html body #stSheet .bx>.acc:not(.on)>.ah>span{font-size:14px!important;letter-spacing:-.02em}}
html body #stSheet .bx:has(>.acc.on)>:is(.sg,.acc:not(.on)){display:none!important}html body #stSheet .bx>.acc.on{order:1;margin-top:8px!important}html body #stSheet .bx>.acc.on>.ah::after{content:"もどる";margin-left:auto;font:700 13px var(--mF);color:#dcc8ff}
/* 出費：カテゴリ・支払方法・下の3つも、1個ずつのスイッチ */
html body #nxE .cg{padding:5px;gap:5px;overflow:visible}html body #nxE .cg .chip{border-radius:8px;border:1px solid transparent!important;background:var(--mK)!important;box-shadow:0 0 0 1px #030207!important;padding-bottom:5px!important;color:#e6e1f2;transition:transform .09s}
html body #nxE .cg .chip.on,html body #nxE .bar .chip.on,html body #nxE .mo .chip.on{background:var(--mL)!important;color:#fff!important}html body #nxE :is(.cg,.bar,.mo) .chip.on::after{display:none}
html body #nxE .chip:active,html body #nxE #nxEn button:active,html body #nxE .gf:active{transform:perspective(220px) rotateX(-16deg)}
html body #nxE .bar{padding:0 3px;align-items:center}html body #nxE .bar .pay{gap:5px;padding:0 2px}html body #nxE .bar .pay .chip{height:36px;border-radius:8px;border:1px solid transparent!important;background:var(--mK)!important;box-shadow:0 0 0 1px #030207!important;padding-bottom:5px!important;color:#e6e1f2}
html body #nxE .mo .chip{background:var(--mK)!important;box-shadow:0 0 0 1px #030207!important;padding-bottom:5px!important;color:#e6e1f2}html body #nxE .mo{padding:2px;margin:-2px}
html body #nxE #nxEn{padding:4px;gap:5px;height:50px;overflow:visible}html body #nxE #nxEn button{border:1px solid transparent!important;border-radius:9px;background:var(--mK)!important;box-shadow:0 0 0 1px #030207!important;padding-bottom:5px;color:#fff;transition:transform .09s}
html body #nxE .gs{padding:3px;gap:4px;overflow:visible}html body #nxE .gs .gf span.nxN{font-size:14px;letter-spacing:-.02em}html body #nxE .gs .gf i{font-size:10px;margin-left:0}html body #nxE .gs .gf[data-v=odo]{flex:1.45}html body #nxE .gf{border:1px solid transparent!important;border-radius:8px;background:var(--mI)!important;box-shadow:inset 0 2px 5px rgba(0,0,0,.7)!important}html body #nxE .gf:first-child{background:var(--mK)!important;box-shadow:0 0 0 1px #030207!important}html body #nxE .gf.on{background:var(--mO)!important}html body #nxE .gf.on::after{display:none}html body #nxE .gf small{line-height:15px}html body #nxE .gf span{line-height:18px}
html body #nxE .bar .pay .chip.on,html body #nxE .mo .chip.on{background:var(--mL)!important;color:#fff!important}
html body #nxE .md{height:36px;margin:4px 0;padding:0 13px 5px;font-size:14px;border-radius:9px;border:1px solid transparent!important;background:var(--mK)!important;box-shadow:0 0 0 1.5px #030207!important;color:#cdc8dc;transition:transform .09s}html body #nxE .md.on{background:var(--mL)!important;color:#fff}html body #nxE .md.on::after{display:none}html body #nxE .md:active{transform:perspective(220px) rotateX(-16deg)}
html body #nxE .bar>button{height:36px!important;width:92px!important;margin:0 5px 0 1px!important;border:1px solid transparent!important;border-radius:8px;background:var(--mK)!important;box-shadow:0 0 0 1px #030207!important;padding-bottom:5px!important}
html body :is(#sbSheet .ck.on,#nxY .ck.on i,#nxPs .pc.on i){background:linear-gradient(#a478f2,#6a3cc4) padding-box,var(--mR) border-box!important}
/* 選んでいるスイッチ＝下のツメが光る */
html body :is(.nxP .zseg button.on,#nxLs .fc.on,#inSheet .who button.on,#stSheet .mgrid button.on,#exSheet .ch button.on,#exSheet #exCar button.on,#exSheet .mode button.on,#nxFu .tb .on){background:var(--mL)!important;box-shadow:0 0 0 1px #030207,0 0 12px rgba(185,140,255,.35)!important}
html body #nxFu .tb{padding:4px;gap:5px;overflow:visible}html body #nxFu .tb button{height:42px;border:1px solid transparent!important;border-radius:9px!important;background:var(--mK)!important}html body #nxFu .tb button.on{background:var(--mL)!important}
html body :is(.nxP .zbtn,.nxP .zseg button,#nxLs .fc,#stSheet .mgrid button,#exSheet .ch button,#exSheet .mode button,#exSheet .go,#inSheet .b1,#inSheet .b2,#sbSheet .add){padding-bottom:5px!important;transition:transform .09s}html body :is(.nxP .zbtn,.nxP .zseg button,#nxLs .fc,#stSheet .mgrid button,#exSheet .ch button,#exSheet .mode button,#exSheet .go,#inSheet .b1,#inSheet .b2,#sbSheet .add):active{transform:perspective(300px) rotateX(-12deg)}
/* カードとホームの表示も、スイッチと同じ形 */
html body :is(.nxP .zcd,#nxY .r,#sbSheet .tot,#inSheet .tot){background:var(--mT)!important;border-radius:12px!important;box-shadow:0 0 0 2px #030207,0 4px 9px rgba(0,0,0,.6)!important;padding-bottom:18px!important}html body .nxP .zcd[style*="padding:4px"]{padding-bottom:11px!important}html body #nxY .r{padding-bottom:12px!important;margin-top:11px!important}html body .nxP .zcd{margin-bottom:12px}
html body #nxY .mc{border-radius:12px;padding-bottom:18px;box-shadow:0 0 0 2px #030207,0 4px 9px rgba(0,0,0,.6);background:linear-gradient(to top,#c99b35 0,#7c5f22 4.5px,#050409 5px,#050409 6.5px,rgba(255,214,107,.10) 7px,rgba(255,214,107,0) 22px) padding-box,linear-gradient(#17120a,#0c0912) padding-box,linear-gradient(155deg,#ffe9ae,#a8873a 28%,#4b3c18 55%,#d6ad4e 82%,#6b5522) border-box}
html body #nx .dp{background:var(--mK)!important;box-shadow:0 0 0 1.5px #030207,0 3px 8px rgba(0,0,0,.6)!important}html body #nx .dp:not(.dw){height:47px;margin-top:-1px}html body #nx .dp:not(.dw) small{margin-top:2px;line-height:15px}html body #nx .dp:not(.dw)>.nxN{line-height:20px}
html body #nx #nxInc{display:flex;flex-direction:column;justify-content:flex-start;align-items:center}html body #stSheet .acc:not(.on)>.ah>span:not(.sm):not(.ch){line-height:22px}html body #nx .dw{padding:5px 9px 10px 11px!important}html body #nx .dw.od{background:linear-gradient(to top,#ff7a8e 0 3.5px,#050409 4.5px,#050409 6px,rgba(255,92,108,.30) 6.5px,rgba(255,92,108,0) 26px) padding-box,linear-gradient(rgba(255,255,255,.13),rgba(255,255,255,0) 3px) padding-box,linear-gradient(#0c0a14,#1d182b) padding-box,linear-gradient(170deg,#8f86ab,#3a3450 30%,#14111f 62%,#57506e) border-box!important}
html body #nx :is(button.dp,.dw):active{transform:perspective(300px) rotateX(-12deg)}
/* ===== 本物のGR86のスイッチ：つや消し銀のキー・黒いランプ窓・赤い文字・下に銀のツメ ===== */
/* 黒いキー（マルの指定 2026-12-29）：銀のスイッチを残すのは、ホームだけ。ほかは全部、数字キーと同じ黒いキー。
   --mK＝ふつう／--mL＝選んだもの／--mG＝決めるボタン／--rd＝文字／--ri＝マーク／--ts＝文字の影。下の「銀」の場所だけ、同じ名前を銀の値で上書きする */
:root{--mK:linear-gradient(rgba(255,255,255,.13),rgba(255,255,255,.03) 46%,rgba(255,255,255,0) 47%) padding-box,linear-gradient(#262135,#100d1a 62%,#191426) padding-box,linear-gradient(180deg,#d9d6e6,#7d7692 22%,#3a3350 60%,#a79fc0) border-box;
--mL:linear-gradient(rgba(255,255,255,.22),rgba(255,255,255,.05) 46%,rgba(255,255,255,0) 47%) padding-box,radial-gradient(ellipse at 50% 115%,#a56bff,#5b33a6 55%,#33205f) padding-box,linear-gradient(180deg,#fff,#cdb0ff 30%,#8a55e0 65%,#e2d0ff) border-box;
--mG:linear-gradient(rgba(255,255,255,.20),rgba(255,255,255,.04) 46%,rgba(255,255,255,0) 47%) padding-box,linear-gradient(#7d4fd8,#4a2990 60%,#5b33a6) padding-box,linear-gradient(180deg,#fff,#cdb0ff 30%,#8a55e0 65%,#e2d0ff) border-box;
--rd:#fff;--ri:#c9b2ff;--ts:none;--pt:7px;--pb:8px;--br:10px;--mB:linear-gradient(rgba(255,255,255,.10),rgba(255,255,255,0) 50%) padding-box,linear-gradient(#2c2c32,#131316) padding-box,linear-gradient(#74757d,#1d1d21) border-box;
--mP:linear-gradient(115deg,rgba(255,255,255,.07),rgba(255,255,255,0) 40%) padding-box,linear-gradient(#26262c,#141417 65%,#1b1b20) padding-box,linear-gradient(155deg,#85868e,#3b3b42 26%,#1a1a1e 55%,#5c5d65 82%,#26262b) border-box;--mT:var(--mP);--kS:0 0 0 1.500px #050506,0 4px 8px rgba(0,0,0,.65)}
/* 銀を残す場所（ホームだけ） */
#nx{--lip:linear-gradient(to top,#6f7078 0,#d9dade 1.500px,#fbfbfd 3px,#a9aab1 5px,#08080a 5.500px,#08080a 8px,transparent 8.500px) padding-box;--face:linear-gradient(100deg,rgba(255,255,255,.38),rgba(255,255,255,0) 30%,rgba(255,255,255,0) 72%,rgba(0,0,0,.16)) padding-box,linear-gradient(#e2e2e6,#cbccd2 28%,#a9aab2 70%,#7f8089) padding-box;--rim:linear-gradient(#fff,#8b8c94 60%,#3a3a40) border-box;
--mK:linear-gradient(#26262b,#3d3d44) 50% 4px/13px 3.500px no-repeat padding-box,var(--lip),var(--face),var(--rim);
--mL:linear-gradient(#9dffc4,#2fe07e) 50% 4px/13px 3.500px no-repeat padding-box,linear-gradient(to top,#7a3df0 0,#c9a6ff 1.500px,#efe4ff 3px,#a06bff 5px,#08080a 5.500px,#08080a 8px,rgba(150,90,255,.42) 8.500px,rgba(150,90,255,0) 24px) padding-box,linear-gradient(#d9d6e2,#c0bccd 40%,#a49fb4) padding-box,var(--rim);
--mG:linear-gradient(#9dffc4,#2fe07e) 50% 4px/16px 3.500px no-repeat padding-box,linear-gradient(to top,#7a3df0 0,#c9a6ff 1.500px,#efe4ff 3px,#a06bff 5px,#08080a 5.500px,#08080a 8px,transparent 8.500px) padding-box,var(--face),var(--rim);--rd:#820a22;--ri:#820a22;--ts:0 1px 0 rgba(255,255,255,.45);--pt:7px;--pb:9px;--br:7px}
/* キーの文字とマーク */
html body :is(#nx .nv.tg,#nxE .key,#nxE .cg .chip,#nxE .bar .pay .chip,#nxE .mo .chip,#nxE .bar>button,#nxE .md,#nxE #nxEn button,#nxE .gf:first-child,.nxP .zbtn,.nxP .zseg button,.nxP .zq button:not(.zd),#nxY .q button:not(.d),#nxY .mq button,#nxY button[data-y=fx],#nxLs .fc,#nxLs .lx button:not(.r),.nxP .lb button,#sbSheet .add,#inSheet .b1,#inSheet .b2,#inSheet .who button,#stSheet .mgrid button,#stSheet .acO.acIn,#exSheet .ch button,#exSheet #exCar button,#exSheet .mode button,#exSheet .spb,#exSheet .go,#nxFu .tb button,:is(#nxSp,#nxCt,#nxPm) .sb,.sheet .btn,#fxKp .gd button,#authGate button:not(.sub),#nxE button.go){color:var(--rd)!important;-webkit-text-fill-color:var(--rd)!important;text-shadow:var(--ts)!important;font-weight:700!important;box-shadow:var(--kS)!important;padding-top:var(--pt)!important;padding-bottom:var(--pb)!important;border-radius:var(--br)!important}
html body :is(#nx .nv.tg,#nxE .key,#nxE .chip,#nxE .bar>button,#nxE #nxEn button,.nxP .zbtn,#nxLs .fc,#nxE .md) svg{color:var(--ri)!important;filter:none!important}
html body :is(#nxE .cg .chip,#nxE .mo .chip,#nxE .bar .pay .chip).on,html body #nxE .md.on{background:var(--mL)!important}
html body #exSheet.inc .go{background:var(--mG)!important}
html body #nxLs .lx button:not(.e):not(.k):not(.r){background:var(--mK)!important}
html body :is(#nxLs .lx button.e,.nxP .lb .ok,#nxY .mq .ok){background:var(--mG)!important}
html:not(#a) body #nxY .mq .ok{background:var(--mG)!important}
html body #fxKp .gd button{background:var(--mK)!important}html body #fxKp .gd .ok{background:var(--mG)!important}
html body #nxE :is(.key,.chip) {text-shadow:var(--ts)}html body #nxE .key{font-weight:600!important;font-size:26px}
html body #nxE .cg .chip,html body #nxE .bar .pay .chip,html body #nxE .bar>button,html body #nxE .md,html body #nxE #nxEn button{padding-top:6px!important;padding-bottom:8px!important}
html body #nxE .bar .pay .chip{height:38px}html body #nxE .bar>button{height:38px!important}html body #nxE .md{height:38px;margin:3px 0;padding-left:13px!important;padding-right:13px!important}
html body #nxE .gf:first-child{padding:6px 0 8px!important}html body #nxE .gf:first-child small{display:none}html body #nxE .gf:first-child span{color:var(--rd)!important;font-size:13.5px!important;line-height:22px}html body #nxE .gf:first-child span::after{content:" ⇄";font-size:12px}
html body #nxE .bar>button{text-shadow:var(--ts)!important}
/* 黒い小さいボタン・日付・アイコンの台 */
html:not(#a):not(#b) body :is(.nxP .zx,#nxY .hd .x,#sbX,#inX,#stX,#exX,.nxP .zar,#sbSheet .per button,#inSheet .per button,#nxLs .li,#nxFx .fi,.dcell,.sopt,.sheet .mini){background:var(--mB)!important;color:#f1f1f4!important;-webkit-text-fill-color:currentColor;padding:0!important}html:not(#a):not(#b) body :is(.sopt,#zz .a .b .c){padding:13px 10px!important}
html:not(#a):not(#b) body :is(.dcell.sun,#zz .a .b .c){color:#ff8fa8!important}html:not(#a):not(#b) body :is(.dcell.sat,#zz .a .b .c){color:#8fc2ff!important}html:not(#a):not(#b) body :is(.dcell.sel,.sopt.on,#zz .a .b .c){background:var(--mL)!important;color:var(--rd)!important}html body .sopt.on span{color:var(--rd)!important}
html body #nx .tm span{top:42px}html body #nx .tm small{top:78px;line-height:12px;font:500 8.2px/12px "Chakra Petch",Saira,sans-serif!important;letter-spacing:.12em;padding-left:.12em;color:#e6dcff;text-shadow:none}html body #nx .dp{background:var(--mP)!important}html body #nx .dw{padding:6px 9px 6px 11px!important}
html body :is(.nxP .zcd,#nxY .r,#sbSheet .tot,#inSheet .tot){padding-bottom:14px!important}html body .nxP .zcd[style*="padding:4px"]{padding-bottom:4px!important}html body #nxY .r{padding-bottom:6px!important}
html body #nx .ck0{background:var(--mP)!important}html body #nx .nv.tg{height:48px;bottom:23px}html body #nx .nv.tg.nv{text-shadow:var(--ts)}
/* 設定：黒いパネルに線の枠と名前、その下に銀のキー */
html body :is(.nxP,#nxY,#sbSheet,#inSheet,#stSheet,#exSheet,#fxKp,.sheet) :is(.fxamt,.fxnum2){font-family:var(--mN)!important}
/* ホームの文字は一段細く（大きさと色はそのまま） */
html body #nx :is(.nxN,.dp small,#nxDue1,#nxDue1 .dd,#nxDue2,#nxDue4,#nxDue5,.d4,.fb i,.f1 b,.fk,.fk i,.f3 i,#nxK,.nv.tg,.nv.eg b){font-weight:500!important}
/* ホームの下：数字を減らして大きく（枠なし・英語の小さい見出し） */
html body #nx #nxK{white-space:nowrap;letter-spacing:.02em}html body #nx #nxPd{left:32px;width:326px;top:412px;height:52px;text-align:center;background:linear-gradient(90deg,transparent,rgba(185,140,255,.55),transparent) center bottom/100% 1px no-repeat}
html body #nx :is(#nxPd small,#nxDue1>span:first-child,#nxDue4){font:500 9px/13px var(--mN)!important;letter-spacing:.16em;color:#d9ccf5}html body #nx #nxPd small{display:block;padding-left:.16em}
html body #nx #nxPd{display:grid;grid-template-columns:84px 1fr 84px;align-items:start}html body #nx #nxPd .ps{padding-top:7px}html body #nx #nxPd .ps small{font-size:8px!important;letter-spacing:.1em;padding-left:.1em}html body #nx #nxPd .ps b{display:block;font:500 15px/20px var(--mN);color:#e9e2fb;white-space:nowrap}html body #nx #nxPd.one{display:block}html body #nx #nxPd.one .ps{display:none}html body #nx #nxPd.ov #nxPer{color:#ff7a8e;text-shadow:0 0 14px rgba(255,90,120,.5),0 0 4px #05050c}html body #nx #nxPer{font-size:29px;line-height:34px;letter-spacing:0;text-shadow:0 0 14px rgba(185,140,255,.55),0 0 4px #05050c}
html body #nx #nxDueB,html body #nx #nxDueB.od{background:none!important;border:0!important;box-shadow:none!important}html body #nx #nxDueB{left:32px;top:471px;width:154px;height:88px;padding:0!important;display:flex;flex-direction:column;justify-content:space-between;align-items:stretch;text-align:left;text-shadow:0 0 4px #05050c,0 0 9px #05050c}
html body #nx #nxDueB.od #nxDue1>span:first-child{color:#ff8593}html body #nx #nxDue1 .dd{font-size:14px;line-height:16px}html body #nx #nxDue1{align-items:center}html body #nx #nxDue2{font-size:13.5px;line-height:18px}
html body #nx #nxDue3{font-size:26px;line-height:30px;letter-spacing:0}html body #nx .d4{height:14px;color:#a78fd6}html body #nx #nxDue4{display:flex;align-items:center;gap:6px;color:#b7a9d8}html body #nx #nxDueB #nxDue4.ck{color:#ffd66b!important}html body #nx #nxDue4 i{width:6px;height:6px;border-radius:3px;background:#ffd66b;box-shadow:0 0 7px 1px rgba(255,214,107,.8)}
html body #nx #nxFw{left:208px;top:470px;width:150px}html body #nx .fu{width:150px;height:42px}html body #nx .fu+.fu{margin-top:7px}html body #nx .fu .f1 b{font:500 10px/18px var(--mN)!important;letter-spacing:.14em;color:#d9ccf5}html body #nx .fk{font-size:18px;line-height:18px}html body #nx .fk i{font-size:11px;margin-left:2px}html body #nx .fb svg{width:125px}
/* 選ぶ欄・カレンダー・確認の窓（アプリ専用） */
html body .nxP button.selbtn{display:flex!important;align-items:center;justify-content:space-between;gap:6px;width:100%;box-sizing:border-box;height:44px!important;padding:0 12px!important;margin:0;border:1.2px solid transparent!important;border-radius:10px!important;background:var(--mI)!important;color:#fff!important;font:500 16px/1 var(--mF)!important;text-align:left;box-shadow:none!important}
html body .nxP button.selbtn .sv{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.5}html body .nxP .pg button.selbtn{font-size:15px!important}html body .nxP .off button.selbtn{opacity:.5}
html body .selbtn .sch{background:#b98cff!important}html body .nxP button.selbtn:focus-visible{outline:2px solid #fff;outline-offset:2px}
html body .sheet .askt{text-align:center;font:700 17px/1.6 var(--mF);color:#fff;padding:8px 8px 14px;overflow-wrap:anywhere}html body .sheet .askt.sm{font-size:14px;color:#dcc8ff;padding:0 0 8px}
html body .sheet .slist{padding:3px}html body .sheet .slist.days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}html body .sheet .slist.days .sopt{margin:0;justify-content:center;min-height:44px}html:not(#a):not(#b) body .slist.days .sopt:not(#zz){padding:0!important}html body .slist.days .sdot{display:none}html body .slist.days .sopt:first-child:not([data-v="1"]){grid-column:1/-1}
html:not(#a):not(#b):not(#c):not(#d) body .dcell.sel{color:var(--rd)!important;-webkit-text-fill-color:var(--rd)!important}html:not(#a):not(#b):not(#c):not(#d) body .dcell.sel *{color:var(--rd)!important;-webkit-text-fill-color:var(--rd)!important}
html body #exSheet #spRows .sr button.selbtn{flex:1;min-width:0;width:auto;height:36px;display:flex;padding:0 12px!important;border-radius:11px!important;font-size:15px;color:#fff}
html body .sheet{padding-bottom:calc(20px + env(safe-area-inset-bottom))!important}
/* 数字キー：メーターのふちと同じ金属の枠の、黒いキー（マルの指定。銀のスイッチだとうるさく、無地だとシンプルすぎ） */
html:not(#a):not(#b):not(#c) body :is(#nxE .key,#fxKp .gd button:not(.ok)){background:linear-gradient(rgba(255,255,255,.13),rgba(255,255,255,.03) 46%,rgba(255,255,255,0) 47%) padding-box,linear-gradient(#262135,#100d1a 62%,#191426) padding-box,linear-gradient(180deg,#d9d6e6,#7d7692 22%,#3a3350 60%,#a79fc0) border-box!important;border:1.5px solid transparent!important;border-radius:9px!important;box-shadow:0 0 0 1.5px #030207,0 4px 8px rgba(0,0,0,.6),inset 0 -3px 5px rgba(0,0,0,.45)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 0 9px rgba(185,140,255,.55)!important;font-family:var(--mN),system-ui,sans-serif!important;font-weight:600!important;font-size:27px!important;padding:0!important;transform:none!important;filter:none!important}
html:not(#a):not(#b):not(#c) body :is(#nxE .key,#fxKp .gd button:not(.ok)):active{box-shadow:0 0 0 1.5px #030207,0 0 16px rgba(185,140,255,.8),inset 0 0 18px rgba(185,140,255,.6)!important;transform:translateY(1.5px)!important}
html:not(#a):not(#b):not(#c) body :is(#nxE .key,#fxKp .gd button:not(.ok)) svg{color:#e4d8ff!important}
html:not(#a):not(#b):not(#c) body #fxKp .gd button.cl:not(.ok){font-size:15px!important;font-family:var(--mF)!important}html:not(#a):not(#b):not(#c) body #fxKp .gd button.mv:not(.ok){font-size:16px!important}
/* 出費の画面のカテゴリと支払いのボタンも、数字キーと同じ黒いキー（マルの指定）。選ぶと紫に光る。出費／臨時収入、閉じる・まとめて・くわしく、記録・完了、ほかの画面は銀のまま（これもマルの指定） */
html:not(#a):not(#b):not(#c) body :is(#nxE .cg .chip,#nxE .mo .chip,#nxE .bar .pay .chip,#nxE .bar>button,#nxE .gf:first-child,#exSheet .ch button,#exSheet #exCar button,#exSheet .spb){background:linear-gradient(rgba(255,255,255,.13),rgba(255,255,255,.03) 46%,rgba(255,255,255,0) 47%) padding-box,linear-gradient(#262135,#100d1a 62%,#191426) padding-box,linear-gradient(180deg,#d9d6e6,#7d7692 22%,#3a3350 60%,#a79fc0) border-box!important;border:1.3px solid transparent!important;border-radius:9px!important;box-shadow:0 0 0 1.5px #030207,0 3px 6px rgba(0,0,0,.55)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:none!important;font-weight:600!important;padding-top:0!important;padding-bottom:0!important}
html:not(#a):not(#b):not(#c) body :is(#nxE .cg .chip,#nxE .mo .chip,#nxE .bar .pay .chip,#nxE .bar>button,#nxE .gf:first-child,#exSheet .ch button,#exSheet #exCar button,#exSheet .spb) svg{color:#c9b2ff!important}
html:not(#a):not(#b):not(#c) body :is(#nxE .cg .chip,#nxE .mo .chip,#nxE .bar .pay .chip,#nxE .bar>button,#nxE .gf:first-child,#exSheet .ch button,#exSheet #exCar button,#exSheet .spb).on{background:linear-gradient(rgba(255,255,255,.22),rgba(255,255,255,.05) 46%,rgba(255,255,255,0) 47%) padding-box,radial-gradient(ellipse at 50% 115%,#a56bff,#5b33a6 55%,#33205f) padding-box,linear-gradient(180deg,#fff,#cdb0ff 30%,#8a55e0 65%,#e2d0ff) border-box!important;box-shadow:0 0 0 1.5px #030207,0 0 13px rgba(165,107,255,.7)!important;font-weight:700!important}
html:not(#a):not(#b):not(#c) body :is(#nxE .cg .chip,#nxE .mo .chip,#nxE .bar .pay .chip,#nxE .bar>button,#nxE .gf:first-child,#exSheet .ch button,#exSheet #exCar button,#exSheet .spb).on svg{color:#fff!important}
html:not(#a):not(#b):not(#c) body :is(#nxE .cg .chip,#nxE .mo .chip,#nxE .bar .pay .chip,#nxE .bar>button,#nxE .gf:first-child,#exSheet .ch button,#exSheet #exCar button,#exSheet .spb):active{box-shadow:0 0 0 1.5px #030207,0 0 16px rgba(185,140,255,.8),inset 0 0 18px rgba(185,140,255,.6)!important}
/* サブスク：使ってる（チェックあり）は濃く、使ってないは薄く。期間は関係ないので、期間の切りかえは出さない */
/* 出費／臨時収入：黒いキーにまぎれないように、ここだけ丸いスライドスイッチ（マルの指定）。選んだほうが明るい色＋濃い文字。出費＝紫、臨時収入＝緑（メーターの線と同じ色） */
html:not(#a):not(#b) body #nxE .mdw,html:not(#a):not(#b) body #exSheet .mode{display:flex!important;gap:0!important;padding:3px!important;margin:3px 0;border:1.3px solid rgba(201,178,255,.42)!important;border-radius:999px!important;background:#05040b!important;box-shadow:inset 0 2px 6px rgba(0,0,0,.8)!important}html:not(#a):not(#b) body #exSheet .mode{margin:12px 0 8px!important}
html:not(#a):not(#b) body #nxE .mdw .md,html:not(#a):not(#b) body #exSheet .mode button{height:34px!important;margin:0!important;padding:0 17px!important;border:0!important;border-radius:999px!important;background:none!important;box-shadow:none!important;color:#c3bad8!important;-webkit-text-fill-color:#c3bad8!important;font:700 15px/34px var(--mF)!important;letter-spacing:.02em!important;text-shadow:none!important;transform:none!important;transition:background .18s,color .18s}html:not(#a):not(#b) body #exSheet .mode button{flex:1;height:40px!important;line-height:40px!important}
html:not(#a):not(#b) body #nxE .mdw .md.on,html:not(#a):not(#b) body #exSheet .mode button.on{background:linear-gradient(#dcc8ff,#b98cff)!important;color:#1b0d38!important;-webkit-text-fill-color:#1b0d38!important;box-shadow:0 0 12px rgba(185,140,255,.65)!important}
html:not(#a):not(#b) body #nxE .mdw .md.on[data-v="1"],html:not(#a):not(#b) body #exSheet.inc .mode button.on{background:linear-gradient(#b9f7d4,#6fe3a2)!important;color:#06281a!important;-webkit-text-fill-color:#06281a!important;box-shadow:0 0 12px rgba(111,227,162,.6)!important}
/* 閉じる・まとめて・くわしく：これも黒いキーにまぎれないように、1本の丸いバーを線で区切る形（マルの指定）。選ぶものではないので光らせない */
html:not(#a):not(#b) body #nxE #nxEn{padding:3px!important;gap:0!important;border:1.3px solid rgba(201,178,255,.42)!important;border-radius:999px!important;background:#05040b!important;box-shadow:inset 0 2px 6px rgba(0,0,0,.8)!important;overflow:hidden!important}
html:not(#a):not(#b) body #nxE #nxEn button{position:relative;height:100%!important;margin:0!important;padding:0!important;border:0!important;border-radius:999px!important;background:none!important;box-shadow:none!important;color:#dccfff!important;-webkit-text-fill-color:#dccfff!important;text-shadow:none!important;transform:none!important}html:not(#a):not(#b) body #nxE #nxEn button svg{color:#b98cff!important}
html:not(#a):not(#b) body #nxE #nxEn button+button::before{content:"";position:absolute;left:0;top:25%;height:50%;width:1px;background:rgba(201,178,255,.35)}html:not(#a):not(#b) body #nxE #nxEn button:active{background:rgba(185,140,255,.32)!important}
html body #sbSheet .per{display:none!important}
html body #sbSheet .rw input{transition:opacity .2s}html body #sbSheet .rw.off input:not(:focus){opacity:.38}
html:not(#a):not(#b) body #sbSheet .rw.use input{color:#fff!important;border:1.3px solid transparent!important;background:linear-gradient(#1a1330,#0f0b1c) padding-box,linear-gradient(180deg,#8d6fc9,#c9a8ff) border-box!important}html body #sbSheet .rw.use input:first-of-type{font-weight:600!important}html body #sbSheet :is(.hd,.rw){grid-template-columns:30px minmax(0,1fr) 66px 38px 46px!important}html body #sbSheet .rw input:first-of-type{letter-spacing:-.02em}
/* サブスク：解約したら安くなる額（小さく1つだけ。マルの指定） */
html body #sbSheet .tot{margin-bottom:6px!important}html body #sbCut p{margin:0 0 10px;padding:0 6px;text-align:right;font:500 12px/1.6 var(--mF);letter-spacing:-.01em;color:#b9b3cb}html body #sbCut b{margin:0 2px;font:600 13px var(--mN);color:#8fe8b4}html body #sbCut .ok{color:#8fe8b4}html body #sbSheet .cn{height:38px;min-width:46px;padding:0 0 3px;border:1.2px solid transparent;border-radius:10px;background:var(--mK);box-shadow:0 2px 6px rgba(0,0,0,.5);color:var(--rd);-webkit-text-fill-color:var(--rd);font:700 13px var(--mF)}html body #sbOff h4{display:flex;justify-content:space-between;align-items:baseline;margin:26px 0 4px;font:700 14px var(--mF);color:#cdb8ff}html body #sbOff h4 span+span{font:500 12px var(--mF);color:#b9b3cb}html body #sbOff h4 b{margin:0 2px;font:600 13px var(--mN);color:#8fe8b4}html body #sbOff .ow{display:flex;align-items:center;gap:8px;padding:10px 0;border-top:1px solid rgba(185,140,255,.16)}html body #sbOff .ow div{flex:1;min-width:0}html body #sbOff .ow b{display:block;font:600 14px/1.4 var(--mF);color:#d9d3e6;overflow-wrap:anywhere}html body #sbOff .ow span{font:500 12px var(--mF);color:#b9b3cb}
/* 「消す」ボタンは赤で読みやすく */
html:not(#a):not(#b):not(#c) body .nxP .zq button.zd{background:linear-gradient(#d2405c,#8f1c34)!important;color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:none!important;border:0!important}
html body #nxY .yall{display:block;width:100%;height:46px;margin:8px auto 4px;border-radius:14px;border:1px solid rgba(255,154,168,.6);background:rgba(255,120,140,.12);color:#ffc4cc!important;font-size:15px;font-weight:700}
html body :is(.nxP,#nxY,#sbSheet,#inSheet,#stSheet,#exSheet) button:active{filter:brightness(1.25)}`;document.head.appendChild(c);}
// 設定のスイッチにつけるアイコン
{const I={In:'<circle cx="9" cy="8" r="3.500"/><path d="M3 19c0-3.300 2.700-5.500 6-5.500s6 2.200 6 5.500M16 5a3.500 3.500 0 0 1 0 6.500M17.500 14c2.200.7 3.500 2.500 3.500 5"/>',Fx:'<rect x="4" y="5" width="16" height="15" rx="2.500"/><path d="M4 10h16M8.500 3v4M15.500 3v4M8 14h4"/>',Sv:'<path d="M5.500 3.500l6.500 9 6.500-9M12 12.500v8.500M6.500 13.500h11M6.500 17.300h11"/>',Nt:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20.500h4"/>',Ps:'<rect x="6" y="4" width="12" height="17" rx="2.500"/><path d="M9.500 9h5M9.500 13h5M9.500 17h3"/>',Sp:'<path d="M4 9l1.500-5h13L20 9M5 11v9h14v-9M4 9a2.700 2.700 0 0 0 5.300 0 2.700 2.700 0 0 0 5.400 0A2.700 2.700 0 0 0 20 9M10 20v-5h4v5"/>',Rv:'<path d="M4 20h16M7 16v-5M12 16V6M17 16v-8"/>',B:'<path d="M4 9h16v4H4zM5.500 13v7h13v-7M12 9v11M12 9c-5 0-5-5-2.500-5S12 9 12 9c0 0 0-5 2.500-5S17 9 12 9"/>',G:'<path d="M5 20V5.500A1.500 1.500 0 0 1 6.500 4h6A1.500 1.500 0 0 1 14 5.500V20M4 20h11M7.500 7.500h4v3h-4zM14 12h2v5a1.500 1.500 0 0 0 3 0V9l-3-3"/>',S:'<path d="M5 5h14v11h-8l-4 4v-4H5zM9 10.500h.01M12 10.500h.01M15 10.500h.01"/>',A:'<circle cx="12" cy="8" r="3.700"/><path d="M5 20c0-3.900 3-6 7-6s7 2.100 7 6"/>'};
I.Ml='<rect x="3.500" y="5.500" width="17" height="13" rx="2"/><path d="M4 7.500l8 6 8-6"/>';I.Sb='<path d="M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4"/>';I.Ct='<path d="M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v5H4zM14 15h6v5h-6z"/>';I.Pm='<rect x="3" y="6" width="18" height="13" rx="2.500"/><path d="M3 10.500h18M7 15h4"/>';for(const k in I){const h=document.querySelector('#stAcc'+k+'>.ah');if(h)h.insertAdjacentHTML('afterbegin',ic(I[k],19));}}
})();
