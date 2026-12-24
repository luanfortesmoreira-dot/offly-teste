(()=>{
const calmo=matchMedia("(prefers-reduced-motion: reduce)").matches,fraco=(navigator.hardwareConcurrency||8)<=4,fundo=$("cubos"),av=$("aviso");
// x%, y%, lado, opacidade, segundos, cubos em unidades do lado
const G3=[[2,13,20,.45,9,[[0,0],[1,0],[0,-1]]],[95,22,13,.28,13,[[0,0],[1,0],[1,-1],[2,0]]],[1,72,11,.2,15,[[0,0],[1,0],[2,0],[1,-1],[1,-2]]],[97,82,22,.5,11,[[0,0],[-1,0],[-1,-1]]],[96,52,9,.18,17,[[0,0],[1,0],[0,-1]]],[16,95,17,.3,12,[[0,0],[1,0],[0,-1],[-1,0]]]];
fundo.innerHTML=G3.slice(0,fraco?3:6).map(([x,y,l,o,t,c],i)=>`<div class="grupo" style="left:${x}%;top:${y}%;--t:${t}s;--l:${l}px;opacity:${o};animation-delay:-${i*2}s"><div class="giro" style="animation-delay:-${i*3}s">${c.map(([a,b])=>`<div class="cubo" style="left:${a*l}px;top:${b*l}px"><i></i><i></i><i></i></div>`).join("")}</div></div>`).join("");
// conta até o valor, sem passar dele
const conta=(de,ate,f,ms=700)=>{if(calmo||de===ate)return f(ate);const t0=performance.now();const passo=t=>{const k=Math.min(1,(t-t0)/ms);f(de+(ate-de)*(1-(1-k)**3));if(k<1)requestAnimationFrame(passo)};f(de);requestAnimationFrame(passo)};
let barraOb=0;
function cadastro(){fundo.hidden=false;fundo.classList.toggle("app",ob.hidden);ob.querySelectorAll(".tr .w").forEach(w=>{const n=String(P.r.apelido||"").split(" ");if(n.some(p=>p&&w.textContent.replace(/[!,.]/g,"")===p))w.classList.add("nome")});
const p=ob.querySelector("progress");if(p){const alvo=+p.getAttribute("value");conta(barraOb,alvo,v=>p.value=v,450);barraOb=alvo}}
new MutationObserver(cadastro).observe(ob,{childList:true,attributes:true,attributeFilter:["hidden"]});cadastro();
let livre=false;
ob.addEventListener("click",e=>{const b=e.target.closest("button[data-o]");if(!b||b.disabled)return;const o=b.dataset.o,box=ob.querySelector(".box");
if(["vai","volta","segue"].includes(o)){if(livre||calmo)return;e.stopImmediatePropagation();if(box.classList.contains("sai"))return;box.classList.add("sai");setTimeout(()=>{livre=true;b.click();livre=false},200)}
else if(o!=="fim")setTimeout(()=>ob.querySelector(`.op[data-o="${o}"]`)?.classList.add("pop"))},true);
// telas do app
let chave="",antes=[],anel=0,saldo=pontos(),feitasM=U.conq.length,timer,marcado=false;
function festa(){if(calmo)return;for(let i=0;i<(fraco?10:20);i++){const c=document.createElement("i");c.className="conf";c.style.setProperty("--x",(Math.random()*300-150)+"px");c.style.setProperty("--y",(Math.random()*300-100)+"px");document.body.append(c);setTimeout(()=>c.remove(),950)}}
function avisa(html){av.innerHTML=html;av.classList.add("on");clearTimeout(timer);timer=setTimeout(()=>av.classList.remove("on"),2800)}
function olha(){marcado=false;const v=$("v"),k=s.tab+(v.querySelector("h1")?.textContent||""),nova=k!==chave;
if(nova){v.classList.remove("entra");void v.offsetWidth;v.classList.add("entra");setTimeout(()=>v.classList.remove("entra"),900);antes=[];anel=0;if(k.includes("Mandou bem")||(s.tab==="Hoje"&&v.querySelector(".festa")))festa()}chave=k;
v.querySelectorAll("progress").forEach((p,i)=>{const alvo=+p.getAttribute("value");conta(antes[i]||0,alvo,x=>p.value=x);antes[i]=alvo});
const r=v.querySelector(".ring"),st=r?.getAttribute("style"),m=st?.match(/([\d.]+)deg/);if(m){const alvo=+m[1];conta(anel,alvo,x=>r.setAttribute("style",st.replace(m[0],x+"deg")));anel=alvo}
const total=pontos(),ganhou=total-saldo,nomes=U.conq.slice(feitasM);
if(ganhou>0){const c=nomes.length&&M.find(x=>x[0]===nomes[0]);avisa(`${c?`🏆 ${c[0]}<br><span class="m">${c[1]}</span>`:"Você ganhou pontos"}<b>+${ganhou}</b><span>Saldo: <span id="saldo"></span></span>`);const el=$("saldo");conta(saldo,total,x=>el.textContent=Math.round(x));if(c)festa()}
saldo=total;feitasM=U.conq.length}
new MutationObserver(()=>{if(!marcado){marcado=true;requestAnimationFrame(olha)}}).observe($("v"),{childList:true});olha();
})();
