// こあまる家：立ち上げの演出。ページを開いてすぐ、夜の街と車を出す（読み込み画面のかわり）
(function(){
const css=document.createElement('style');css.textContent=`#nxS{position:fixed;inset:0;overflow:hidden;background:#05050c;color:#fff;z-index:2147483647;transition:opacity .35s;font-family:"Murecho","Noto Sans JP",-apple-system,"Hiragino Sans",sans-serif}#nxS.out{opacity:0;pointer-events:none}
.nxCity{position:absolute;left:0;right:0;bottom:0;top:0;background:url(sky.svg) center top/100% auto no-repeat,#070711}
.nxCity .ss{position:absolute;left:84%;top:2.2%;width:78px;height:1.5px;border-radius:1px;background:linear-gradient(90deg,#fff,rgba(200,210,255,0));opacity:0;transform:rotate(-7deg);animation:nxSs 17s 5s linear infinite}@keyframes nxSs{0%{opacity:0;transform:rotate(-7deg) translateX(0)}.6%{opacity:1}4%{opacity:0;transform:rotate(-7deg) translateX(-300px)}100%{opacity:0;transform:rotate(-7deg) translateX(-300px)}}@media(prefers-reduced-motion:reduce){.nxCity .ss{display:none}}
.nxCity::before{content:"";position:absolute;inset:0 0 var(--lift,0px);background:url(night.svg) center bottom/100% auto no-repeat}
@media(min-aspect-ratio:1/2){.nxCity::before{background:linear-gradient(rgba(5,5,12,0) 52%,rgba(5,5,12,.8) calc(100% - 54vw),rgba(5,5,12,.8) calc(100% - 36vw),rgba(5,5,12,0) calc(100% - 30vw)),url(night.svg) center bottom/100% auto no-repeat}}
.nxCity::after{content:"";position:absolute;left:0;right:0;bottom:0;height:calc(var(--lift,0px) + 1px);background:#040308}
.nxSt{position:absolute;left:50%;top:0;width:390px;transform-origin:0 0}
#nxS canvas{position:absolute;left:0;width:390px;height:620px}
#nxS img{position:absolute;left:147px;width:96px;height:auto;opacity:0;filter:drop-shadow(0 0 14px rgba(185,140,255,.55))}`;document.head.appendChild(css);
const safe=document.createElement('div');safe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)';document.body.appendChild(safe);
// 画面の大きさからの位置決め（ホームと立ち上げで同じものを使う）
window.nxL=function(){
  const w=innerWidth,h=innerHeight,cs=getComputedStyle(safe),st=parseFloat(cs.paddingTop)||0,sb=parseFloat(cs.paddingBottom)||0;
  const s=Math.min(w/390,h/700),H=h/s,lift=Math.max(0,sb/s+8-26),a=st/s+8,b=H-125-lift-554;
  return {s,top:Math.max(a-10,b<a?b:a+(b-a)*.2),lift,w,h,H,st,sb};
};
const CAR = (() => {
  const cr=(a,b,c,d,t)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
  const dense=(S,n)=>{const o=[];for(let i=0;i<S.length-1;i++)for(let k=0;k<n;k++){const p=[S[Math.max(0,i-1)],S[i],S[i+1],S[Math.min(S.length-1,i+2)]];o.push(S[i].map((_,j)=>cr(p[0][j],p[1][j],p[2][j],p[3][j],k/n)));}o.push(S[S.length-1]);return o;};
  // x, 半幅, 下端, 肩の高さ, 上面の高さ
  const B=dense([[2.13,0.5,0.22,0.482,0.569],[2.08,0.66,0.18,0.524,0.608],[1.94,0.78,0.16,0.61,0.702],[1.66,0.855,0.16,0.723,0.82],[1.25,0.885,0.16,0.792,0.901],[0.75,0.85,0.16,0.785,0.925],[0,0.83,0.16,0.786,0.94],[-0.65,0.855,0.16,0.825,0.96],[-1.22,0.905,0.16,0.858,0.978],[-1.72,0.86,0.2,0.9,1.022],[-1.98,0.785,0.26,0.859,1.005],[-2.1,0.69,0.32,0.764,0.955]],7);
  const C=dense([[0.67,0.62,0.89,0.585,0.94],[0.45,0.652,0.897,0.591,1.079],[0.2,0.681,0.904,0.583,1.237],[-0.1,0.7,0.914,0.545,1.33],[-0.45,0.705,0.924,0.526,1.331],[-0.8,0.696,0.935,0.508,1.291],[-1.1,0.666,0.944,0.495,1.214],[-1.4,0.618,0.953,0.479,1.119],[-1.62,0.575,0.96,0.465,1.06]],9);
  const half=(h,n)=>{const d=dense(h,n);return [...d,...d.slice(0,-1).reverse().map(([y,z])=>[-y,z])];};
  const bs=B.map(([x,w,l,s,d])=>half([[w*.80,l],[w*.95,l+.03],[w*.995,l+(s-l)*.4],[w,s-.09],[w*.955,s-.005],[w*.80,d-.025],[w*.42,d+.012],[0,d+.025]],4).map(([y,z])=>[x,y,z]));
  const cs=C.map(([x,w,l,t,h])=>half([[w,l-.05],[w*.62+t*.38,l+(h-l)*.45],[t*1.02,h-.055],[t*.86,h-.004],[t*.45,h+.016],[0,h+.02]],5).map(([y,z])=>[x,y,z]));
  const V=[],I=[];
  const grid=(S,id)=>{const n=S.length,m=S[0].length,b=V.length/9;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=S[Math.max(0,i-1)][j],c=S[Math.min(n-1,i+1)][j],d=S[i][Math.max(0,j-1)],e=S[i][Math.min(m-1,j+1)];const u=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],v=[e[0]-d[0],e[1]-d[1],e[2]-d[2]];let k=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...k)||1;k=k.map(q=>q/l);const p=S[i][j];if(k[1]*p[1]+k[2]*(p[2]-.45)<0)k=k.map(q=>-q);V.push(...p,...k,id,i/(n-1),j/(m-1));if(i<n-1&&j<m-1){const o=b+i*m+j;I.push(o,o+m,o+1,o+1,o+m,o+m+1);}}};
  const cap=(sec,nx)=>{const b=V.length/9,cz=sec.reduce((a,p)=>a+p[2],0)/sec.length;V.push(sec[0][0]+nx*.03,0,cz,nx,0,.05,0,nx>0?0:1,.5);sec.forEach(p=>V.push(...p,nx*.9,p[1]*.35,(p[2]-cz)*.9,0,nx>0?0:1,.5));for(let i=1;i<=sec.length;i++)I.push(b,b+i,i<sec.length?b+i+1:b+1);};
  grid(bs,0);cap(bs[0],1);cap(bs[bs.length-1],-1);grid(cs,1);
  for(const x of [1.31,-1.25])for(const sd of [1,-1]){const y=sd*(x>0?.865:.878),N=40;
    const ring=(r,yy,n,id=2)=>{const b=V.length/9;for(let i=0;i<=N;i++){const t=i/N*Math.PI*2;V.push(x+Math.cos(t)*r,yy,.335+Math.sin(t)*r,n[0]?Math.cos(t):0,n[1]*sd,n[0]?Math.sin(t):0,id,r,t);}return b;};
    const join=(a,b)=>{for(let i=0;i<N;i++)I.push(a+i,b+i,a+i+1,a+i+1,b+i,b+i+1);};
    join(ring(.335,y-sd*.24,[1,0]),ring(.335,y-sd*.03,[1,0]));join(ring(.335,y-sd*.03,[0,1]),ring(.30,y,[0,1]));join(ring(.30,y,[0,1]),ring(.262,y-sd*.004,[0,1]));
    const b=V.length/9;V.push(x,y-sd*.03,.335,0,sd,0,3,0,0);const r=ring(.264,y-sd*.006,[0,1],3);for(let i=0;i<N;i++)I.push(b,r+i,r+i+1);}
  const VS=`attribute vec3 p,n;attribute vec3 k;uniform vec4 cam;uniform vec4 scr;uniform vec2 yw;uniform vec3 pos;varying vec3 vp,vn,vk,vw;
void main(){vp=p;vk=k;vec3 w=vec3(p.x*yw.x-p.y*yw.y,p.x*yw.y+p.y*yw.x,p.z)*pos.z+vec3(pos.xy,0.);vn=vec3(n.x*yw.x-n.y*yw.y,n.x*yw.y+n.y*yw.x,n.z);vw=w;
float d=w.y*cam.x-w.z*cam.y,u=w.y*cam.y+w.z*cam.x,q=1.+d*cam.w,sx=scr.x+w.x*cam.z/q,sy=scr.y-u*cam.z/q;gl_Position=vec4((sx/scr.z*2.-1.)*q,(1.-sy/scr.w*2.)*q,d*.06*q,q);}`;
  const FS=`precision highp float;varying vec3 vp,vn,vk,vw;uniform vec4 cam;uniform vec4 m;uniform vec2 yw;
float S(float a,float b,float x){return smoothstep(a,b,x);}
float box(float v,float a,float b,float e){return S(a-e,a+e,v)*(1.-S(b-e,b+e,v));}
vec3 env(vec3 r){vec3 c=vec3(.012,.012,.02)+vec3(.03,.028,.045)*max(r.z,0.);
 c+=vec3(1.25,1.22,1.32)*box(r.z,.80,.93,.03)*box(r.x,-.62,.62,.12);
 c+=vec3(.62,.62,.72)*box(r.z,.34,.44,.035)*S(.0,.5,-r.y);
 c+=vec3(.36,.52,.80)*box(r.x,-.98,-.72,.07)*box(r.z,-.05,.62,.12);
 c+=vec3(.22,.40,.62)*box(r.x,.78,.98,.07)*box(r.z,.0,.55,.12);
 c+=vec3(.20,.12,.34)*S(-.1,-.7,r.z);return c;}
void main(){vec3 n=normalize(vn);vec3 e=normalize(vec3(0.,-cam.x,cam.y));float id=floor(vk.x+.5);
 if(!gl_FrontFacing==false){} if(dot(n,e)<0.){ if(id<1.5){gl_FragColor=vec4(.004,.004,.006,1.);return;} n=-n; }
 vec3 r=reflect(-e,n);float f=pow(1.-max(dot(n,e),0.),4.);float ay=abs(vp.y);vec3 c;
 if(id<.5){ float wa=min(length(vp.xz-vec2(1.31,.335)),length(vp.xz-vec2(-1.25,.335)));if(wa<.385&&ay>.50)discard;
  vec3 base=vec3(.045,.44,.90);c=base*(.30+.95*max(n.z,0.)+.35*max(-n.y,0.))+env(r)*(.62+.40*f);
  c*=mix(.25,1.,S(.385,.405,wa)+step(ay,.50));
  float side=step(.74,ay)*step(.27,vp.z);c*=1.-.85*side*(1.-S(.004,.012,abs(vp.x-.62-.10*(vp.z-.5))))*step(vp.z,.80);c*=1.-.85*side*(1.-S(.004,.012,abs(vp.x+.62+.25*(vp.z-.5))))*step(vp.z,.84);
  float vent=box(vp.x-.65*(vp.z-.5),.835,.875,.008)*box(vp.z,.30,.64,.01)*step(.74,ay);c=mix(c,vec3(.006),vent);c+=vec3(.25,.35,.5)*box(vp.x-.65*(vp.z-.5),.835,.845,.005)*box(vp.z,.30,.64,.01)*step(.74,ay);
  float crease=step(.76,ay)*box(vp.x,-1.55,.80,.05)*(1.-S(.004,.014,abs(vp.z-(.60+.10*(.80-vp.x)/2.35))));c*=1.-.45*crease;c+=vec3(.12,.2,.3)*step(.76,ay)*box(vp.x,-1.55,.80,.05)*(1.-S(.004,.012,abs(vp.z-(.615+.10*(.80-vp.x)/2.35))));
  float hood=step(.75,vp.x)*step(vp.x,1.98)*step(.60,n.z);c*=1.-.7*hood*(1.-S(.004,.012,abs(ay-.66-.05*(2.-vp.x))));
  float sill=1.-S(.285,.30,vp.z);c=mix(c,vec3(.008)+env(r)*.06,sill);
  if(vp.x>1.95){float g=(1.-S(.60-.35*abs(vp.z-.31),.62-.35*abs(vp.z-.31),ay))*box(vp.z,.19,.45,.008);float mesh=.5+.5*sin(ay*90.)*sin(vp.z*90.);float g2=box(ay,.68,.79,.012)*box(vp.z,.24,.47,.01)*step(.0,(vp.z-.24)-(ay-.68)*.6);c=mix(c,vec3(.006)+vec3(.035)*mesh*g,max(g,g2));}
  if(vp.x>1.55){float zc=.565+.15*(ay-.45);float h=box(ay,.47,.81,.012)*(1.-S(.036,.044,abs(vp.z-zc)));float core=box(ay,.50,.79,.01)*(1.-S(.008,.016,abs(vp.z-zc+.012)));c=mix(c,vec3(.03)+env(r)*.2,h);c+=vec3(1.35,1.28,1.6)*(h*.35*m.x+core*(.10+2.2*m.x));}
  if(vp.x<-1.90){float b2=1.-S(.43,.45,vp.z);c=mix(c,vec3(.008),b2*step(vp.x,-2.0));float t=box(vp.z,.75,.82,.006)*box(ay,.30,.82,.012);float t2=0.;float in2=box(vp.z,.772,.796,.005)*box(ay,.34,.79,.01)+box(vp.z,.75,.82,.004)*box(ay,.74,.78,.006);float ex=length(vec2(ay-.52,vp.z-.30));c=mix(c,vec3(.55,.56,.6)*(.4+.6*env(r).x),(1.-S(.065,.075,ex))*S(.04,.05,ex));c=mix(c,vec3(.0),1.-S(.04,.05,ex));c=mix(c,vec3(.05,0.,.004),t);c+=vec3(1.6,.06,.12)*(t*.12+in2*(.75+.5*m.x)+t2);}
 } else if(id<1.5){ float u=vk.y,v=min(vk.z,1.-vk.z)*2.;float up=S(.50,.53,v);
  float front=box(u,.075,.335,.008)*box(v,.46,1.1,.02),rear=box(u,.70,.93,.008)*box(v,.50,1.1,.02);
  float win=box(u,.15,.84,.006)*box(v,.05,.40,.012)*S(0.,.02,u-.12-.55*max(0.,v-.02)*.55)*(1.-S(-.02,.0,u-.90+.50*v*.6));
  float gl=max(max(front,rear),win);c=vec3(.045,.44,.90)*(.30+.95*max(n.z,0.)+.35*max(-n.y,0.))+env(r)*(.62+.40*f);vec3 gg=vec3(.004,.004,.008)+env(r)*(.16+.8*f);c=mix(c,gg,gl);
 } else if(id<2.5){ c=vec3(.010)+vec3(.03)*pow(max(dot(n,normalize(vec3(-.3,-.6,.7))),0.),3.);if(vk.y>.262&&vk.y<.30)c+=vec3(.02);
 } else { vec2 q=vec2(vp.x-(vp.x>0.?1.31:-1.25),vp.z-.335);float rr=length(q),a=atan(q.y,q.x)+m.y;float sp=abs(fract(a/6.28318*10.)-.5)*2.;float w=.20+.20*S(.05,.25,rr)*0.;float spk=S(.72,.80,sp+.06*S(.10,.25,rr));float rim=S(.232,.240,rr),hub=1.-S(.045,.052,rr);float met=max(max(spk,rim),hub),dsc=box(rr,.07,.19,.006);c=mix(vec3(.008)+vec3(.30,.08,.06)*box(rr,.10,.17,.01)*step(.3,q.y),vec3(.02)+vec3(.09,.09,.11)*S(.02,.26,q.y)+vec3(.12)*rim,met);}
 c=c/(1.+c*.35);c=pow(c,vec3(.80));gl_FragColor=vec4(c*m.w,m.w);}`;
  let G=null;
  const init=()=>{if(G!==null)return G;try{const cv=document.createElement('canvas');cv.width=780;cv.height=1240;const g=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:false});if(!g)return G=false;const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(o));return o;};const P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,VS));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),g.STATIC_DRAW);['p','n','k'].forEach((a,i)=>{const l=g.getAttribLocation(P,a);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,3,g.FLOAT,false,36,i*12);});g.enable(g.DEPTH_TEST);const U={};['cam','scr','yw','pos','m'].forEach(u=>U[u]=g.getUniformLocation(P,u));return G={cv,g,U};}catch(err){if(typeof console!=='undefined')console.warn(err);return G=false;}};
  // カメラ：pitch=見下ろす角度, cx,cy=画面の位置, s=大きさ
  const view=(cam)=>{const cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch);return (p)=>{const d=p[1]*cp-p[2]*sp,u=p[1]*sp+p[2]*cp,k=cam.s/(1+d*(cam.persp||0));return [cam.cx+p[0]*k,cam.cy-u*k,d];};};
  function draw(c2,cam,yaw,pos,o){
    const VW=view(cam),c=Math.cos(yaw),s=Math.sin(yaw),z=o.scale||1,al=o.alpha==null?1:o.alpha,L=o.light||0;
    const W=p=>[pos[0]+(p[0]*c-p[1]*s)*z,pos[1]+(p[0]*s+p[1]*c)*z,p[2]*z];
    c2.save();c2.globalAlpha=al;for(let k=6;k>0;k--){c2.beginPath();for(let i=0;i<=32;i++){const a=i/32*Math.PI*2,q=VW(W([Math.cos(a)*(1.95+k*.09),Math.sin(a)*(.80+k*.07),0]));i?c2.lineTo(q[0],q[1]):c2.moveTo(q[0],q[1]);}c2.fillStyle='rgba(0,0,0,.34)';c2.fill();}c2.restore();
    const r=init();if(r){const {g,U,cv}=r;g.viewport(0,0,780,1240);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.uniform4f(U.cam,Math.cos(cam.pitch),Math.sin(cam.pitch),cam.s,cam.persp||0);g.uniform4f(U.scr,cam.cx,cam.cy,390,620);g.uniform2f(U.yw,c,s);g.uniform3f(U.pos,pos[0],pos[1],z);g.uniform4f(U.m,L,o.wheel||0,0,1);g.drawElements(g.TRIANGLES,I.length,g.UNSIGNED_SHORT,0);c2.save();c2.globalAlpha=al;{const q=VW(W([0,0,.6])),r=2.7*cam.s*z,x=Math.max(0,Math.floor(q[0]-r)),y=Math.max(0,Math.floor(q[1]-r)),x2=Math.min(390,Math.ceil(q[0]+r)),y2=Math.min(620,Math.ceil(q[1]+r));if(x2>x&&y2>y)c2.drawImage(cv,x*2,y*2,(x2-x)*2,(y2-y)*2,x,y,x2-x,y2-y);}c2.restore();}
    const glow=(p,nr,rad,c0,c1,c9,pw)=>{const n=[nr[0]*c-nr[1]*s,nr[0]*s+nr[1]*c,nr[2]],f=-n[1]*Math.cos(cam.pitch)+n[2]*Math.sin(cam.pitch);if(f<=0||pw<=0)return;const a=VW(W(p)),R=rad*cam.s*z*(.35+f*.65),gr=c2.createRadialGradient(a[0],a[1],0,a[0],a[1],R);gr.addColorStop(0,c0);gr.addColorStop(.18,c1);gr.addColorStop(1,c9);c2.save();c2.globalAlpha=al*pw*Math.min(1,f*2.2);c2.globalCompositeOperation='lighter';c2.fillStyle=gr;c2.fillRect(a[0]-R,a[1]-R,R*2,R*2);c2.restore();};
    for(const y of [1,-1]){glow([1.96,y*.66,.60],[.95,y*.25,.12],1.0,'rgba(255,255,255,.9)','rgba(205,180,255,.22)','rgba(150,100,255,0)',L);glow([-2.12,y*.60,.78],[-.98,y*.1,.1],.75,'rgba(255,90,110,.55)','rgba(255,30,60,.20)','rgba(255,0,40,0)',.8);}
  }
  return {draw,view};
})();
const ez=t=>t<0?0:t>1?1:t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, cl=t=>Math.max(0,Math.min(1,t));
// 案2：円を描いて走ったあとがメーターになる
function sceneDrift(g,t){
  // 針：0 → 10 まで振り切って → ホームと同じ場所（window.__nxF）で止まる。そのままホームに変わる
  const dim=cl((t-2.6)/.5), bk=cl((t-3.45)/.25), x=t<4.55?ez((t-3.7)/.8):1-(1-(window.__nxF||0))*ez((t-4.6)/.8), low=t>4.6&&window.__nxLow, rgb=low?'255,107,107':'185,140,255', lit=f=>bk>0&&x>.004&&f<=x+.0001;
  g.clearRect(0,0,390,620);
  const p=ez(t/2.5), up=ez((t-2.35)/.9), pit=.78+(Math.PI/2-.78)*up, cam={pitch:pit,cx:195,cy:330-126*up,s:43-12.4*up,persp:.02*(1-up)},V=CAR.view(cam),R=3.4;
  const A=f=>(-135-270*f)*Math.PI/180, pt=(a,r)=>V([Math.cos(a)*r,Math.sin(a)*r,0]);
  const path=(r,f0,f1,col,w)=>{if(f1<=f0)return;g.beginPath();for(let i=0;i<=100;i++){const q=pt(A(f0+(f1-f0)*i/100),r);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]);}g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.stroke();};
  if(dim>0){g.globalAlpha=dim;path(R+.16,0,1,'#4a465a',2);g.globalAlpha=1;}
  if(dim<1){g.globalAlpha=1-dim;path(R+.16,0,p,'#b98cff',5);g.globalAlpha=1;}
  if(bk>0&&x>.004){const c=V([0,0,0]),r=R*cam.s-4,a0=135*Math.PI/180,a1=a0+270*x*Math.PI/180,gr=g.createRadialGradient(c[0],c[1],r*.58,c[0],c[1],r);gr.addColorStop(0,`rgba(${rgb},0)`);gr.addColorStop(1,`rgba(${rgb},.42)`);g.beginPath();g.moveTo(c[0],c[1]);g.arc(c[0],c[1],r,a0,a1);g.closePath();g.fillStyle=gr;g.fill();path(R+.16,0,x,low?'#ff6b6b':'#b98cff',5);}
  g.globalAlpha=.55*(1-up);path(R-.30,0,p,'#8d6fc0',3);g.globalAlpha=1;
  if(dim<1){g.globalAlpha=1-dim;path(R-.16,0,Math.min(p,.2),'#ff4a4a',5);g.globalAlpha=1;}
  for(let i=0;i<=50;i++){const f=i/50;if(f>p+.001)break;const m=i%5===0,a=A(f),q=pt(a,R),e=pt(a,R-(m?.38:.17)),fl=1-cl((p-f)/.12)*(1-up*0);g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(e[0],e[1]);g.strokeStyle=i<=10?(m?'#ff7a7a':'#a35a5a'):(m?'#fff':'#8d8d94');g.lineWidth=(m?3:1.5)+fl*1.5;g.stroke();if(dim>0&&!lit(f)){g.globalAlpha=dim;g.strokeStyle='#686474';g.stroke();g.globalAlpha=1;}
    if(m){const q2=pt(a,R-.70);g.globalAlpha=up;g.fillStyle=dim>.5&&!lit(f)?'#a5a2b2':i<=10?'#ff8a8a':'#f2f2f5';g.font='600 15px Saira, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(i/5,q2[0],q2[1]+1);g.globalAlpha=1;}}
  // 車：走り終えたら外へ走り去る
  const out=cl((t-2.35)/.55);if(out<1){const a=A(p),tan=a-Math.PI/2,dr=.42*Math.sin(Math.PI*cl(t/2.5)),o2=out*out*5.5;CAR.draw(g,cam,tan-dr,[Math.cos(a)*R+Math.cos(tan)*o2,Math.sin(a)*R+Math.sin(tan)*o2],{scale:.64,light:.75,wheel:t*14,alpha:cl(t/.25)*(1-cl((out-.55)/.45))});}
  if(bk>0){const a=pt(A(x),R-1.11),b=pt(A(x),R+.23);for(const [c,w] of [['#07060d',10],['#fff',4]]){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.globalAlpha=bk;g.stroke();}g.globalAlpha=1;}
  return cl((t-2.95)/.35)*(1-cl((t-3.45)/.3));
}
const still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const s=document.createElement('div');s.id='nxS';s.setAttribute('aria-label','こあまる家');
s.innerHTML='<div class="nxCity"></div><div class="nxSt"><canvas width="780" height="1240" aria-hidden="true"></canvas><svg width="390" height="560" viewBox="0 0 390 560" aria-hidden="true" style="position:absolute;left:0;opacity:0"></svg><img src="logo-mark.webp" alt="" width="280" height="358"></div>';
document.body.appendChild(s);
const cv=s.querySelector('canvas'),lg=s.querySelector('img'),sv=s.querySelector('svg'),g=cv.getContext('2d');
const place=()=>{const L=window.nxL(),my=L.top+116;s.querySelector('.nxSt').style.transform=`translate(${-195*L.s}px,0) scale(${L.s})`;s.querySelector('.nxCity').style.setProperty('--lift',L.lift*L.s+'px');cv.style.top=(my-204)+'px';sv.style.top=L.top+'px';lg.style.top=(my-65)+'px';};
place();addEventListener('resize',place);
let hold=0,done=false,last=null,t=0,raf,loaded=false;
const boot=()=>{loaded=true;};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',boot):boot();
const gate=()=>{const a=document.getElementById('authGate');return a&&a.classList.contains('on');};
const end=()=>{if(done||!loaded)return;done=true;cancelAnimationFrame(raf);removeEventListener('resize',place);s.classList.add('out');setTimeout(()=>s.remove(),380);};
s.onclick=end;
// 円ができたら、ホームと同じメーター（night.js の __nxDial）に入れかえて、3本の針をいっしょに動かす
const draw=q=>{let o=cl((q-2.95)/.35)*(1-cl((q-3.45)/.3)),m=window.__nxDial?cl((q-3.05)/.3):0;
  if(m>0)try{sv.innerHTML=window.__nxDial(ez((q-3.7)/.8),ez((q-4.6)/.8));}catch(_){m=0;}
  sv.style.opacity=m;cv.style.opacity=1-m;if(m<1){g.setTransform(2,0,0,2,0,0);try{sceneDrift(g,q);}catch(_){}}lg.style.opacity=o;lg.style.transform=`scale(${(.82+.18*o*(2-o)).toFixed(3)})`;};
if(still){draw(3.4);const w=()=>loaded?setTimeout(end,900):setTimeout(w,100);w();return;}
draw(.3);                                                  // まず、スタート位置の車を出しておく
const f=n=>{if(done)return;if(last==null)last=n;let d=Math.min(.05,(n-last)/1000);last=n;
  if(!loaded){raf=requestAnimationFrame(f);return;}         // アプリの準備ができたら走り出す（途中でカクつかないように）
  if(t<.3)t=.3;
  if(t>=3.4&&!gate()&&(hold<.5||(!window.__nxReady&&hold<4.8))){hold+=d;d=0;} // ロゴを少し見せる。データが読めるまではロゴのまま待つ
  t+=d;if(gate()&&t>3.4){end();return;}
  draw(t);if(t>=5.55){end();return;}raf=requestAnimationFrame(f);};
raf=requestAnimationFrame(f);
setTimeout(()=>{loaded=true;},12000);setTimeout(()=>{loaded=true;end();},22000);
})();
