// Versão de teste: aceite, coleta anônima e perguntas de opinião. O app em si fica em js/.
let T={id:"",aceite:"",fila:[],passo:-1,cad:false,seg:0,resp:{},enviou:false};
try{T={...T,...JSON.parse(localStorage.getItem("offly_teste"))}}catch(e){}
const novoId=()=>crypto.randomUUID?crypto.randomUUID():"10000000-1000-4000-8000-100000000000".replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
if(!T.id)T.id=novoId();
const sessao=novoId(),guardaT=()=>{try{localStorage.setItem("offly_teste",JSON.stringify(T))}catch(e){}};
// só coleta com aceite e de maiores de 18
const pode=()=>T.aceite==="sim"&&!menor();
function anota(tipo,dados){if(!pode())return;T.fila.push({id:novoId(),participante:T.id,sessao,tipo,dados:dados||{},ocorrido_em:new Date().toISOString()});if(T.fila.length>400)T.fila.splice(0,T.fila.length-400);guardaT()}
let enviando=null;
const manda=(l,k)=>fetch(BANCO.url+"/rest/v1/eventos",{method:"POST",keepalive:k,headers:{"Content-Type":"application/json",apikey:BANCO.chave,Prefer:"return=minimal"},body:JSON.stringify(l)});
const tira=l=>{const ids=new Set(l.map(x=>x.id));T.fila=T.fila.filter(x=>!ids.has(x.id));guardaT()};
// envia a fila; o que falhar fica guardado e vai na próxima vez. 409 = já tinha chegado.
function envia(k){if(!BANCO.url||!pode()||!T.fila.length)return Promise.resolve();if(enviando)return enviando;
return enviando=(async()=>{try{const l=T.fila.slice(0,40),r=await manda(l,k);if(r.ok)tira(l);else if(r.status===409)for(const x of l){const q=await manda([x],k);if(q.ok||q.status===409)tira([x]);else break}}catch(e){}enviando=null;if(T.enviou&&s.tab==="Opiniao")draw()})()}
// tempo com o app na tela
let desde=document.hidden?0:Date.now();
const pausaT=()=>{if(desde){const n=Math.round((Date.now()-desde)/1000);desde=0;T.seg+=n;if(n)anota("tempo",{segundos:n});envia(true)}};
document.addEventListener("visibilitychange",()=>{if(document.hidden)pausaT();else desde=Date.now()});addEventListener("pagehide",pausaT);
setInterval(()=>envia(),10000);
// compara o estado antes e depois de cada tela para saber o que a pessoa fez, sem guardar nomes, textos ou fotos
const foto_=()=>({atividade:U.atv.length,foco:U.sessoes.length,missao:Object.values(U.miss).flatMap(x=>x.ok).length,comunidade:s.grupos.length,amigo:s.amigos.length,desafio:U.desafios.length,curso:s.cursos.length,compromisso:U.parc?1:0,dia_minutos:s.uso});
let antes_=foto_(),telaT="";
const detalhe={atividade:()=>{const a=U.atv.at(-1),n=Object.values(CAT).join().split(",").some(x=>x.split(":")[0]===a.nome);return{nome:n?a.nome:"Outra",min:a.min,publicacao:a.tipo}},foco:()=>({min:U.sessoes.at(-1).min}),missao:()=>({nome:(MIS[missoes().ok.at(-1)]||[])[1]}),comunidade:()=>({nome:G[s.grupos.at(-1)][0]}),curso:()=>({nome:C[s.cursos.at(-1)][1]}),dia_minutos:()=>({minutos:s.uso,limite:alvo()})};
const desenha=draw;
draw=function(){desenha();if(!P.ok)return;const n=foto_();for(const k in n)if(n[k]>antes_[k])anota(k,detalhe[k]?detalhe[k]():{});antes_=n;
if(s.tab!==telaT){telaT=s.tab;anota("tela",{nome:telaT})}$("opiniao").hidden=s.tab==="Opiniao"};
// em que pergunta as pessoas param e as respostas de múltipla escolha (sem apelido e sem textos livres)
const passoB=passo;
passo=function(a){passoB(a);if(!P.ok&&P.i>T.passo){T.passo=P.i;if(menor()){T.fila=[];guardaT()}const x=S[P.i];if(typeof x==="number")anota("cadastro_passo",{pergunta:Q[x][0]})}
if(P.ok&&!T.cad){T.cad=true;const r={};["idade","app","tempo","meta","objetivo","motivos","planos","desafios","origem"].forEach(k=>r[k]=P.r[k]);anota("cadastro",r);envia()}};
// perguntas do teste: chave, pergunta, opções (sem opções = texto), obrigatória
const PT=[["entendeu","Com suas palavras, para que serve o Offly?",0,1],
["favorita","Qual parte você mais usaria?",["Metas e limite do dia","Missões","Modo Foco","Registrar atividades","Comunidade e desafios","Pontos e conquistas","Cursos","Offly Wrapped","Nenhuma"],1],
["confuso","O que foi confuso, travou ou fez falta?",0,0],
["volta","Você abriria o Offly de novo amanhã?",["Com certeza","Provavelmente","Talvez","Provavelmente não","Não"],1],
["porque","Por quê?",0,1],
["permissao","No app final, você deixaria o Offly medir e bloquear os apps de vídeo?",["Sim, medir e bloquear","Só medir","Não","Depende"],1],
["preco","O que você acha do Premium por R$ 14,90 por mês?",["Pagaria","Pagaria se fosse mais barato","Usaria só o grátis","Não usaria"],1],
["proximidade","Você conhece quem criou o Offly?",["Sou amigo ou da família","Conheço pouco","Não conheço"],1]];
let falta="";
V.Opiniao=()=>{if(T.aceite!=="sim"||menor())return `<h1>Dar opinião</h1><div class="card">${menor()?"Neste teste, só coletamos respostas de maiores de 18 anos.":"Você escolheu usar sem enviar dados."}</div>${menor()?"":'<button data-r="rever">Quero participar</button>'}`;
if(T.enviou)return `<h1>Valeu por ajudar!</h1><div class="card on" role="status">${T.fila.some(x=>x.tipo==="opiniao")?"Sua opinião está guardada neste aparelho e será enviada assim que houver conexão.":"Sua opinião foi enviada."}</div><p class="m">Seu código neste teste: ${T.id}</p><p><button class="o" data-r="refaz">Responder de novo</button></p>`;
return `<h1>O que você achou?</h1><p>São 8 perguntas rápidas. Seja sincero: crítica ajuda mais do que elogio.</p><p class="m">Não escreva nomes, telefones ou outros dados pessoais.</p>${PT.map(([k,q,op,ob],i)=>`<div class="card"><h2>${i+1}. ${q}</h2>${op?op.map(o=>`<button class="op" data-r="op" data-k="${k}" data-v="${o}" aria-pressed="${T.resp[k]===o}">${o}</button>`).join(""):`<textarea class="campo" data-rt="${k}" maxlength="500" aria-label="${q}" placeholder="${ob?"Escreva aqui":"Opcional"}">${esc(T.resp[k]||"")}</textarea>`}</div>`).join("")}<p role="alert">${falta}</p><button data-r="manda">Enviar opinião</button>`};
document.addEventListener("input",e=>{const k=e.target.dataset.rt;if(k){T.resp[k]=e.target.value;guardaT()}});
function pedeAceite(){const m=$("aceite"),sim=!T.aceite;m.hidden=!sim;ob.inert=sim;if(!sim)return;
m.innerHTML=`<div class="box"><h1>Você está testando o Offly</h1><p>Este é um piloto. Tempo de tela, amigos, comunidades, cursos e Premium são simulados: o app não lê o uso do seu celular e nada é cobrado.</p><div class="card"><h2>O que enviamos se você participar</h2><ul><li>suas escolhas no cadastro, como faixa etária e objetivo</li><li>as telas que você abre, o que faz nelas e por quanto tempo</li><li>suas respostas às perguntas de opinião</li></ul></div><div class="card"><h2>O que não enviamos</h2><p>Apelido, fotos, legendas, mensagens e nomes de amigos ficam só neste aparelho.</p></div><p class="m">Usamos esses dados só para melhorar o Offly e os apagamos até 90 dias após o fim do teste. Eles ficam guardados no Supabase, em um servidor nos Estados Unidos. Você é identificado por um código aleatório. Participar é opcional. Para apagar antes, mande seu código a quem te enviou o link: ${T.id}</p><button data-r="sim">Tenho 18 anos ou mais e quero participar</button><button class="o" data-r="nao">Usar sem enviar dados</button></div>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-r]");if(!b)return;const {r,k,v}=b.dataset;falta="";
if(r==="sim"||r==="nao"){T.aceite=r;guardaT();pedeAceite();if(r==="sim"){anota("entrou",{largura:innerWidth});if(P.ok){T.cad=false;passo()}else{T.passo=-1;passo()}envia()}draw();return}
if(r==="rever"){T.aceite="";guardaT();pedeAceite();return}
if(r==="abre")s.tab="Opiniao";
if(r==="op"){T.resp[k]=v;guardaT()}
if(r==="refaz")T.enviou=false;
if(r==="manda"){const n=PT.findIndex(q=>q[3]&&!String(T.resp[q[0]]||"").trim());if(n>=0)falta=`Falta responder a pergunta ${n+1}.`;else{anota("opiniao",{...T.resp,segundos_de_uso:T.seg+(desde?Math.round((Date.now()-desde)/1000):0)});T.enviou=true;guardaT();envia().then(()=>envia())}}
draw();if(["abre","refaz"].includes(r)||(r==="manda"&&T.enviou))scrollTo(0,0)});
if(T.aceite)anota("entrou",{largura:innerWidth});
passo(true);pedeAceite();draw();envia();
