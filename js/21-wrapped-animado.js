// Offly Wrapped em tela cheia (avança sozinho, fundos animados) e card para Stories em estilo pôster
(()=>{
const calmo=matchMedia("(prefers-reduced-motion: reduce)").matches,fraco=(navigator.hardwareConcurrency||8)<=4,DUR=6500,TAU=Math.PI*2;
const lerp=(a,b,k)=>a+(b-a)*k,lim=x=>Math.max(0,Math.min(1,x)),suave=k=>1-(1-lim(k))**3,sorte=i=>{const x=Math.sin(i*127.1+3.7)*43758.5;return x-Math.floor(x)};
const VERDES=["#86ffbd","#35c977","#1f8a52"];
// ---------- cubos ----------
const face=(g,cor,...p)=>{g.fillStyle=g.strokeStyle=cor;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fill();g.lineWidth=.6;g.stroke()};
const cubo=(g,x,y,l,c=VERDES)=>{const a=l*.866,b=l/2;face(g,c[0],[x,y-l],[x+a,y-b],[x,y],[x-a,y-b]);face(g,c[1],[x-a,y-b],[x,y],[x,y+l],[x-a,y+b]);face(g,c[2],[x+a,y-b],[x,y],[x,y+l],[x+a,y+b])};
// divide n cubos em torres que crescem; todos os cubos ficam visíveis
function torres(n){n=Math.max(1,Math.round(n));const k=n<3?n:Math.min(6,Math.round(Math.sqrt(n*1.35))),h=[...Array(k)].map((_,i)=>Math.max(1,Math.round(n/k+i-(k-1)/2)));
for(let d=n-h.reduce((a,b)=>a+b,0),i=d>0?k-1:0;d;){if(h[i]+Math.sign(d)<1){i++;continue}h[i]+=Math.sign(d);d-=Math.sign(d);i=d>0?(i-1+k)%k:(i+1)%k}return h.sort((a,b)=>a-b)}
// escada dentro da caixa x,y,w,h; prog de 0 a 1 mostra os cubos caindo no lugar
function escada(g,n,x,y,w,h,c,prog=1,dir=false){const T=torres(n),k=T.length,H=T[k-1],l=Math.min(w/(.866*(k+1)),h/(H+1+(k-1)/2)),a=l*.866,x0=x+(w-a*(k+1))*(dir?1:.5)+a,y0=y+h-l,tot=T.reduce((p,q)=>p+q,0);
let v=0;const ordem=T.map(t=>{const r=v;v+=t;return r});
for(let i=k-1;i>=0;i--)for(let j=0;j<T[i];j++){const q=suave((prog*(tot+6)-(ordem[i]+j))/6);if(q<=0)continue;g.globalAlpha=q;cubo(g,x0+i*a,y0-i*l/2-j*l-(1-q)*l*3,l*.93,c);g.globalAlpha=1}}
// ---------- fundos animados: um por tela ----------
const CENAS={
cubos(g,w,h,t){for(let i=0;i<16;i++){const p=.35+sorte(i)*.65,l=w*.075*p,y=h*1.1-((sorte(i+40)+t*.035*p)%1)*h*1.25;g.globalAlpha=.16+p*.5;cubo(g,sorte(i+80)*w+Math.sin(t*.5+i)*10,y,l)}g.globalAlpha=1},
relogio(g,w,h,t){const x=w*.72,y=h*.3,r=w*.62;g.lineCap="round";for(let i=0;i<60;i++){const a=i/60*TAU-TAU/4,on=((60-i)/60+t*.06)%1;g.strokeStyle="#4dfa9a";g.globalAlpha=.1+.6*(1-on)**3;g.lineWidth=i%5?2:5;g.beginPath();g.moveTo(x+Math.cos(a)*r*.86,y+Math.sin(a)*r*.86);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);g.stroke()}
g.globalAlpha=.35;g.lineWidth=4;[[-t*.38,.72],[-t*.032-1,.46]].forEach(([a,k])=>{g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r*k,y+Math.sin(a)*r*k);g.stroke()});g.globalAlpha=1},
ondas(g,w,h,t){for(let i=0;i<9;i++){g.strokeStyle=i%3?"#a78bfa":"#4dfa9a";g.globalAlpha=.12+i*.045;g.lineWidth=2+i*.5;g.beginPath();for(let x=-10;x<=w+10;x+=10){const y=h*(.2+i*.075)+Math.sin(x/w*4+t*.7+i*.45)*h*.055+Math.sin(x/w*9-t*.4+i)*h*.018;x<0?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()}g.globalAlpha=1},
raios(g,w,h,t){const x=w*.5,y=h*1.02,r=h*1.3;for(let i=0;i<14;i++){const a=i/14*TAU+t*.07;g.globalAlpha=.1+.05*Math.sin(t+i);g.fillStyle=i%2?"#fb923c":"#f472b6";g.beginPath();g.moveTo(x,y);g.arc(x,y,r,a,a+TAU/28);g.fill()}g.globalAlpha=1},
colinas(g,w,h,t){const sobe=suave(t/2.4),sx=w*.7,sy=lerp(h*.75,h*.27,sobe),R=w*.17,r=g.createRadialGradient(sx,sy,0,sx,sy,R*3.4);r.addColorStop(0,"#fde68acc");r.addColorStop(.3,"#fbbf2455");r.addColorStop(1,"#fbbf2400");g.fillStyle=r;g.fillRect(0,0,w,h);g.fillStyle="#fef3c7";g.beginPath();g.arc(sx,sy,R,0,TAU);g.fill();
[["#0e5a5a",.6,.05,3,6],["#0b4034",.7,.045,4,12],["#082a20",.81,.035,5,20]].forEach(([c,y,a,f,v],i)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+8;x+=8)g.lineTo(x,h*y+Math.sin((x+t*v)/w*f+i*2)*h*a+Math.sin((x+t*v)/w*f*2.3+i)*h*a*.35);g.lineTo(w+8,h);g.fill()})},
foco(g,w,h,t){const x=w*.5,y=h*.32;for(let i=0;i<7;i++){const k=(i/7+t*.09)%1;g.globalAlpha=(1-k)*.55;g.strokeStyle="#818cf8";g.lineWidth=2+k*7;g.beginPath();g.arc(x,y,w*.05+k*w*.85,0,TAU);g.stroke()}g.globalAlpha=1;g.fillStyle="#4dfa9a";g.shadowColor="#4dfa9a";g.shadowBlur=40;g.beginPath();g.arc(x,y,w*.045*(1+.12*Math.sin(t*2.2)),0,TAU);g.fill();g.shadowBlur=0},
festa(g,w,h,t){for(let i=0;i<46;i++){const p=.4+sorte(i)*.6,y=((sorte(i+9)+t*.07*p)%1.1-.05)*h,x=sorte(i+30)*w+Math.sin(t+i)*18;g.save();g.translate(x,y);g.rotate(t*p+i);g.scale(1,Math.cos(t*2*p+i));g.globalAlpha=.25+p*.45;g.fillStyle=["#4dfa9a","#fde047","#f4fff9","#fb923c"][i%4];g.fillRect(-w*.014*p,-w*.022*p,w*.028*p,w*.044*p);g.restore()}g.globalAlpha=1},
feed(g,w,h,t){const L=w*.27,A=L*1.65,some=1-.5*suave((t-.8)/4),v=30*some;for(let c=0;c<4;c++)for(let i=-1;i<6;i++){const y=i*(A+14)-((t*v*(c%2?1:1.5)+c*70)%(A+14)),x=c*(L+12)-w*.05,k=some*(.6+.4*sorte(c*7+i));g.globalAlpha=.42*k;g.fillStyle="#7dd3fc";g.beginPath();g.roundRect(x+L*(1-k)/2,y+A*(1-k)/2,L*k,A*k,14);g.fill();g.globalAlpha=.6*k;g.fillStyle="#fff";g.beginPath();const cx=x+L/2,cy=y+A/2,q=L*.1*k;g.moveTo(cx-q*.7,cy-q);g.lineTo(cx+q,cy);g.lineTo(cx-q*.7,cy+q);g.fill()}g.globalAlpha=1},
estrelas(g,w,h,t){const x=w*.5,y=h*.36;for(let i=0;i<90;i++){const k=(sorte(i)+t*.05*(1+sorte(i+5)))%1,a=sorte(i+200)*TAU,d=k*k*h*.8;g.globalAlpha=lim(k*1.6);g.fillStyle=i%6?"#fff":"#fde047";g.beginPath();g.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,.6+k*2.6,0,TAU);g.fill()}g.globalAlpha=1},
escada(g,w,h,t){escada(g,MESES[mes][1],w*.1,h*.1,w*.8,h*.42,VERDES,calmo?1:lim(t/2.6))}};
function pinta(g,w,h,t,[c1,c2,cena]){g.fillStyle="#0b0e0c";g.fillRect(0,0,w,h);
[[c1,.85+.12*Math.sin(t*.35),.12+.08*Math.cos(t*.3),1.05],[c2,.1+.14*Math.cos(t*.27),.9+.07*Math.sin(t*.4),1.15],[c1,.35+.3*Math.sin(t*.2+2),.55,.6]].forEach(([c,x,y,r],i)=>{const R=w*r,q=g.createRadialGradient(x*w,y*h,0,x*w,y*h,R);q.addColorStop(0,c+(i===2?"44":"cc"));q.addColorStop(1,c+"00");g.fillStyle=q;g.fillRect(0,0,w,h)});
CENAS[cena](g,w,h,t);const s=g.createLinearGradient(0,h*.35,0,h);s.addColorStop(0,"#0b0e0c00");s.addColorStop(.55,"#0b0e0cb0");s.addColorStop(1,"#0b0e0ce6");g.fillStyle=s;g.fillRect(0,0,w,h)}
// ---------- conteúdo das telas ----------
const pal=(t,i=0)=>t.split(" ").map((p,k)=>`<span class="pl"><span style="--i:${k+i}">${p}</span></span>`).join(" "),sub=(t,i=4)=>`<p style="--i:${i}">${t}</p>`,cont=(v,u="")=>`<div class="nn"><span data-n="${v}">${v}</span>${u}</div>`;
const barraW=(i,a,b,w,cor="")=>`<div class="bw" style="--i:${i+2}"><div><span>${a}</span><b>${b}</b></div><i style="--w:${w}%;${cor?`--bc:${cor}`:""}"></i></div>`;
function telas(){const [n,rec,fora,fav,top,[ses,h,maior],[mis,dp,dc,conq],[antes,agora]]=MESES[mes];return [
["#1f8a52","#3b2a7a","cubos",`${sub(n,0)}<h1 class="g">${pal("Seu mês fora da tela",1)}</h1>${sub("Veja tudo o que você conquistou.",6)}`],
["#0f766e","#14532d","relogio",`${sub("Você recuperou",0)}${cont(rec,"h")}${sub(`este mês. Dá para ver ${Math.floor(rec/2)} filmes inteiros.`)}`],
["#7c3aed","#0e7490","ondas",`${sub("Você experimentou",0)}<div class="pilha">${top.map((a,i)=>`<h1><span class="pl"><span style="--i:${i*1.6+1}">${a[0]}</span></span></h1>`).join("")}</div>`],
["#c2410c","#831843","raios",`${sub("Sua favorita foi",0)}<h1 class="g">${pal(fav,1)}</h1>${top.slice(0,4).map((a,i)=>barraW(i,a[0],a[1]+"x",a[1]/top[0][1]*100,i?"#ffffff99":"")).join("")}`],
["#0369a1","#14532d","colinas",`${sub("Você passou",0)}${cont(fora,"h")}${sub("vivendo experiências fora da tela.")}`],
["#4338ca","#065f46","foco",`${sub("Modo Foco",0)}${cont(ses)}${sub(`sessões, ${h} horas no total. A maior durou ${maior} minutos.`)}`],
["#a16207","#14532d","festa",`<h1>${pal("Missões e desafios")}</h1><div class="qd">${[[mis,"missões concluídas"],[conq,"conquistas"],[dp,"desafios coletivos"],[dc,"desafios concluídos"]].map((x,i)=>`<div style="--i:${i+2}"><b data-n="${x[0]}">${x[0]}</b><span>${x[1]}</span></div>`).join("")}</div>`],
["#166534","#1e3a8a","feed",`${sub("Vídeos curtos",0)}<h1>${pal(`${antes-agora} minutos a menos por dia`,1)}</h1>${barraW(3,"Mês anterior",antes+" min",100,"#ffffff99")}${barraW(5,"Este mês",agora+" min",agora/antes*100)}`],
["#b45309","#4c1d95","estrelas",`${sub("Destaque do mês",0)}<h1 class="g">${pal(mes?"Primeiro mês com 14 sessões de foco":"Mais consistente que no mês passado",1)}</h1>`],
["#15803d","#0f766e","escada",`<h1 class="g">${pal("Você está evoluindo")}</h1>${sub("Mais um mês vivendo além da tela.",3)}<button class="cta" data-w="card" style="--i:5">Ver meu card</button>`]]}
// ---------- player ----------
const N=10,pl=document.createElement("div");pl.id="wrapped";pl.hidden=true;pl.setAttribute("role","dialog");pl.setAttribute("aria-modal","true");pl.setAttribute("aria-label","Offly Wrapped");
pl.innerHTML=`<div class="palco"><canvas aria-hidden="true"></canvas><button class="zona esq" data-w="ant" aria-label="Tela anterior"></button><button class="zona" data-w="prox" aria-label="Próxima tela"></button><div class="topo"><div class="segs">${"<i><b></b></i>".repeat(N)}</div><div class="row"><b class="marca">Offly</b><span><button class="ic" data-w="pausa"></button><button class="ic" data-w="sai" aria-label="Fechar">✕</button></span></div></div><div class="cont" aria-live="polite"></div><small class="ex">Registros de exemplo</small></div>`;
document.body.append(pl);
const cv=pl.querySelector("canvas"),g=cv.getContext("2d"),palco=pl.firstChild,cont_=pl.querySelector(".cont"),segs=[...pl.querySelectorAll(".segs b")],bp=pl.querySelector('[data-w="pausa"]');
let W=0,H=0,D=1,raf=0,ult=0,tt=0,gasto=0,pausa=false,segura=0,atual=null,velha=null,tVelha=0,troca=1,ox=1,oy=.5,foco_=null,toque=null;
const mede=()=>{const r=palco.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,fraco?1:1.75);cv.width=W*D;cv.height=H*D};
addEventListener("resize",()=>{if(!pl.hidden){mede();quadro()}});
// a tela nova se abre em círculo a partir do ponto tocado
function quadro(){if(!atual)return;g.setTransform(D,0,0,D,0,0);const t=calmo?3:tt;if(troca<1&&velha){pinta(g,W,H,tVelha+tt,velha);const k=troca<.5?4*troca**3:1-(-2*troca+2)**3/2,r=k*Math.hypot(W,H)*1.05;g.save();g.beginPath();g.arc(ox*W,oy*H,r,0,TAU);g.clip();pinta(g,W,H,t,atual);g.restore();g.strokeStyle="#4dfa9a";g.globalAlpha=1-k;g.lineWidth=5;g.beginPath();g.arc(ox*W,oy*H,r,0,TAU);g.stroke();g.globalAlpha=1}else pinta(g,W,H,t,atual)}
function passoW(ts){raf=requestAnimationFrame(passoW);if(fraco&&ts-ult<30)return;const dt=Math.min(.1,(ts-(ult||ts))/1000);ult=ts;const parado=pausa||segura;if(!parado){tt+=dt;gasto+=dt*1000}if(troca<1)troca=Math.min(1,troca+dt/.75);quadro();
segs[tela]&&(segs[tela].style.transform=`scaleX(${tela===N-1?1:lim(gasto/DUR)})`);if(gasto>=DUR&&tela<N-1){ox=1;oy=.5;vai(1)}}
const contaN=()=>cont_.querySelectorAll("[data-n]").forEach(e=>{const v=+e.dataset.n;if(calmo)return;const t0=performance.now();e.textContent=0;const f=t=>{const k=suave((t-t0-250)/1100);e.textContent=Math.round(v*k);if(k<1&&e.isConnected)requestAnimationFrame(f)};requestAnimationFrame(f)});
function mostra(d){const x=telas()[tela];velha=atual;tVelha=tt;troca=velha&&!calmo?0:1;atual=x;tt=0;gasto=0;segs.forEach((e,i)=>e.style.transform=`scaleX(${i<tela||(calmo&&i===tela)?1:0})`);
const entra=()=>{cont_.className="cont "+(d<0?"tras":"");cont_.innerHTML=`<div class="tl">${x[3]}</div>`;contaN()},antigo=cont_.firstElementChild;clearTimeout(mostra.t);if(antigo&&!calmo){antigo.classList.add("fora");mostra.t=setTimeout(entra,180)}else entra();
pl.querySelector(".esq").disabled=!tela;if(calmo)quadro()}
function vai(d){if(tela+d<0)return;tela+=d;if(tela>=N){tela=N;return draw()}mostra(d)}
const botaoP=()=>{bp.textContent=pausa?"▶":"❚❚";bp.setAttribute("aria-label",pausa?"Continuar":"Pausar");bp.hidden=calmo};
function abreW(){if(!pl.hidden){return}pl.hidden=false;foco_=document.activeElement;document.querySelector("main").inert=$("n").inert=true;document.documentElement.style.overflow="hidden";pausa=false;segura=0;atual=null;cont_.innerHTML="";botaoP();mede();mostra(1);ult=0;if(!calmo)raf=requestAnimationFrame(passoW);pl.querySelector('[data-w="prox"]:not(.esq)').focus({preventScroll:true})}
function fechaW(){if(pl.hidden)return;pl.hidden=true;cancelAnimationFrame(raf);clearTimeout(mostra.t);document.querySelector("main").inert=$("n").inert=false;document.documentElement.style.overflow="";scrollTo(0,0)}
const saiW=()=>{s.tab="Perfil";grava();draw()};
pl.addEventListener("pointerdown",e=>{if(!e.target.closest(".zona"))return;toque=[e.clientX,e.clientY,performance.now()];segura=1});
for(const n of ["pointerup","pointercancel"])addEventListener(n,()=>{segura=0});
pl.addEventListener("contextmenu",e=>e.preventDefault());
pl.addEventListener("click",e=>{const b=e.target.closest("[data-w]");if(!b)return;const w=b.dataset.w;let d=w==="ant"?-1:w==="prox"?1:0;
if(d&&toque&&e.detail){const [x,,t]=toque,dx=e.clientX-x;toque=null;if(Math.abs(dx)>45)d=dx<0?1:-1;else if(performance.now()-t>350)return}
if(d){const r=palco.getBoundingClientRect();ox=e.detail?(e.clientX-r.left)/r.width:d>0?1:0;oy=e.detail?(e.clientY-r.top)/r.height:.5;if(d>0&&tela===N-1)return vai(1);vai(d)}
if(w==="card"){tela=N;draw()}if(w==="pausa"){pausa=!pausa;botaoP()}if(w==="sai")saiW()});
addEventListener("keydown",e=>{if(pl.hidden)return;if(e.key==="Escape")saiW();if(e.key==="ArrowRight"){ox=1;oy=.5;vai(1)}if(e.key==="ArrowLeft"){ox=0;oy=.5;vai(-1)}
if(e.key==="Tab"){const l=[...pl.querySelectorAll("button:not([disabled]):not([hidden])")],i=l.indexOf(document.activeElement);e.preventDefault();l[(i+(e.shiftKey?-1:1)+l.length)%l.length].focus()}});
const desenhaW=draw;draw=function(){desenhaW();s.tab==="Wrap"&&tela<N?abreW():fechaW()};
// ---------- card para Stories ----------
const ESTILOS={Noite:{f:"#0b0e0c",t:"#ffffff",m:"#9db5a7",n:"#4dfa9a",l:"#ffffff2e",b:"#22c55e",c:VERDES},Verde:{f:"#4dfa9a",t:"#07150d",m:"#0f4a2b",n:"#07150d",l:"#07150d40",b:"#d9ffe9",c:["#2c5a42","#123324","#07150d"]},Claro:{f:"#f3f5ee",t:"#101512",m:"#56655c",n:"#0f7a43",l:"#10151226",b:"#a7f3c9",c:["#5ff0a2","#27b768","#157a45"]}};
let estilo="Noite";
story=function(){const m=MESES[mes],e=ESTILOS[estilo],c=document.createElement("canvas");c.width=1080;c.height=1920;const g=c.getContext("2d"),E=96,R=984;
g.fillStyle=e.f;g.fillRect(0,0,1080,1920);const luz=(x,y,r,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,e.b+a);q.addColorStop(1,e.b+"00");g.fillStyle=q;g.fillRect(0,0,1080,1920)};luz(800,980,820,"55");luz(80,1900,700,"2e");
const tx=(t,x,y,px,cor,o={})=>{g.textAlign=o.a||"left";g.fillStyle=cor;g.font=`${o.p||600} ${px}px ${o.u?"Unbounded":"Sora"},sans-serif`;while(o.w&&g.measureText(t).width>o.w&&px>20)g.font=`${o.p||600} ${px-=4}px ${o.u?"Unbounded":"Sora"},sans-serif`;g.fillText(t,x,y);return g.measureText(t).width},fio=y=>{g.fillStyle=e.l;g.fillRect(E,y,R-E,2)};
const ativ=m[4].reduce((t,a)=>t+a[1],0),dados=[{v:m[1]+"h",t:["recuperadas dos","vídeos curtos"],c:m[1],k:"Cada cubo é 1 hora recuperada",r:"recuperadas"},{v:""+ativ,t:["atividades","fora da tela"],c:ativ,k:"Cada cubo é 1 atividade",r:"atividades"},{v:m[3],t:["foi minha atividade favorita"],c:m[4][0][1],k:`Cada cubo é 1 vez que escolhi ${m[3]}`,r:"minha favorita"}].filter((_,i)=>incluir.includes(i)),h=dados[0];
const lw=tx("Offly",E,300,56,e.t,{u:1,p:800});tx(".",E+lw,300,56,e.n,{u:1,p:800});tx(m[0],R,298,34,e.m,{a:"right"});fio(344);
tx("Meu mês fora da tela",E,440,42,e.t);
let topo=850;if(h){const w=tx(h.v,E-8,680,240,e.n,{u:1,p:800,w:R-E});h.t.forEach((l,i)=>tx(l,E,756+i*54,42,e.t));if(w<620)topo=560}else{tx("Menos tela.",E,580,104,e.n,{u:1,p:800,w:R-E});tx("Mais vida.",E,710,104,e.n,{u:1,p:800,w:R-E})}
// a escada: ao lado do número quando ele é curto, abaixo quando é largo
const n=h?h.c:12;const larg=topo<800?600:R-E;escada(g,n,R-larg,topo,larg,1390-topo,e.c,1,topo<800);
const resto=dados.slice(1);if(h)tx(h.k,E,1456,28,e.m,{p:400});fio(1490);
if(resto.length)resto.forEach((d,i)=>{const x=E+i*(R-E)/2+(i?24:0);tx(d.v,x,1580,60,e.t,{u:1,p:800,w:(R-E)/2-40});tx(d.r,x,1628,30,e.m)});
else tx("Menos tempo rolando. Mais tempo vivendo.",E,1580,40,e.t,{w:R-E});
tx("Sua vida acontece fora da tela.",E,1744,34,e.t);tx("Dados de exemplo",R,1744,24,e.m,{a:"right",p:400});return c.toDataURL("image/png")};
const arquivo=()=>{const b=atob(card.split(",")[1]),u=new Uint8Array(b.length);for(let i=0;i<u.length;i++)u[i]=b.charCodeAt(i);return new File([u],"offly-wrapped.png",{type:"image/png"})};
let podeSh=false;try{podeSh=!!navigator.canShare&&navigator.canShare({files:[new File([new Uint8Array(1)],"a.png",{type:"image/png"})]})}catch(e){}
V.Wrap=()=>{if(tela<N)return "";if(!card)card=story();
return `<button class="o" data-z="perfil" style="margin-top:16px">Voltar</button><h1>Seu card está pronto</h1><img class="foto cardw" src="${card}" alt="Card do Offly Wrapped de ${MESES[mes][0]}, estilo ${estilo}">
<div class="est" role="group" aria-label="Estilo do card">${Object.entries(ESTILOS).map(([k,e])=>`<button class="o" data-e="${k}" aria-pressed="${k===estilo}"><i style="background:linear-gradient(135deg,${e.f} 50%,${e.c[1]} 50%)"></i>${k}</button>`).join("")}</div>
<p class="acoes">${podeSh?'<button data-e="+share">Compartilhar</button>':""}<a class="bt${podeSh?" o":""}" href="${card}" download="offly-wrapped.png">Salvar imagem</a></p><p class="m">Você também pode tocar e segurar a imagem para salvar. Os números são exemplos.</p>
<h2 style="margin-top:20px">O que aparece no card</h2>${["Tempo recuperado","Atividades realizadas","Atividade favorita"].map((o,i)=>`<button class="op" data-z="inc" data-v="${i}" aria-pressed="${incluir.includes(i)}">${o}</button>`).join("")}
<h2 style="margin:20px 0 8px">Assistir de novo</h2><div class="chips">${MESES.map((m,i)=>`<button class="o" data-z="mes" data-v="${i}">${m[0]}</button>`).join("")}</div>`};
document.addEventListener("click",e=>{const b=e.target.closest("[data-e]");if(!b)return;if(b.dataset.e==="+share"){navigator.share({files:[arquivo()]}).catch(()=>{});return}estilo=b.dataset.e;card="";draw()});
// as letras chegam da internet: refaz o card quando carregarem
if(document.fonts)Promise.all(["800 40px Unbounded","600 40px Sora","400 40px Sora"].map(f=>document.fonts.load(f))).then(()=>{if(card){card="";if(s.tab==="Wrap")draw()}}).catch(()=>{});
draw();
})();
