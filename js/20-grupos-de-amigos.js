// grupos criados pela pessoa: 1 no plano gratuito, quantos quiser no Premium
let grupoVer=0,grupoNovo=true,NG={nome:"",membros:[]},erroG="",sairG=false;
const cheioG=()=>!s.premium&&s.turmas.length>=1;
const comuG=V.Comunidade;
V.Comunidade=()=>{const h=comuG();if(chat!==null&&s.grupos.includes(chat))return h;
return h.replace("<h2>Comunidades</h2>",()=>`<h2>Grupos de amigos</h2><span class="m">${s.premium?"Premium: participe e crie quantos quiser.":"Plano gratuito: 1 grupo."}</span>${s.turmas.map((g,i)=>`<div class="card on"><div class="row"><div><h2>👥 ${esc(g.nome)}</h2><span class="m">${g.membros.length+1} participantes, criado por você</span></div><button class="o" data-g="ver" data-v="${i}">Abrir</button></div></div>`).join("")}<p style="margin:10px 0 18px">${cheioG()?'<button class="o" data-a="ir">🔒 Criar mais grupos com Premium</button>':'<button data-g="novo">+ Criar grupo de amigos</button>'}</p><h2>Comunidades</h2>`)};
V.Grupo=()=>{const voltaG='<button class="o" data-g="volta" style="margin-top:16px">Voltar</button>',g=s.turmas[grupoVer];
if(grupoNovo||!g){if(cheioG())return `${voltaG}<h1>🔒 Criar grupo</h1><div class="card"><p>No plano gratuito, você pode ter 1 grupo de amigos.</p></div><button data-a="ir">Conhecer o Premium</button>`;
return `${voltaG}<h1>Criar grupo de amigos</h1><div class="card"><input class="campo" id="gnome" maxlength="40" aria-label="Nome do grupo" placeholder="Nome do grupo" value="${esc(NG.nome)}"></div><div class="card"><h2>Quem vai participar?</h2>${s.amigos.map(a=>`<button class="op" data-g="membro" data-v="${esc(a[0])}" aria-pressed="${NG.membros.includes(a[0])}">${NG.membros.includes(a[0])?"✓ ":"+ "}${esc(a[0])}</button>`).join("")}</div><p class="m">Neste piloto, os convites são simulados.</p><p role="alert">${erroG}</p><button data-g="cria">Criar grupo</button>`}
const rank=[["Você",s.uso],...s.amigos.filter(a=>g.membros.includes(a[0]))].sort((a,b)=>a[1]-b[1]);
return `${voltaG}<h1>${esc(g.nome)}</h1><p class="m">Você criou este grupo. Os minutos dos amigos são exemplos.</p><div class="card on"><h2>Ranking do grupo</h2>${rank.map((a,i)=>linha(`${i+1}º ${esc(a[0])}`,a[1]+" min")).join("")}</div><button data-q="novo" data-v="${grupoVer}">Criar desafio coletivo</button> <button class="o" data-g="apaga">${sairG?"Toque de novo para excluir":"Excluir grupo"}</button>`};
document.addEventListener("input",e=>{if(e.target.id==="gnome")NG.nome=e.target.value});
document.addEventListener("click",e=>{const b=e.target.closest("[data-g]");if(!b)return;const {g,v}=b.dataset;erroG="";
if(g==="novo"){NG={nome:"",membros:[]};grupoNovo=true;s.tab="Grupo"}
if(g==="ver"){grupoVer=+v;grupoNovo=false;s.tab="Grupo"}
if(g==="volta")s.tab="Comunidade";
if(g==="membro")NG.membros=NG.membros.includes(v)?NG.membros.filter(x=>x!==v):[...NG.membros,v];
if(g==="cria"&&!cheioG()){if(!NG.nome.trim()||!NG.membros.length)erroG="Dê um nome ao grupo e convide pelo menos uma pessoa.";else{s.turmas.push({nome:NG.nome.trim(),membros:NG.membros});grupoVer=s.turmas.length-1;grupoNovo=false}}
if(g==="apaga"&&sairG){s.turmas.splice(grupoVer,1);s.tab="Comunidade"}
sairG=g==="apaga"&&!sairG;
draw();if(["novo","ver","volta"].includes(g)||(g==="cria"&&!erroG))scrollTo(0,0)});
draw();
