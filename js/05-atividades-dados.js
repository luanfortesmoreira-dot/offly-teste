const CAT={"🏃 Esportes":"Corrida:25,Caminhada:15,Futebol:25,Basquete:25,Vôlei:25,Tênis:25,Natação:25,Ciclismo:25,Surf:25,Kitesurf:25,Artes marciais:25,Outro esporte:20","💪 Movimento":"Academia:20,Funcional:20,Yoga:20,Pilates:20,Alongamento:10,Dança:20","🌿 Natureza":"Trilha:30,Passeio ao ar livre:15,Visitar um parque:15,Acampar:30,Passear com o cachorro:15,Conhecer um lugar novo:20","🤝 Social":"Encontrar amigos:15,Atividade em grupo:20,Voluntariado:30,Museu:20,Experiência cultural:20","📚 Aprendizado":"Aprender idioma:20,Ler um livro:15,Aprender uma habilidade:20,Fazer um curso:20,Praticar música:20","✨ Personalizada":"Outra atividade:15"};
const DIA=864e5,hoje=t=>new Date(t).toDateString(),quando=t=>new Date(t).toLocaleString("pt-BR",{dateStyle:"short",timeStyle:"short"});
let U={desde:Date.now(),user:"",bio:"",foto:"",atv:[]},F={},aviso="",ver=null,apagar=false;
try{U={...U,...JSON.parse(localStorage.getItem("offly_atv"))}}catch(e){}
function grava(){try{localStorage.setItem("offly_atv",JSON.stringify(U));return true}catch(e){return false}}
grava();
function ganhos(){return U.atv.reduce((t,a)=>t+a.pts,0)}
function expira(){let m=false;U.atv.forEach(a=>{if(a.foto&&a.tipo==="24h"&&Date.now()-a.ts>=DIA){delete a.foto;m=true}});if(m)grava();return m}
const T0=Date.now();
// fotos de exemplo; autores em creditos.html
const demos=l=>l.map(([quem,nome,arq,leg,min,pts,h])=>({ex:1,quem,nome,leg,min,pts,ts:T0-h*36e5,foto:`fotos/${arq}.jpg`,tipo:"perfil"}));
const AMIGOS=[["Marina","Corrida","corrida","5 km antes da aula.",32,27,1],["Caio","Basquete","basquete","Racha com a galera.",60,50,3],["Bia","Natação","natacao","Cabeça leve depois do treino.",45,38,5],["Davi","Trilha","trilha","Vista que nenhum vídeo entrega.",90,60,8],["Lia","Aprender idioma","idioma","Primeira conversa em espanhol.",30,20,11]];
const MEUS=[["","Caminhada","caminhada","Sem fone, só a natureza.",40,20,26],["","Ler um livro","livro","Três capítulos hoje.",45,23,50],["","Futebol","futebol","Jogo de quinta.",60,50,74],["","Ciclismo","ciclismo","Pedal de domingo.",50,42,98],["","Museu","museu","Tarde diferente.",60,40,122],["","Praticar música","musica","Primeira música inteira.",30,20,146]];
const post=a=>`<div class="card"><div class="row"><b>${a.quem?`<button class="link" data-z="amigo" data-v="${esc(a.quem)}">${esc(a.quem)}</button>`:esc(P.r.apelido||"Você")}: ${esc(a.nome)}</b><span class="m">${a.ex?"Exemplo":a.tipo==="24h"?"⏳ some em "+Math.ceil((a.ts+DIA-Date.now())/36e5)+" h":"No perfil"}</span></div><img class="foto" src="${a.foto}" alt="Foto de ${esc(a.nome)}"><p>${esc(a.leg)}</p><div class="row"><span class="m">${quando(a.ts)}, ${a.min} min, +${a.pts} pts</span>${a.ex?"":`<button class="o" data-x="del" data-v="${a.ts}">Excluir publicação</button>`}</div></div>`;
const arquivo=(k,l,cam)=>`<label class="up">${l}<input type="file" accept="image/*" ${cam?'capture="environment"':""} data-f="${k}"></label>`;
const txt=(o,k,l,tipo)=>`<input class="campo" type="${tipo||"text"}" data-${o}="${k}" aria-label="${l}" placeholder="${l}" maxlength="140" value="${esc((o==="c"?F[k]:U[k])||"")}">`;
