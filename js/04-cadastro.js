const Q=[
["apelido","Como podemos te chamar?","t"],
["completo","Qual é seu nome completo?","n"],
["idade","Qual é a sua faixa etária?","s","Menos de 18 anos|18 a 20 anos|21 a 24 anos|25 a 29 anos|30 a 39 anos|40 anos ou mais"],
["motivos","O que te trouxe ao Offly?","m","Quero diminuir meu tempo nas redes sociais|Quero parar de perder horas assistindo vídeos curtos|Quero ter mais foco e concentração|Quero aumentar minha produtividade|Quero ter mais tempo para fazer o que realmente importa|Quero melhorar minha rotina|Quero desenvolver mais autocontrole|Quero melhorar minha qualidade de vida|Outro"],
["objetivo","Qual é seu maior objetivo com o Offly?","s","Recuperar meu tempo|Melhorar minha concentração|Diminuir minha procrastinação|Ter mais disciplina|Construir hábitos melhores|Ter uma vida mais equilibrada"],
["app","Qual aplicativo mais consome seu tempo?","s","Instagram|TikTok|YouTube|Kwai|Facebook|X (Twitter)|Vários deles igualmente|Outro"],
["momentos","Quando você mais assiste vídeos curtos?","m","Assim que acordo|Durante o período de estudos ou trabalho|Nos momentos em que estou entediado|Durante as refeições|Antes de dormir|Quando deveria estar fazendo alguma tarefa|Praticamente durante todo o dia|Outro"],
["tempo","Quanto tempo por dia você acha que passa em vídeos curtos?","s","Menos de 30 minutos|Entre 30 minutos e 1 hora|Entre 1 e 2 horas|Entre 2 e 3 horas|Entre 3 e 5 horas|Mais de 5 horas|Não sei dizer"],
["automatico","Você costuma abrir as redes sem nem perceber?","s","Sim, várias vezes ao dia|Às vezes|Raramente|Não"],
["sentimento","Como você se sente depois de muito tempo nas redes?","m","Sinto que desperdicei meu tempo|Fico frustrado comigo mesmo|Tenho dificuldade para voltar às minhas atividades|Sinto que poderia ter feito algo mais importante|Não sinto nenhum impacto|Outro"],
["planos","O que você quer fazer com o tempo recuperado?","m","Estudar e aprender coisas novas|Praticar exercícios físicos|Passar mais tempo com amigos e familiares|Desenvolver projetos pessoais|Ler mais|Dormir melhor|Trabalhar e empreender|Aproveitar mais a vida fora das telas|Outro"],
["meta","Quanto você quer reduzir por dia?","s","15 minutos|30 minutos|1 hora|2 horas|Mais de 2 horas|Ainda não sei"],
["acompanhar","Como você quer acompanhar sua evolução?","m","Acompanhando minhas estatísticas|Cumprindo metas diárias|Participando de desafios semanais|Competindo com meus amigos|Conquistando recompensas|Recebendo lembretes motivacionais"],
["desafios","Quer participar de desafios com amigos?","s","Sim! Adoro competir|Sim, mas prefiro desafios colaborativos|Talvez, quero experimentar|Prefiro evoluir sozinho"],
["origem","Como você conheceu o Offly?","s","Instagram|TikTok|YouTube|Indicação de amigos|Faculdade ou universidade|Influenciadores|Pesquisa na internet|Anúncio|Outro"]];
const anima=(txt,d)=>txt.split(" ").map((w,i)=>`<span class="w" style="animation-delay:${d+i*.09}s">${esc(w)}</span>`).join(" ");
function frase(i){const R=P.r,low=x=>String(x||"").toLowerCase();
if(i===0)return[`Prazer em te conhecer, ${R.apelido}!`,menor()||R.idade==="18 a 20 anos"?"Cuidar do seu tempo cedo é uma vantagem enorme.":"Nunca é tarde para mudar a relação com o seu tempo."];
if(i===1)return[({"Recuperar meu tempo":"Seu tempo pode voltar a ser seu.","Melhorar minha concentração":"Foco se treina, um dia de cada vez.","Diminuir minha procrastinação":"Começar fica mais fácil com menos scroll no caminho.","Ter mais disciplina":"Disciplina nasce de pequenas escolhas repetidas.","Construir hábitos melhores":"Bons hábitos começam pequenos.","Ter uma vida mais equilibrada":"Equilíbrio não exige abandonar o digital."})[R.objetivo],R.app==="Vários deles igualmente"?"Vamos cuidar de todos esses apps, sem precisar apagar nenhum.":R.app==="Outro"?"Você não precisa apagar nenhum app para retomar o controle.":`Você não precisa abandonar o ${R.app}, só decidir quando ele entra.`];
const m=R.momentos||[];
if(i===2)return[R.automatico==="Sim, várias vezes ao dia"?"Perceber o piloto automático já é desligá-lo um pouco.":"Reconhecer um hábito é o primeiro passo para transformá-lo.",m.includes("Antes de dormir")?"Suas noites podem terminar mais leves.":m.includes("Durante o período de estudos ou trabalho")?"Seus estudos e seu trabalho podem ganhar mais foco.":m.includes("Assim que acordo")?"Suas manhãs podem começar do seu jeito.":"Você já começou."];
const q=(R.planos||[]).find(x=>x!=="Outro")||R.planos_outro;
return[`Imagine usar esse tempo para ${low(q)}.`,"Vamos começar essa mudança?"]}
const S=[0,1,2,"T0",3,4,5,6,"T1",7,8,9,10,"T2",11,12,13,14,"T3","fim"].filter(x=>!(window.TESTE&&x===1)),PERG=S.filter(x=>typeof x==="number");
const ob=$("ob");let timer;
const salva=()=>{try{localStorage.setItem("offly_perfil",JSON.stringify(P))}catch(e){}};
const val=k=>String(P.r[k]||"").trim();
function ok(){const [k,,tp]=Q[S[P.i]];if(tp==="t")return !!val(k);if(tp==="n")return !!(val("nome")&&val("sobrenome"));const v=[].concat(P.r[k]||[]);return v.length>0&&(!v.includes("Outro")||!!val(k+"_outro"))}
const campo=(k,l)=>`<input class="campo" data-k="${k}" aria-label="${l}" placeholder="${l}" maxlength="60" value="${esc(P.r[k]||"")}">`;
const final=k=>esc(P.r[k]==="Outro"?P.r[k+"_outro"]:P.r[k]);
function passo(anim){
clearTimeout(timer);ob.hidden=!!P.ok;document.body.style.overflow=P.ok?"":"hidden";document.querySelector("main").inert=$("n").inert=!P.ok;if(P.ok)return;salva();
const x=S[P.i],cls=anim?"box in":"box";
if(x==="fim"){ob.innerHTML=`<div class="${cls}"><h1>Seu novo começo começa agora.</h1><p>${esc(P.r.apelido)}, estamos felizes por ter você aqui.</p><p>Seu tempo é valioso. Vamos ajudar você a aproveitá-lo melhor.</p><div class="card on">${[["Nome","apelido"],["Objetivo","objetivo"],["App que mais consome","app"],["Meta de redução","meta"]].map(a=>`<div class="row"><span class="m">${a[0]}</span><b>${final(a[1])}</b></div>`).join("")}</div><button data-o="fim">Começar minha jornada</button> <button class="o" data-o="volta">Voltar</button></div>`;return}
if(typeof x==="string"){const [a,c]=frase(+x[1]);ob.innerHTML=`<div class="box tr"><div class="orb"></div><h1>${anima(a,0)}</h1><p>${anima(c,.8)}</p><p><button data-o="segue">Continuar</button> <button class="o" data-o="volta">Voltar</button></p></div>`;return}
const [k,titulo,tp,ops]=Q[x],v=[].concat(P.r[k]||[]);
ob.innerHTML=`<div class="${cls}"><progress max="${PERG.length}" value="${PERG.indexOf(x)+1}" aria-label="Progresso"></progress><span class="m">${PERG.indexOf(x)+1} de ${PERG.length}</span><h1>${titulo}</h1>
${tp==="m"?'<p class="m">Escolha uma ou mais opções</p>':tp==="s"?'<p class="m">Escolha uma opção</p>':""}
${tp==="t"?campo(k,"Como você gostaria de ser chamado?"):tp==="n"?campo("nome","Nome")+campo("sobrenome","Sobrenome")+'<p class="m">Neste piloto, suas respostas ficam salvas só neste navegador.</p>':ops.split("|").map(o=>`<button class="op" data-o="${o}" aria-pressed="${v.includes(o)}">${tp==="m"?(v.includes(o)?"☑ ":"☐ "):""}${o}</button>`).join("")}
${v.includes("Outro")?campo(k+"_outro","Conte qual"):""}
<div class="row"><button class="o" data-o="volta" ${x?"":"disabled"}>Voltar</button><button data-o="vai" ${ok()?"":"disabled"}>Avançar</button></div></div>`}
ob.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const o=b.dataset.o;
if(o==="fim"){P.ok=true;salva();delete s.meta;s.tab="Hoje";draw();passo();return}
if(o==="segue"){P.i++;passo(true);return}
if(o==="vai"){if(ok()){P.i++;ob.scrollTop=0;passo(true)}return}
if(o==="volta"){do P.i--;while(typeof S[P.i]==="string");passo(true);return}
const [k,,tp]=Q[S[P.i]];
if(tp==="s")P.r[k]=o;else{let v=P.r[k]||[];const n="Não sinto nenhum impacto";v=v.includes(o)?v.filter(y=>y!==o):o===n?[o]:[...v.filter(y=>y!==n),o];P.r[k]=v}
const y=ob.scrollTop;passo();ob.scrollTop=y});
ob.addEventListener("input",e=>{P.r[e.target.dataset.k]=e.target.value;salva();ob.querySelector('[data-o=vai]').disabled=!ok()});
ob.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches("input"))ob.querySelector('[data-o=vai]').click()});
document.addEventListener("click",e=>{if(e.target.dataset.a==="refazer"){P.ok=false;P.i=0;passo(true)}});
passo(true);
