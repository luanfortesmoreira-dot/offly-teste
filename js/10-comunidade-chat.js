// comunidade, respostas que combinam
const REC=[[3,/exerc|fora das telas/,"Você quer se exercitar"],[6,/exerc|amigos/,"Esporte em grupo"],[7,/fora das telas|qualidade de vida/,"Para viver mais fora da tela"],[4,/Ler mais|Dormir/,"Você quer ler ou dormir melhor"],[2,/Estudar/,"Você quer estudar mais"],[0,/foco|concentra|produtividade|Estudar/,"Você busca foco"],[5,/projetos|empreender/,"Você tem projetos para tocar"],[1,/amigos|procrastin/,"Gente da sua região"]];
let chat=null,rascunho="";U.msg=U.msg||{};U.ocultos=U.ocultos||[];
const comunidade=V.Comunidade;
function conversa(i){const g=G[i],ex=[[g[3],"Oi, pessoal! Quem topa uma meta juntos esta semana?"],["Theo","Eu topo. Hoje troquei o scroll por uma saída."],["Nina","Alguém anima praticar no sábado de manhã?"]].filter(m=>!U.ocultos.includes(m[0]));
return `<button class="o" data-x="sai" style="margin-top:16px">Voltar às comunidades</button><h1>${g[0]}</h1><p class="m">Conversa de exemplo. Suas mensagens ficam só neste navegador.</p>
${ex.map(m=>{const amigo=s.amigos.some(a=>a[0]===m[0]);return `<div class="card"><h2>${m[0]}</h2><p>${m[1]}</p><button class="o" data-x="amigo" data-v="${m[0]}" ${amigo?"disabled":""}>${amigo?"Já é amigo":"Adicionar amigo"}</button> <button class="o" data-x="oculta" data-v="${m[0]}">Ocultar pessoa</button></div>`}).join("")}
${(U.msg[i]||[]).map(m=>`<div class="card on" style="margin-left:40px"><h2>Você</h2><p>${esc(m.txt)}</p><span class="m">${quando(m.t)}</span></div>`).join("")}
<div class="row"><input id="msg" class="campo" aria-label="Mensagem" placeholder="Escreva uma mensagem" maxlength="300" value="${esc(rascunho)}"><button data-x="envia">Enviar</button></div>`}
V.Comunidade=()=>{if(menor())chat=null;if(chat!==null&&s.grupos.includes(chat))return conversa(chat);
const txt=[].concat(P.r.planos||[],P.r.motivos||[],P.r.objetivo||[]).join(" "),rec=REC.filter(x=>x[1].test(txt)).slice(0,3);
const base_=comunidade();return menor()?base_.replace(/<button data-x="chat"[^>]*>[^<]*<\/button>/g,'<p class="m">Chat disponível a partir de 18 anos.</p>'):(rec.length?`<div class="card on" style="margin-top:16px"><h2>Recomendadas para você</h2>${rec.map(x=>`<div class="row"><div><b>${G[x[0]][0]}</b><br><span class="m">${x[2]}</span></div><button class="o" data-x="entra" data-v="${x[0]}">${s.grupos.includes(x[0])?"Conversar":"Entrar"}</button></div>`).join("")}</div>`:"")+base_};
document.addEventListener("click",e=>{const b=e.target.closest("[data-t],[data-x]");if(!b)return;const {x,v,t}=b.dataset;
if(t||x==="sai")chat=null;
if(x==="chat"){chat=+v;rascunho=""}
if(x==="entra"){const i=+v;if(!s.grupos.includes(i)){if(!s.premium&&s.grupos.length){s.tab="Premium";draw();scrollTo(0,0);return}s.grupos.push(i)}chat=i;rascunho=""}
if(x==="amigo"&&!s.amigos.some(a=>a[0]===v))s.amigos.push([v,60]);
if(x==="oculta")U.ocultos.push(v);
if(x==="envia"&&rascunho.trim()){(U.msg[chat]=U.msg[chat]||[]).push({t:Date.now(),txt:rascunho.trim()});rascunho=""}
if(["sai","chat","entra","amigo","oculta","envia"].includes(x)){grava();draw();if(x==="chat"||x==="entra"||x==="sai")scrollTo(0,0)}});
document.addEventListener("input",e=>{if(e.target.id==="msg")rascunho=e.target.value});
document.addEventListener("keydown",e=>{if(e.target.id==="msg"&&e.key==="Enter")document.querySelector('[data-x=envia]').click()});
setInterval(()=>{if(expira())draw()},60000);expira();draw();
