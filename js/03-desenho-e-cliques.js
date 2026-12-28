// nome exibido no menu; por dentro a aba continua se chamando Fora
const rotulo=t=>t==="Fora"?"Viver":t;
// draw é ampliado por arquivos posteriores; desenho é a parte que o visual novo (js/24) substitui
function draw(){desenho()}
let desenho=function(){$("v").innerHTML=(V[s.tab]||V.Hoje)()+(s.premium?"":`<div class="card m">Espaço de anúncio</div>`)+`<small>Piloto com dados simulados. Ele não lê o uso real do seu celular.</small><p><button class="o" data-a="refazer">Refazer cadastro</button></p>`;
$("n").innerHTML=["Hoje","Fora","Comunidade","Progresso","Cursos","Perfil"].filter(t=>V[t]).map(t=>`<button data-t="${t}" ${t===s.tab?'aria-current="page"':""}>${rotulo(t)}</button>`).join("");
try{localStorage.setItem("offly2",JSON.stringify(s))}catch(e){}};
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const {a,t,i}=b.dataset,n=+i;
if(t){s.tab=t;scrollTo(0,0)}
if(a==="uso")s.uso+=10;if(a==="zera")s.uso=0;if(a==="serie")s.serie=n;if(a==="cat")s.cat=i;
if(a==="ver")s.aberto=s.aberto===n?null:n;
if(a==="grupo"){if(s.grupos.includes(n))s.grupos=s.grupos.filter(x=>x!==n);else if(s.premium||!s.grupos.length)s.grupos.push(n);else s.tab="Premium"}
if(a==="desafio")s.desafio=!s.desafio;
if(a==="add"){const x=$("nome").value.trim();if(!x)return;s.amigos.push([x,60])}
if(a==="ir")s.tab="Premium";
if(a==="curso"&&pontos()>=C[n][2])s.cursos.push(n);
if(a==="premium"){s.premium=!s.premium;if(!s.premium)s.grupos=s.grupos.slice(0,1)}
draw()});
document.addEventListener("input",e=>{if(e.target.id==="l"){s.lim=+e.target.value;$("lv").textContent=s.lim+" min"}});
document.addEventListener("change",e=>{if(e.target.id==="meta"){s.meta=+e.target.value;draw()}
if(e.target.id==="l")draw()});
draw();
