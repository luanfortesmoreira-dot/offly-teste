// Offly Wrapped em tela cheia (avança só com toque, fundos animados) e card para Stories em estilo pôster
(()=>{
const calmo=matchMedia("(prefers-reduced-motion: reduce)").matches,fraco=(navigator.hardwareConcurrency||8)<=4,TAU=Math.PI*2;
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
// ---------- fundos animados: um por tela, desenhados em torno do texto ----------
const VERDE="#93d3ab",CREME="#f7f3e8";
const CENAS={
cubos(g,w,h,t){for(let i=0;i<13;i++){const p=.4+sorte(i)*.6,l=w*.105*p,y=h*1.12-((sorte(i+40)+t*.03*p)%1)*h*1.3;g.globalAlpha=.1+p*.28;cubo(g,(.08+sorte(i+80)*.84)*w+Math.sin(t*.5+i)*12,y,l,SUAVES)}g.globalAlpha=1},
relogio(g,w,h,t){const x=w*.5,y=h*.46,r=Math.min(w*.43,h*.24);g.lineCap="round";const n=MESES[mes][1],cheio=suave(t/2.2)*n/24;for(let i=0;i<72;i++){const a=i/72*TAU-TAU/4,on=i/72<cheio,p=on?1+.05*Math.sin(t*3-i*.35):1;g.strokeStyle=on?VERDE:CREME;g.globalAlpha=on?1:.2;g.lineWidth=i%6?2.5:5;g.beginPath();g.moveTo(x+Math.cos(a)*r*.86,y+Math.sin(a)*r*.86);g.lineTo(x+Math.cos(a)*r*p,y+Math.sin(a)*r*p);g.stroke()}
const a=-t*.5-TAU/4;g.globalAlpha=1;g.fillStyle=CREME;g.beginPath();g.arc(x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.1,5,0,TAU);g.fill();g.strokeStyle=CREME;g.globalAlpha=.25;g.lineWidth=1.5;g.beginPath();g.arc(x,y,r*1.1,0,TAU);g.stroke();g.globalAlpha=1},
nada(){},
raios(g,w,h,t){const x=w*.5,y=h*.6;for(let i=0;i<16;i++){const a=i/16*TAU+t*.06;g.globalAlpha=.13;g.fillStyle="#f3c9a0";g.beginPath();g.moveTo(x,y);g.arc(x,y,h,a,a+TAU/32);g.fill()}g.globalAlpha=1},
// cada hora fora da tela é uma luz: sai do celular apoiado no morro e sobe para o céu, em volta do número
lanternas(g,w,h,t){const n=MESES[mes][2],T=calmo?99:t,ceu=g.createLinearGradient(0,0,0,h*.8);[[0,"#0e1a2b"],[.45,"#1d3346"],[.78,"#5d4a50"],[1,"#b0714d"]].forEach(c=>ceu.addColorStop(...c));g.fillStyle=ceu;g.fillRect(0,0,w,h);
for(let i=0;i<34;i++){g.globalAlpha=.15+.25*(.5+.5*Math.sin(T*1.3+i*2));g.fillStyle=CREME;g.beginPath();g.arc(sorte(i)*w,sorte(i+60)*h*.6,.7+sorte(i+9)*.9,0,TAU);g.fill()}g.globalAlpha=1;
const morro=(c,y,a,f,v,k)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+8;x+=8)g.lineTo(x,h*y+Math.sin(x/w*f+k)*h*a);g.lineTo(w+8,h);g.fill()};
morro("#3b4a4c",.7,.022,5,0,1);morro("#22383a",.755,.018,4,0,3.4);
const cx=w*.5,cy=h*.43,px=cx,py=h*.755,ph=h*.105,pw=ph*.52,luz=(x,y,r,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r*4.5);q.addColorStop(0,"#ffc978");q.addColorStop(1,"#ffc97800");g.globalAlpha=a*.42;g.fillStyle=q;g.beginPath();g.arc(x,y,r*4.5,0,TAU);g.fill();g.globalAlpha=a;g.fillStyle="#ffe2b0";g.beginPath();g.roundRect(x-r*.8,y-r,r*1.6,r*2.1,r*.6);g.fill();g.fillStyle="#f0a355";g.beginPath();g.roundRect(x-r*.5,y+r*.55,r,r*.5,r*.2);g.fill();g.globalAlpha=1};
const rx=Math.min(w*.43,h*.27),ry=Math.min(h*.235,h*.43-150),r=Math.min(w,h*.5)*.0165;
for(let i=0;i<n;i++){const u=n>1?i/(n-1):.5,a=Math.PI*(.9+1.2*u),k=i%2?.8:1,q=suave((T-.25-i*(1.7/n))/1.3);if(q<=0)continue;
const fx=cx+Math.cos(a)*rx*k,fy=cy+Math.sin(a)*ry*k,e=1-q;luz(px*e+fx*q+Math.sin(q*Math.PI)*(i%2?1:-1)*w*.07+Math.sin(T*.8+i*1.7)*3,(py-ph*.5)*e+fy*q+Math.sin(T*1.1+i*2.3)*4,r*(.6+.4*q),lim(q*5))}
// celular em pé, com a tela que se apaga enquanto as horas saem
const ap=1-lim(T/3.2),z=g.createRadialGradient(px,py-ph*.5,0,px,py-ph*.5,ph*1.6);z.addColorStop(0,"#ffc97855");z.addColorStop(1,"#ffc97800");g.globalAlpha=.25+ap*.75;g.fillStyle=z;g.fillRect(px-ph*2,py-ph*2.2,ph*4,ph*4);g.globalAlpha=1;
g.save();g.translate(px,py);g.rotate(-.07);g.fillStyle="#f7f3e8";g.beginPath();g.roundRect(-pw/2,-ph,pw,ph*1.12,pw*.2);g.fill();g.fillStyle="#16212a";g.beginPath();g.roundRect(-pw/2+pw*.08,-ph+pw*.08,pw*.84,ph*1.12-pw*.16,pw*.14);g.fill();g.globalAlpha=ap;g.fillStyle="#ffdca3";g.fill();g.restore();
morro("#14251f",.79,.014,5,0,.4)},
foco(g,w,h,t){const x=w*.5,y=h*.44,b=Math.min(w*.3,h*.17);for(let i=0;i<8;i++){const k=(i/8+t*.055)%1;g.globalAlpha=(1-k)*.5;g.strokeStyle="#c3c4f2";g.lineWidth=1.5+k*3;g.beginPath();g.arc(x,y,b+k*h*.62,0,TAU);g.stroke()}g.globalAlpha=1;g.fillStyle="#f7f3e814";g.beginPath();g.arc(x,y,b*(1+.035*Math.sin(t*1.6)),0,TAU);g.fill()},
queda(g,w,h,t){for(let i=0;i<22;i++){const x=(sorte(i)*1.1-.05)*w,L=h*(.06+sorte(i+7)*.12),y=((sorte(i+20)+t*(.05+sorte(i+3)*.06))%1.2-.15)*h;g.globalAlpha=.09+sorte(i+9)*.1;g.fillStyle="#a9c7e8";g.beginPath();g.roundRect(x,y,3,L,3);g.fill()}g.globalAlpha=1},
estrelas(g,w,h,t){for(let i=0;i<70;i++){const k=(sorte(i)+t*.03*(1+sorte(i+5)))%1,a=sorte(i+200)*TAU,d=k*h*.7;g.globalAlpha=lim(k*1.4)*(.5+.5*Math.sin(t*2+i));g.fillStyle=i%5?CREME:"#f3d38a";g.beginPath();g.arc(w*.5+Math.cos(a)*d,h*.38+Math.sin(a)*d,.8+k*2,0,TAU);g.fill()}g.globalAlpha=1},
escada(g,w,h,t){escada(g,MESES[mes][1],w*.08,h*(h<w*1.95?.37:.3),w*.84,h*(h<w*1.95?.36:.49),SUAVES,calmo?1:lim(t/2.4))}};
const SUAVES=["#b5e3c6","#74b892","#437d60"];
function pinta(g,w,h,t,[f,c1,c2,cena]){g.fillStyle=f;g.fillRect(0,0,w,h);
[[c1,.85+.12*Math.sin(t*.35),.1+.08*Math.cos(t*.3),1.3],[c2,.1+.14*Math.cos(t*.27),.92+.07*Math.sin(t*.4),1.35]].forEach(([c,x,y,r])=>{const R=w*r,q=g.createRadialGradient(x*w,y*h,0,x*w,y*h,R);q.addColorStop(0,c);q.addColorStop(1,c+"00");g.fillStyle=q;g.fillRect(0,0,w,h)});CENAS[cena](g,w,h,t)}
// ---------- conteúdo: cada tela tem a sua composição ----------
const pal=(t,i=0)=>t.split(" ").map((p,k)=>`<span class="pl"><span style="--i:${k+i}">${p}</span></span>`).join(" "),sub=(t,i=0)=>`<p class="sb" style="--i:${i}">${t}</p>`,nn=v=>`<span data-n="${v}">${v}</span>`;
const FILME='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M4 4h16a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 4 4Zm.5 2v2h2V6h-2Zm0 5v2h2v-2h-2Zm0 5v2h2v-2h-2Zm13-10v2h2V6h-2Zm0 5v2h2v-2h-2Zm0 5v2h2v-2h-2Z"/></svg>';
const FAIXAS=["#3c6e57","#665391","#9c563e","#2f6480","#75632f"];
function telas(){const [n,rec,fora,fav,top,[ses,h,maior],[mis,dp,dc,conq],[antes,agora]]=MESES[mes],pod=[1,0,2].filter(i=>top[i]),filmes=Math.floor(rec/2);return [
["#14291f","#3a7a58","#4a437c","cubos",`<div class="capa">${sub(n,0)}<h1><span>${pal("Seu mês",1)}</span><span>${pal("fora",4)}</span><span>${pal("da tela",6)}</span></h1></div>`],
["#0f2a2a","#2a6b66","#25503f","relogio",`<h1 class="topo-t">${pal("Você recuperou")}</h1><div class="meio" style="--y:46%"><b class="n1">${nn(rec)}</b><span>horas</span></div><div class="pe"><div class="filmes">${`<i>${FILME}</i>`.repeat(filmes).replace(/<i>/g,(()=>{let k=0;return()=>`<i style="--i:${k++}">`})())}</div>${sub(`Dá para ver ${filmes} filmes inteiros.`,9)}</div>`],
["#14291f","#14291f","#14291f","nada",`<div class="faixas"><div class="fx cab" style="--i:0"><h1>Você experimentou</h1></div>${top.map((a,i)=>`<div class="fx" style="--i:${i+1};--c:${FAIXAS[i%5]};flex-grow:${a[1]+3}"><h1>${a[0]}</h1><b>${a[1]}x</b></div>`).join("")}</div>`],
["#331d1c","#95503a","#6b3352","raios",`<div class="topo-t">${sub("Sua favorita foi")}<h1 class="xg">${pal(fav,1)}</h1></div><div class="podio">${pod.map(i=>`<div style="--i:${[5,3,1][i]};--h:${top[i][1]/top[0][1]*100}%" class="${i?"":"um"}"><span>${top[i][0]}</span><div><b>${nn(top[i][1])}</b><small>${top[i][1]===1?"vez":"vezes"}</small></div></div>`).join("")}</div>`],
["#0e1a2b","#0e1a2b","#0e1a2b","lanternas",`<h1 class="topo-t">${pal("Você viveu")}</h1><div class="meio horas" style="--y:43%"><b class="n1">${nn(fora)}</b><span>horas</span></div><div class="pe"><h1 class="g">${pal("fora da tela",5)}</h1>${sub("Cada luz é uma hora sua.",9)}</div>`],
["#1c1d38","#4a4c93","#285a52","foco",`<h1 class="topo-t">${pal("Você focou")}</h1><div class="meio" style="--y:44%"><b class="n1">${nn(ses)}</b><span>vezes</span></div><div class="pe dois"><div style="--i:5"><b>${nn(h)} h</b><span>no total</span></div><div style="--i:7"><b>${nn(maior)} min</b><span>na maior sessão</span></div></div>`],
["#2c2614","#2c2614","#2c2614","nada",`<div class="mosaico"><h1>${pal("Missões e desafios")}</h1>${[[mis,"missões concluídas"],[conq,"conquistas"],[dp,"desafios coletivos"],[dc,"desafios concluídos"]].map((x,i)=>`<div style="--i:${i+2};--c:${["#8a6a24","#3c6e57","#9c563e","#5a5590"][i]}"><b>${nn(x[0])}</b><span>${x[1]}</span></div>`).join("")}</div>`],
["#14212f","#2f5376","#2c5b47","queda",`<div class="topo-t">${sub("Vídeos curtos por dia")}<h1 class="g">${pal(`${antes-agora} minutos a menos`,1)}</h1></div><div class="fones"><div style="--i:2;--h:100%"><div class="fone"><i></i><b>${nn(antes)}<small>min</small></b></div><span>Mês anterior</span></div><div style="--i:4;--h:${agora/antes*100}%"><div class="fone bom"><i></i><b>${nn(agora)}<small>min</small></b></div><span>Este mês</span></div></div>`],
["#2a1f3b","#6b4a8a","#8a6034","estrelas",`<div class="meio selo" style="--y:36%"><svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="aro" d="M100 100m-82 0a82 82 0 1 1 164 0a82 82 0 1 1-164 0"/></defs><g class="gira"><text><textPath href="#aro" textLength="510">${n.toUpperCase()} · DESTAQUE DO MÊS · </textPath></text></g><path class="astro" d="M100 38c6 38 18 52 62 62-44 10-56 24-62 62-6-38-18-52-62-62 44-10 56-24 62-62Z"/></svg></div><h1 class="pe g">${pal(mes?"Primeiro mês com 14 sessões de foco":"Mais consistente que no mês passado",3)}</h1>`],
["#14291f","#3f7d5c","#23505a","escada",`<div class="topo-t"><h1 class="xg">${pal("Você está evoluindo")}</h1></div><div class="pe">${sub("Mais um mês vivendo além da tela.",6)}<button class="cta" data-w="card" style="--i:8">Ver meu card</button></div>`]]}
// ---------- player: só avança com toque, arrasto ou teclado ----------
const N=10,pl=document.createElement("div");pl.id="wrapped";pl.hidden=true;pl.setAttribute("role","dialog");pl.setAttribute("aria-modal","true");pl.setAttribute("aria-label","Offly Wrapped");
pl.innerHTML=`<div class="palco"><canvas aria-hidden="true"></canvas><div class="cont" aria-live="polite"></div><button class="zona esq" data-w="ant" aria-label="Tela anterior"></button><button class="zona" data-w="prox" aria-label="Próxima tela"></button><div class="topo"><div class="segs">${"<i><b></b></i>".repeat(N)}</div><div class="row"><b class="marca">Offly</b><button class="ic" data-w="sai" aria-label="Fechar">✕</button></div></div><div class="rod"><small>Registros de exemplo</small><small class="dica" aria-hidden="true"></small></div></div>`;
document.body.append(pl);
const cv=pl.querySelector("canvas"),g=cv.getContext("2d"),palco=pl.firstChild,cont_=pl.querySelector(".cont"),segs=[...pl.querySelectorAll(".segs b")],dica=pl.querySelector(".dica");
let W=0,H=0,D=1,raf=0,ult=0,tt=0,atual=null,velha=null,tVelha=0,troca=1,ox=1,oy=.5,toque=null;
const mede=()=>{const r=palco.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(devicePixelRatio||1,fraco?1:1.75);cv.width=W*D;cv.height=H*D;palco.style.setProperty("--u",Math.min(W,H*.52)/100+"px")};
addEventListener("resize",()=>{if(!pl.hidden){mede();quadro()}});
// a tela nova se abre em círculo a partir do ponto tocado
function quadro(){if(!atual)return;g.setTransform(D,0,0,D,0,0);const t=calmo?3:tt;if(troca<1&&velha){pinta(g,W,H,tVelha+tt,velha);const k=troca<.5?4*troca**3:1-(-2*troca+2)**3/2;g.save();g.beginPath();g.arc(ox*W,oy*H,k*Math.hypot(W,H)*1.05,0,TAU);g.clip();pinta(g,W,H,t,atual);g.restore()}else pinta(g,W,H,t,atual)}
function passoW(ts){raf=requestAnimationFrame(passoW);if(fraco&&ts-ult<30)return;const dt=Math.min(.1,(ts-(ult||ts))/1000);ult=ts;tt+=dt;if(troca<1)troca=Math.min(1,troca+dt/.75);quadro()}
const contaN=()=>cont_.querySelectorAll("[data-n]").forEach(e=>{const v=+e.dataset.n;if(calmo)return;const t0=performance.now();e.textContent=0;const f=t=>{const k=suave((t-t0-250)/1100);e.textContent=Math.round(v*k);if(k<1&&e.isConnected)requestAnimationFrame(f)};requestAnimationFrame(f)});
function mostra(d){const x=telas()[tela];velha=atual;tVelha=tt;troca=velha&&!calmo?0:1;atual=x;tt=0;segs.forEach((e,i)=>e.style.transform=`scaleX(${i<=tela?1:0})`);
dica.textContent=tela===N-1?"":tela?"Toque para continuar":"Toque para começar";dica.style.animation="none";void dica.offsetWidth;dica.style.animation="";
const entra=()=>{cont_.className="cont "+(d<0?"tras":"");cont_.innerHTML=`<div class="tl">${x[4]}</div>`;contaN()},antigo=cont_.firstElementChild;clearTimeout(mostra.t);if(antigo&&!calmo){antigo.classList.add("fora");mostra.t=setTimeout(entra,180)}else entra();
pl.querySelector(".esq").disabled=!tela;if(calmo)quadro()}
function vai(d){if(tela+d<0)return;tela+=d;if(tela>=N){tela=N;return draw()}mostra(d)}
function abreW(){if(!pl.hidden)return;pl.hidden=false;document.querySelector("main").inert=$("n").inert=true;document.documentElement.style.overflow="hidden";atual=null;cont_.innerHTML="";mede();mostra(1);ult=0;if(!calmo)raf=requestAnimationFrame(passoW);pl.querySelector('[data-w="prox"]').focus({preventScroll:true})}
function fechaW(){if(pl.hidden)return;pl.hidden=true;cancelAnimationFrame(raf);clearTimeout(mostra.t);document.querySelector("main").inert=$("n").inert=false;document.documentElement.style.overflow="";scrollTo(0,0)}
const saiW=()=>{s.tab="Perfil";grava();draw()};
pl.addEventListener("pointerdown",e=>{toque=e.target.closest(".zona")?e.clientX:null});
pl.addEventListener("contextmenu",e=>e.preventDefault());
pl.addEventListener("click",e=>{const b=e.target.closest("[data-w]");if(!b)return;const w=b.dataset.w;let d=w==="ant"?-1:w==="prox"?1:0;
if(d){if(e.detail&&toque!==null){const dx=e.clientX-toque;toque=null;if(Math.abs(dx)>45)d=dx<0?1:-1}
const r=palco.getBoundingClientRect();ox=e.detail?(e.clientX-r.left)/r.width:d>0?1:0;oy=e.detail?(e.clientY-r.top)/r.height:.5;vai(d)}
if(w==="card"){tela=N;draw()}if(w==="sai")saiW()});
addEventListener("keydown",e=>{if(pl.hidden)return;if(e.key==="Escape")saiW();if(e.key==="ArrowRight"){ox=1;oy=.5;vai(1)}if(e.key==="ArrowLeft"){ox=0;oy=.5;vai(-1)}
if(e.key==="Tab"){const l=[...pl.querySelectorAll("button:not([disabled])")],i=l.indexOf(document.activeElement);e.preventDefault();l[(i+(e.shiftKey?-1:1)+l.length)%l.length].focus()}});
const desenhaW=draw;draw=function(){desenhaW();s.tab==="Wrap"&&tela<N?abreW():fechaW()};
// ---------- card para Stories ----------
const NOITE={f:"#0b0e0c",t:"#ffffff",m:"#9db5a7",n:"#93d3ab",l:"#ffffff2e",b:"#3f7d5c",c:SUAVES};
// ceu: cores de cima para baixo; morros: do mais distante ao da frente; i: cores da bolinha do botão
const ESTILOS={
Montanha:{i:["#d9a06a","#24382f"]},
"Sua foto":{i:["#93d3ab","#f7f3e8"]},
Desenho:{i:["#16273a","#d58b5a"],ceu:["#0d1828","#1b3145","#71525a","#e09a63"],morros:["#46505a","#24393c","#12231d"],n:"#fff3dc",t:"#fbeedb",luz:"#ffd08a",miolo:"#fff0cf",halo:.5,estrela:.7,vulto:"#0c1715",porta:"#ffe3ad"},
Cubos:{i:["#0b0e0c","#74b892"]}};
let estilo="Montanha";
const escreve=g=>(t,x,y,px,cor,o={})=>{g.textAlign=o.a||"left";g.fillStyle=cor;g.font=`${o.p||600} ${px}px ${o.u?'"Bricolage Grotesque"':"Sora"},sans-serif`;while(o.w&&g.measureText(t).width>o.w&&px>20)g.font=`${o.p||600} ${px-=4}px ${o.u?'"Bricolage Grotesque"':"Sora"},sans-serif`;g.fillText(t,x,y);return g.measureText(t).width};
story=function(){return estilo==="Cubos"?cardCubos():estilo==="Desenho"?cardPorta():cardFoto()};
// ---------- card com foto: a do Offly (número atrás das montanhas) ou a da própria pessoa, que fica só na memória do aparelho ----------
let minha=null,fotoC=null,fotoErro=false;
const imagem=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
function carregaFoto(){if(carregaFoto.ja)return;carregaFoto.ja=true;const p=()=>{card="";if(s.tab==="Wrap"&&tela>=N)draw()},x=document.createElement("script");x.src="js/foto-card.js"+(window.PAGINA?"?v="+PAGINA:"");
x.onload=()=>Promise.all([imagem(FOTO_CARD.fundo),imagem(FOTO_CARD.frente)]).then(l=>{fotoC=l;p()}).catch(x.onerror);x.onerror=()=>{fotoErro=true;if(estilo==="Montanha")estilo="Desenho";p()};document.head.append(x)}
function dadosCard(){const m=MESES[mes],ativ=m[4].reduce((t,a)=>t+a[1],0);return[{a:"Recuperei",v:""+m[1],d:"horas dos vídeos curtos",c:m[1],k:"1 hora recuperada",b:m[1]+"h",r:"recuperadas"},{a:"Vivi",v:""+ativ,d:"atividades fora da tela",c:ativ,k:"1 atividade",b:""+ativ,r:"atividades"},{a:"O que mais fiz foi",v:m[3],d:"fora da tela",c:m[4][0][1],k:`1 vez que escolhi ${m[3]}`,b:m[3],r:"minha favorita"}].filter((_,i)=>incluir.includes(i))}
function cardFoto(){const eu=estilo==="Sua foto";if(eu?!minha:!fotoC)return "";const c=document.createElement("canvas");c.width=1080;c.height=1920;const g=c.getContext("2d"),tx=escreve(g),cr="#fbf6ea",C={a:"center",w:900},U={a:"center",u:1,p:800,w:930},dados=dadosCard(),h=dados[0],nu=h&&/^\d+$/.test(h.v),F=eu?minha:fotoC[0];
const z=Math.max(1080/F.width,1920/F.height);g.drawImage(F,(1080-F.width*z)/2,(1920-F.height*z)/2,F.width*z,F.height*z);
const veu=(y0,y1,a,b)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,`rgba(9,20,15,${a})`);q.addColorStop(1,`rgba(9,20,15,${b})`);g.fillStyle=q;g.fillRect(0,Math.min(y0,y1),1080,Math.abs(y1-y0))};
veu(0,520,eu?.62:.4,0);if(eu){veu(820,1240,0,.72);veu(1240,1920,.72,.94)}
const base=()=>{veu(1180,1500,0,.66);veu(1500,1920,.66,.9);g.shadowColor="#0a1512aa";g.shadowBlur=18};
if(eu){if(h){tx(h.a,540,1010,54,cr,C);tx(h.v,540,nu?1310:1240,nu?370:260,cr,U);tx(h.d,540,nu?1392:1330,46,cr,C)}else{tx("Menos tela.",540,1190,160,cr,U);tx("Mais vida.",540,1350,160,cr,U)}}
else if(h){tx(h.a,540,412,56,cr,C);if(nu){tx(h.v,540,895,650,cr,U);g.drawImage(fotoC[1],0,700)}else tx(h.v,540,690,300,cr,U);base();tx(h.d,540,nu?1128:780,48,cr,C);g.shadowColor="transparent"}
else{base();g.shadowColor="transparent";tx("Menos tela.",540,590,170,cr,U);tx("Mais vida.",540,760,170,cr,U)}
tx("Offly",E0,300,56,cr,{u:1,p:800});const lw=g.measureText("Offly").width;tx(".",E0+lw,300,56,VERDE,{u:1,p:800});tx(MESES[mes][0],984,298,34,cr,{a:"right"});
// um cubo por hora (ou atividade), lado a lado
if(h){const n=h.c,p=Math.min(46,860/n);for(let i=0;i<n;i++)cubo(g,540+(i-(n-1)/2)*p,1482,p*.46,SUAVES);tx(`Cada cubo é ${h.k}`,540,1552,28,cr,{...C,p:400})}
const resto=dados.slice(1);if(resto.length)resto.forEach((d,i)=>{const X=resto.length>1?[310,770][i]:540;tx(d.b,X,1648,68,cr,{...U,w:400});tx(d.r,X,1694,30,cr,C)});else tx("Menos tempo rolando. Mais tempo vivendo.",540,1650,40,cr,C);
tx("Sua vida acontece fora da tela.",540,1782,34,cr,C);tx("Dados de exemplo",540,1826,24,"#fbf6ebb8",{...C,p:400});return c.toDataURL("image/jpeg",.93)}
// o celular é uma porta aberta no morro: a pessoa sai dele a pé e cada luz no céu é 1 hora (ou 1 atividade)
function cardPorta(){const m=MESES[mes],e=ESTILOS[estilo],c=document.createElement("canvas");c.width=1080;c.height=1920;const g=c.getContext("2d"),tx=escreve(g),C={a:"center"},U={a:"center",u:1,p:800,w:900};
const dados=dadosCard(),h=dados[0];
const ceu=g.createLinearGradient(0,0,0,1390);[0,.42,.78,1].forEach((p,i)=>ceu.addColorStop(p,e.ceu[i]));g.fillStyle=ceu;g.fillRect(0,0,1080,1920);
const bola=(x,y,r,cor,a)=>{g.globalAlpha=a;g.fillStyle=cor;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.globalAlpha=1},halo=(x,y,r,cor,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,cor);q.addColorStop(1,cor+"00");g.globalAlpha=a;g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.globalAlpha=1};
for(let i=0;i<90&&e.estrela;i++)bola(sorte(i)*1080,sorte(i+300)*1000,1+sorte(i+90)*2,"#fff",e.estrela*(.2+.6*sorte(i+500)));
const morro=(cor,y,a,f,k)=>{const Y=x=>y+Math.sin(x/1080*f+k)*a;g.fillStyle=cor;g.beginPath();g.moveTo(0,1920);for(let x=0;x<=1080;x+=12)g.lineTo(x,Y(x));g.lineTo(1080,1920);g.fill();return Y};
halo(735,1190,620,e.porta,.55);morro(e.morros[0],1262,30,5,.6);const chao=morro(e.morros[1],1352,24,3.4,2.2);
// porta: o celular
const px=735,pb=chao(px)+16,ph=318,pw=166;g.save();g.beginPath();g.moveTo(px-pw/2+14,pb-8);g.lineTo(px+pw/2-14,pb-8);g.lineTo(px-250,1500);g.lineTo(px-640,1500);g.fillStyle=e.porta;g.globalAlpha=.3;g.fill();g.restore();
g.fillStyle=e.vulto;g.beginPath();g.roundRect(px-pw/2,pb-ph,pw,ph,34);g.fill();const pt=g.createLinearGradient(0,pb-ph,0,pb);pt.addColorStop(0,"#ffffff");pt.addColorStop(1,e.porta);g.fillStyle=pt;g.beginPath();g.roundRect(px-pw/2+11,pb-ph+11,pw-22,ph-22,24);g.fill();g.fillStyle=e.vulto;g.beginPath();g.roundRect(px-25,pb-ph+23,50,12,6);g.fill();
// pessoa andando para longe da tela, com a sombra comprida na frente
const x=470,y=chao(x)+20,L=(w,...p)=>{g.lineWidth=w;g.beginPath();p.forEach((q,i)=>i?g.lineTo(x+q[0],y+q[1]):g.moveTo(x+q[0],y+q[1]));g.stroke()};g.lineCap=g.lineJoin="round";g.strokeStyle=g.fillStyle=e.vulto;
g.save();g.globalAlpha=.35;g.beginPath();g.ellipse(x-120,y+22,130,9,-.12,0,TAU);g.fill();g.restore();
L(20,[2,-84],[-20,-46],[-40,-5]);L(13,[-40,-4],[-57,-4]);L(20,[4,-84],[27,-47],[52,-20]);L(13,[52,-20],[47,-6]);
g.beginPath();g.moveTo(x-20,y-160);g.quadraticCurveTo(x+2,y-172,x+22,y-158);g.lineTo(x+18,y-84);g.quadraticCurveTo(x+2,y-74,x-13,y-84);g.fill();g.lineWidth=8;g.stroke();L(14,[-14,-154],[-32,-122],[-56,-128]);L(14,[0,-170],[-3,-182]);g.beginPath();g.ellipse(x-6,y-197,20,23,.12,0,TAU);g.fill();g.beginPath();g.roundRect(x+17,y-160,30,62,13);g.fill();g.save();g.strokeStyle=e.porta;g.globalAlpha=.8;L(4,[48,-150],[48,-108]);L(4,[12,-206],[15,-194]);g.restore();
// texto no céu
tx("Offly",E0,300,56,e.t,{u:1,p:800});const lw=g.measureText("Offly").width;tx(".",E0+lw,300,56,e.luz,{u:1,p:800});tx(m[0],984,298,34,e.t,{a:"right"});
const texto=()=>{if(h){const nu=/^\d+$/.test(h.v);tx(h.a,540,455,60,e.t,{...C,w:880});tx(h.v,540,nu?825:720,nu?490:300,e.n,U);const lg=g.measureText(h.v).width;tx(h.d,540,nu?918:812,50,e.t,{...C,w:880});livre=[[540-lg/2-34,nu?455:485,540+lg/2+34,nu?850:750],[170,385,910,475],[190,nu?860:752,890,nu?950:846]]}
else{tx("Menos tela.",540,640,170,e.n,U);tx("Mais vida.",540,820,170,e.n,U);livre=[[60,480,1020,860]]}};
let livre;texto();
livre.push([px-190,pb-ph-60,px+170,1400],[340,1070,600,1400]);
// luzes espalhadas no espaço livre, sem encostar no texto nem umas nas outras
const n=h?h.c:12,ps=[];let dist=150;for(let i=0;ps.length<n&&i<9000;i++){if(i%400===399)dist*=.86;const X=70+sorte(i+11)*940,Y=375+sorte(i*1.7+900)*830;if(livre.some(b=>X>b[0]-26&&X<b[2]+26&&Y>b[1]-34&&Y<b[3]+34)||ps.some(p=>Math.hypot(p[0]-X,p[1]-Y)<dist))continue;ps.push([X,Y])}
ps.forEach(([X,Y],i)=>{const r=17+sorte(i+70)*13;halo(X,Y,r*4.6,e.luz,e.halo);g.fillStyle=e.luz;g.beginPath();g.roundRect(X-r*.8,Y-r*1.1,r*1.6,r*2.2,r*.55);g.fill();g.fillStyle=e.miolo;g.beginPath();g.roundRect(X-r*.5,Y-r*.2,r,r*1.05,r*.4);g.fill()});
texto();
// morro da frente com os outros dados
morro(e.morros[2],1478,16,4,.3);const cr="#f7f3e8",resto=dados.slice(1);if(h)tx(`Cada luz é ${h.k}`,540,1552,30,cr,{...C,p:400,w:900});
if(resto.length)resto.forEach((d,i)=>{const X=resto.length>1?[310,770][i]:540;tx(d.b,X,1648,68,cr,{...U,w:400});tx(d.r,X,1694,30,cr,C)});else tx("Menos tempo rolando. Mais tempo vivendo.",540,1650,40,cr,{...C,w:900});
tx("Sua vida acontece fora da tela.",540,1782,34,cr,C);tx("Dados de exemplo",540,1826,24,"#f7f3e8b8",{...C,p:400});return c.toDataURL("image/png")}
const E0=96;
function cardCubos(){const m=MESES[mes],e=NOITE,c=document.createElement("canvas");c.width=1080;c.height=1920;const g=c.getContext("2d"),E=96,R=984;
g.fillStyle=e.f;g.fillRect(0,0,1080,1920);const luz=(x,y,r,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,e.b+a);q.addColorStop(1,e.b+"00");g.fillStyle=q;g.fillRect(0,0,1080,1920)};luz(800,980,820,"55");luz(80,1900,700,"2e");
const tx=escreve(g),fio=y=>{g.fillStyle=e.l;g.fillRect(E,y,R-E,2)};
const ativ=m[4].reduce((t,a)=>t+a[1],0),dados=[{v:m[1]+"h",t:["recuperadas dos","vídeos curtos"],c:m[1],k:"Cada cubo é 1 hora recuperada",r:"recuperadas"},{v:""+ativ,t:["atividades","fora da tela"],c:ativ,k:"Cada cubo é 1 atividade",r:"atividades"},{v:m[3],t:["foi minha atividade favorita"],c:m[4][0][1],k:`Cada cubo é 1 vez que escolhi ${m[3]}`,r:"minha favorita"}].filter((_,i)=>incluir.includes(i)),h=dados[0];
const lw=tx("Offly",E,300,56,e.t,{u:1,p:800});tx(".",E+lw,300,56,e.n,{u:1,p:800});tx(m[0],R,298,34,e.m,{a:"right"});fio(344);
tx("Meu mês fora da tela",E,440,42,e.t);
let topo=850;if(h){const w=tx(h.v,E-10,690,310,e.n,{u:1,p:800,w:R-E});h.t.forEach((l,i)=>tx(l,E,756+i*54,42,e.t));if(w<620)topo=560}else{tx("Menos tela.",E,580,104,e.n,{u:1,p:800,w:R-E});tx("Mais vida.",E,710,104,e.n,{u:1,p:800,w:R-E})}
// a escada: ao lado do número quando ele é curto, abaixo quando é largo
const n=h?h.c:12;const larg=topo<800?600:R-E;escada(g,n,R-larg,topo,larg,1390-topo,e.c,1,topo<800);
const resto=dados.slice(1);if(h)tx(h.k,E,1456,28,e.m,{p:400});fio(1490);
if(resto.length)resto.forEach((d,i)=>{const x=E+i*(R-E)/2+(i?24:0);tx(d.v,x,1580,60,e.t,{u:1,p:800,w:(R-E)/2-40});tx(d.r,x,1628,30,e.m)});
else tx("Menos tempo rolando. Mais tempo vivendo.",E,1580,40,e.t,{w:R-E});
tx("Sua vida acontece fora da tela.",E,1744,34,e.t);tx("Dados de exemplo",R,1744,24,e.m,{a:"right",p:400});return c.toDataURL("image/png")};
const arquivo=()=>{const b=atob(card.split(",")[1]),u=new Uint8Array(b.length);for(let i=0;i<u.length;i++)u[i]=b.charCodeAt(i);const t=card.slice(5,card.indexOf(";"));return new File([u],nomeA(),{type:t})};
let erroF="";const nomeA=()=>"offly-wrapped."+(card.startsWith("data:image/jpeg")?"jpg":"png");
document.addEventListener("change",e=>{const i=e.target;if(!("fotoCard" in i.dataset)||!i.files[0])return;const u=URL.createObjectURL(i.files[0]);imagem(u).then(f=>{
// reduz para a foto não pesar na memória do celular
const k=Math.min(1,2200/Math.max(f.width,f.height)),c=document.createElement("canvas");c.width=f.width*k;c.height=f.height*k;c.getContext("2d").drawImage(f,0,0,c.width,c.height);minha=c;erroF=""}).catch(()=>{erroF="Não conseguimos abrir essa foto. Tente outra."}).finally(()=>{URL.revokeObjectURL(u);card="";draw()})});
let podeSh=false;try{podeSh=!!navigator.canShare&&navigator.canShare({files:[new File([new Uint8Array(1)],"a.png",{type:"image/png"})]})}catch(e){}
V.Wrap=()=>{carregaFoto();if(tela<N)return "";if(!card)card=story();const pede=estilo==="Sua foto",botF=`<p class="acoes"><label class="bt${minha?" o":""} fotob">${minha?"Trocar foto":"Escolher foto"}<input type="file" accept="image/*" data-foto-card></label></p>`;
return `<button class="o" data-z="perfil" style="margin-top:16px">Voltar</button><h1>${card?"Seu card está pronto":"Monte seu card"}</h1>${card?`<img class="foto cardw" src="${card}" alt="Card do Offly Wrapped de ${MESES[mes][0]}, estilo ${estilo}">`:`<div class="cardw espera" role="status">${pede?`<p>Escolha uma foto sua para o fundo do card.</p>${botF}`:"Preparando seu card…"}</div>`}
<div class="est" role="group" aria-label="Estilo do card">${Object.entries(ESTILOS).map(([k,e])=>`<button class="o" data-e="${k}" aria-pressed="${k===estilo}"><i style="background:linear-gradient(135deg,${e.i[0]} 50%,${e.i[1]} 50%)"></i>${k}</button>`).join("")}</div>
${pede?`${minha?botF:""}${erroF?`<p class="m" role="alert">${erroF}</p>`:""}<p class="m">Sua foto não sai do seu aparelho e não fica guardada no app.</p>`:""}${card?`<p class="acoes">${podeSh?'<button data-e="+share">Compartilhar</button>':""}<a class="bt${podeSh?" o":""}" href="${card}" download="${nomeA()}">Salvar imagem</a></p><p class="m">Você também pode tocar e segurar a imagem para salvar. Os números são exemplos.</p>`:""}
<h2 style="margin-top:20px">O que aparece no card</h2>${["Tempo recuperado","Atividades realizadas","Atividade favorita"].map((o,i)=>`<button class="op" data-z="inc" data-v="${i}" aria-pressed="${incluir.includes(i)}">${o}</button>`).join("")}
<h2 style="margin:20px 0 8px">Assistir de novo</h2><div class="chips">${MESES.map((m,i)=>`<button class="o" data-z="mes" data-v="${i}">${m[0]}</button>`).join("")}</div>`};
document.addEventListener("click",e=>{const b=e.target.closest("[data-e]");if(!b)return;if(b.dataset.e==="+share"){navigator.share({files:[arquivo()]}).catch(()=>{});return}estilo=b.dataset.e;card="";draw()});
// as letras chegam da internet: refaz o card quando carregarem
if(document.fonts)Promise.all(['800 40px "Bricolage Grotesque"',"600 40px Sora","400 40px Sora"].map(f=>document.fonts.load(f))).then(()=>{if(card){card="";if(s.tab==="Wrap")draw()}}).catch(()=>{});
draw();
})();
