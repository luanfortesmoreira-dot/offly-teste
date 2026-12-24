document.addEventListener("click",e=>{const b=e.target.closest("[data-y]");if(!b)return;const {y,v}=b.dataset,passou=s.uso>=alvo();nota="";
if(y==="cal"){s.tab="Cal";semana=0;escolhido=null}if(y==="foco"){s.tab="Foco";fim=null}if(y==="hoje"||y==="pare"){s.tab="Hoje";fim=null}
if(y==="segue"){s.uso+=10;s.tab="Hoje"}if(y==="fora")s.tab="Fora";
// a pausa só aparece ao tentar abrir um app depois do limite
if(y==="pausa"){if(passou)s.tab="Pausa";else{s.uso+=10;nota="Você ainda estava dentro do limite, então o app abriu normalmente: +10 min simulados."}}
if(y==="ir")s.tab=v;

if(y==="dur")dur=+v;if(y==="comeca"){const min=Math.min(180,Math.max(5,Math.round(dur)||25));U.foco={min,cat,fim:Date.now()+min*6e4};parar=false;grava()}
if(y==="para"){if(parar){delete U.foco;grava()}parar=!parar}
if(y==="sem"){semana+=+v;escolhido=null}if(y==="dia")escolhido=v;
if(y==="fav"){U.fav=U.fav.includes(v)?U.fav.filter(x=>x!==v):[...U.fav,v];grava()}
draw();if(!nota&&!["dur","para","sem","dia","fav"].includes(y))scrollTo(0,0)});
document.addEventListener("input",e=>{if(e.target.id==="dur")dur=+e.target.value});
document.addEventListener("change",e=>{if(e.target.id==="cat")cat=e.target.value});
function relogio(){if(!U.foco)return;if(Date.now()>=U.foco.fim){const d=hoje(U.foco.fim),ja=sesHoje(d).reduce((t,a)=>t+a.pts,0),pts=U.foco.min>=15?Math.max(0,Math.min(Math.round(U.foco.min/5),30-ja)):0;fim={ts:U.foco.fim,min:U.foco.min,cat:U.foco.cat,pts};U.sessoes.push(fim);delete U.foco;grava();s.tab="Foco";draw()}else if(s.tab==="Foco"){const c=document.querySelector("#v .ring");if(c){const q=Math.max(0,Math.ceil((U.foco.fim-Date.now())/1000));c.querySelector("strong").textContent=Math.floor(q/60)+":"+String(q%60).padStart(2,"0");c.style.background=`conic-gradient(var(--g) ${(1-q/(U.foco.min*60))*360}deg,var(--line) 0)`}}}
setInterval(relogio,1000);relogio();draw();
