// perguntas que saíram do cadastro e aparecem na hora em que são úteis: meta, desafios e idade
const ROT={15:"15 minutos",30:"30 minutos",60:"1 hora",120:"2 horas",150:"Mais de 2 horas"},DESAF=["Sim! Adoro competir","Sim, mas prefiro desafios colaborativos","Talvez, quero experimentar","Prefiro evoluir sozinho"];
let metaSel=null,prefAberta=false;
// 1. meta: logo depois do cadastro. Quem deixa para depois usa 30 min e vê um lembrete em Hoje
const opMetas=()=>{const l=METAS.filter(m=>base()-m>=15);return l.length?l:[5]};
V.Meta=()=>{const l=opMetas(),m=l.includes(metaSel)?metaSel:l.includes(meta())?meta():l.at(-1),lim=base()-m,h=Math.round(m/2);
return `<h1>${P.r.apelido?esc(P.r.apelido)+", quanto":"Quanto"} você quer reduzir por dia?</h1><p>Comece por algo que dê para cumprir. Você pode mudar quando quiser.</p><div style="margin:14px 0">${l.map(x=>`<button class="op metaop" data-m="op" data-v="${x}" aria-pressed="${x===m}"><b>${x===150?"2 h 30 min":ROT[x]||x+" minutos"}</b><span>limite de ${base()-x} min</span></button>`).join("")}</div>
<div class="card on" role="status"><h2>De ${base()} para ${lim} min por dia</h2><p>${h>=2?`Em um mês, são cerca de ${h} horas de volta para você.`:"Um passo pequeno já conta."}</p></div><button data-m="ok" data-v="${m}">Definir minha meta</button> <button class="o" data-m="depois">Decidir depois</button>`};
const hojeM=V.Hoje;
V.Hoje=()=>(P.ok&&!s.meta&&!P.r.meta?'<div class="card on" style="margin-top:16px"><div class="row"><div><h2>Defina sua meta</h2><span class="m">Por enquanto, usamos 30 min a menos por dia.</span></div><button data-m="abre">Definir</button></div></div>':"")+hojeM();
// 2. preferência de desafios: na primeira vez que a pessoa entra na área de desafios
const desafioM=V.Desafio;
V.Desafio=()=>{if(!P.r.desafios||prefAberta)return `<button class="o" data-q="volta" style="margin-top:16px">Voltar</button><h1>Quer participar de desafios com amigos?</h1><p class="m">Escolha uma opção</p>${DESAF.map(o=>`<button class="op" data-m="desafio" data-v="${o}" aria-pressed="${P.r.desafios===o}">${o}</button>`).join("")}`;
return desafioM()+`<p class="m" style="margin-top:16px">Desafios com amigos: ${esc(P.r.desafios)}. <button class="link" data-m="pref">Mudar</button></p>`};
// 3. idade: só ao abrir o chat, que não é permitido para menores de 18
const sabeIdade=()=>!!P.r.idade||P.r.maior!==undefined,comuM=V.Comunidade;
V.Comunidade=()=>chat!==null&&s.grupos.includes(chat)&&!sabeIdade()?`<button class="o" data-x="sai" style="margin-top:16px">Voltar às comunidades</button><h1>Você tem 18 anos ou mais?</h1><p>O chat das comunidades é só para maiores de idade.</p><button class="op" data-m="idade" data-v="1">Sim, tenho 18 anos ou mais</button><button class="op" data-m="idade" data-v="">Não, tenho menos de 18</button>`:comuM();
// avisa a versão de teste, que registra as escolhas feitas fora do cadastro
let aoEscolher=()=>{};
document.addEventListener("click",e=>{const n=e.target.closest("[data-t]");if(n)prefAberta=false;const b=e.target.closest("[data-m]");if(!b)return;const {m,v}=b.dataset;
if(m==="op")metaSel=+v;if(m==="abre"){metaSel=null;s.tab="Meta"}
if(m==="ok"){s.meta=+v;P.r.meta=ROT[v]||v+" minutos";aoEscolher("meta",P.r.meta);metaSel=null;s.tab="Hoje"}
if(m==="depois")s.tab="Hoje";
if(m==="desafio"){P.r.desafios=v;prefAberta=false;aoEscolher("desafios",v)}if(m==="pref")prefAberta=true;
if(m==="idade"){P.r.maior=!!v;if(!v)chat=null}
salva();draw();if(m!=="op")scrollTo(0,0)});
draw();
