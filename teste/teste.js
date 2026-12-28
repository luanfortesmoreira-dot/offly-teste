// Versão de teste: aceite, coleta anônima e perguntas de opinião. O app em si fica em js/.
let T={versao:VERSAO,id:"",aceite:"",fila:[],passo:-1,cad:false,seg:0,resp:{},enviou:false,vistas:[],notas:{},q:0,guardadas:{}};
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
const foto_=()=>({atividade:U.atv.length,foco:U.sessoes.length,missao:Object.values(U.miss).flatMap(x=>x.ok).length,comunidade:s.grupos.length,grupo:s.turmas.length,amigo:s.amigos.length,desafio:U.desafios.length,curso:s.cursos.length,compromisso:U.parc?1:0,dia_minutos:s.uso});
let antes_=foto_(),telaT="";
const detalhe={atividade:()=>{const a=U.atv.at(-1),n=Object.values(CAT).join().split(",").some(x=>x.split(":")[0]===a.nome);return{nome:n?a.nome:"Outra",min:a.min,publicacao:a.tipo}},foco:()=>({min:U.sessoes.at(-1).min}),missao:()=>({nome:(MIS[missoes().ok.at(-1)]||[])[1]}),comunidade:()=>({nome:G[s.grupos.at(-1)][0]}),grupo:()=>({participantes:s.turmas.at(-1).membros.length+1}),curso:()=>({nome:C[s.cursos.at(-1)][1]}),dia_minutos:()=>({minutos:s.uso,limite:alvo()})};
const desenha=draw;
draw=function(){desenha();if(!P.ok)return;const n=foto_();for(const k in n)if(n[k]>antes_[k])anota(k,detalhe[k]?detalhe[k]():{});antes_=n;
if(s.tab!==telaT){telaT=s.tab;anota("tela",{nome:rotulo(telaT)})}$("opiniao").hidden=s.tab==="Opiniao";
$("sobre").hidden=!GUIA[s.tab];if(GUIA[s.tab]&&T.aceite&&!T.vistas.includes(s.tab))abreGuia()};
// explicação de cada aba: abre sozinha na primeira visita e depois pelo link "O que é esta aba?"
const GUIA={
Hoje:["É o seu painel do dia. O círculo mostra quantos minutos de vídeos curtos você já viu e quanto falta para o seu limite.","Logo abaixo estão suas metas e três missões que dão pontos. No Modo Foco, você marca um tempo para se dedicar a algo sem distrações."],
Fora:["É onde você registra o que faz longe da tela: um treino, uma leitura, um encontro com amigos. Cada atividade tem foto e rende pontos.","Você também vê o que seus amigos estão fazendo. A foto pode sumir em 24 horas ou ficar no seu perfil."],
Comunidade:["É onde você reduz o tempo de tela junto com outras pessoas. Compare seus minutos com os dos amigos: quem usa menos fica na frente.","Você também pode criar um grupo com seus amigos, lançar desafios coletivos e entrar em comunidades com interesses parecidos."],
Progresso:["Mostra sua evolução: quanto tempo você recuperou na semana e sua média por dia.","Aqui também ficam os níveis e as conquistas que você desbloqueia usando o Offly."],
Cursos:["Os pontos que você ganha podem virar algo novo. A ideia é trocá-los por cursos de línguas, esportes, cinema e outros temas.","Alguns cursos são exclusivos do plano Premium."],
Perfil:["Reúne suas informações: foto, nível, pontos, atividades e publicações.","Veja também o Offly Wrapped, um resumo do seu mês para compartilhar nos Stories."]};
const SIMULADO={Hoje:"o tempo de vídeos é simulado. Toque em “+10 min de vídeos” para ver o círculo mudar.",Fora:"os amigos e as fotos deles são exemplos. O que você registrar fica só no seu aparelho.",Comunidade:"as pessoas, os grupos e as conversas são exemplos.",Progresso:"o gráfico da semana é simulado, porque o app ainda não mede o seu celular.",Cursos:"os cursos são exemplos e não dá para assistir a eles ainda.",Perfil:"o Wrapped usa dados inventados."};
let voltaFoco=null;
function abreGuia(){const g=$("guia"),t=s.tab;if(!g.hidden)return;g.innerHTML=`<div class="card on" role="dialog" aria-modal="true" aria-labelledby="gt"><h1 id="gt">${rotulo(t)}</h1>${GUIA[t].map(x=>`<p>${x}</p>`).join("")}<p class="m">Neste teste, ${SIMULADO[t]}</p><button data-r="entendi">Entendi</button></div>`;
g.hidden=false;document.querySelector("main").inert=$("n").inert=true;voltaFoco=document.activeElement;g.querySelector("button").focus({preventScroll:true})}
function fechaGuia(){const g=$("guia");if(g.hidden)return;g.hidden=true;document.querySelector("main").inert=$("n").inert=false;if(!T.vistas.includes(s.tab)){T.vistas.push(s.tab);guardaT();draw()}}
$("guia").addEventListener("click",e=>{if(e.target.id==="guia")fechaGuia()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")fechaGuia()});
// avaliação rápida no fim de cada aba e convite para a opinião completa
const avalia=t=>{const n=T.notas[t]||{};return `<div class="card"><h2>O que você achou da aba ${rotulo(t)}?</h2><div class="notas">${["Gostei","Mais ou menos","Não gostei"].map(o=>`<button class="${n.nota===o?"":"o"}" data-r="nota" data-k="${t}" data-v="${o}" aria-pressed="${n.nota===o}">${o}</button>`).join("")}</div>${!n.nota?"":n.ok?'<p class="m" role="status" style="margin-top:8px">Obrigado! Isso ajuda a melhorar o Offly.</p>':`<textarea class="campo" data-rc="${t}" maxlength="500" aria-label="O que você mudaria nesta aba?" placeholder="O que você mudaria? (opcional)">${esc(n.texto||"")}</textarea><button data-r="comenta" data-k="${t}">Enviar comentário</button>`}</div>`};
const convite=()=>pode()&&!T.enviou&&T.vistas.length>=4?`<div class="card on" style="margin-top:16px"><h2>Já conheceu o app?</h2><p>Conte o que achou. São ${PT.length} perguntas rápidas.</p><p style="margin-top:8px"><button data-r="abre">Dar opinião</button></p></div>`:"";
Object.keys(GUIA).forEach(t=>{const f=V[t];V[t]=()=>{const h=f(),dentro=(t==="Fora"&&(F.reg||F.atv))||(t==="Comunidade"&&chat!==null);return dentro||!pode()?h:convite()+h+avalia(t)}});
document.addEventListener("input",e=>{const k=e.target.dataset.rc;if(k){T.notas[k].texto=e.target.value;guardaT()}});
// em que pergunta as pessoas param e as respostas de múltipla escolha (sem apelido e sem textos livres)
// as perguntas mudaram: recomeça a contagem de quem estava no meio
if(!T.cadV)T.passo=-1;else if(T.cadV===2&&T.passo>=4)T.passo++;
T.cadV=3;
// uma vez para todos: reabre as explicações, que não voltavam para quem refazia o cadastro
if(T.guiaV!==2){T.guiaV=2;T.vistas=[];guardaT()}
// quem aceitou o teste já confirmou ter 18 anos ou mais
const confirma18=()=>{if(T.aceite==="sim"&&!sabeIdade()){P.r.maior=true;salva()}};confirma18();
aoEscolher=(pergunta,resposta)=>{anota("cadastro_passo",{pergunta,resposta});envia()};
const passoB=passo;
passo=function(a){passoB(a);
// quem faz (ou refaz) o cadastro vê de novo a explicação de cada aba
if(!P.ok&&T.vistas.length){T.vistas=[];guardaT()}
if(!P.ok&&P.i>T.passo){T.passo=P.i;if(menor()){T.fila=[];guardaT()}const x=S[P.i];if(typeof x==="number")anota("cadastro_passo",{pergunta:Q[x][0]})}
if(P.ok&&!T.cad){T.cad=true;const r={};["app","tempo","objetivo","motivos","planos","momentos","automatico"].forEach(k=>r[k]=P.r[k]);anota("cadastro",r);envia()}};
// perguntas do teste, uma por tela: chave, pergunta, opções (sem opções = texto), obrigatória
const PT=[["entendeu","Com suas palavras, para que serve o Offly?",0,0],
["favorita","Qual parte você mais usaria?",["Metas e limite do dia","Missões","Modo Foco","Viver (registrar atividades)","Comunidade e desafios","Pontos e conquistas","Cursos","Offly Wrapped","Nenhuma"],1],
["confuso","O que foi confuso, travou ou fez falta?",0,0],
["volta","Você abriria o Offly de novo amanhã?",["Com certeza","Provavelmente","Talvez","Provavelmente não","Não"],1],
["porque","Por quê?",0,0],
["permissao","No app final, você deixaria o Offly medir e bloquear os apps de vídeo?",["Sim, medir e bloquear","Só medir","Não","Depende"],1],
["preco","Você pagaria R$ 14,90 por mês pelo Premium?",["Sim","Não"],1],
["proximidade","Você conhece quem criou o Offly?",["Sou amigo ou da família","Conheço pouco","Não conheço"],1],
["idade","Qual é a sua faixa etária?",["18 a 20 anos","21 a 24 anos","25 a 29 anos","30 a 39 anos","40 anos ou mais"],1]];
let falta="",viuPremium=false;
if(!["Sim","Não"].includes(T.resp.preco))delete T.resp.preco;
// valor digitado (aceita vírgula); NaN se não for um número
const valor=()=>{const x=String(T.resp.quanto||"").replace(/R\$|\s/g,"").replace(",",".");return /^\d+(\.\d{1,2})?$/.test(x)?+x:NaN};
const campoQuanto=()=>T.resp.preco==="Não"?`<label for="quanto" style="display:block;margin-top:12px;color:var(--g);font-weight:600">Quanto você pagaria por mês?</label><input class="campo" id="quanto" data-rt="quanto" inputmode="decimal" maxlength="8" placeholder="Ex.: 7,90" value="${esc(T.resp.quanto||"")}"><p class="m">Em reais. Se não pagaria nada, escreva 0.</p>`:"";
// o que o plano pago libera, comparado com o grátis
const PLANOS=[["👥 Comunidades","Entre em 1 comunidade","Entre em todas que quiser"],["🫂 Grupos de amigos","Participe de 1 grupo e crie 1 grupo","Participe e crie quantos grupos quiser"],["📚 Cursos","Cursos abertos, trocados por pontos",`Também os exclusivos, como ${C.filter(c=>c[3]&&c[0]!=="Sedução").map(c=>c[1]).join(", ")}`],["🚫 Anúncios","Com anúncios","Sem anúncios"],["📊 Estatísticas","Métricas básicas e conquistas","Veja em que horários você mais perde tempo e compare sua evolução mês a mês"],["🏆 Desafios coletivos","Só o criador do grupo pode criar","Crie quando quiser, mesmo sem ser o criador do grupo"]];
const telaPremium=()=>`<h1>Antes de avaliar, conheça o Premium</h1><p>O Offly é gratuito. O Premium é um plano opcional, por <b>R$ 14,90 por mês</b>, para quem quer ir além.</p>${PLANOS.map(([n,g,p])=>`<div class="card"><h2>${n}</h2><div class="plano"><div><small>Grátis</small><p>${g}</p></div><div class="pago"><small>Premium</small><p>${p}</p></div></div></div>`).join("")}<p class="m">Esta é a proposta do Premium. Ele ainda não está à venda, e os cursos são exemplos.</p><p style="margin-top:12px"><button data-r="avaliar">Continuar para a avaliação</button></p>`;
V.Opiniao=()=>{if(T.aceite!=="sim"||menor())return `<h1>Dar opinião</h1><div class="card">${menor()?"Neste teste, só coletamos respostas de maiores de 18 anos.":"Você escolheu usar sem guardar seus dados."}</div>${menor()?"":'<button data-r="rever">Quero participar</button>'}`;
if(T.enviou)return `<h1>Valeu por ajudar!</h1><div class="card on" role="status">${T.fila.some(x=>x.tipo==="opiniao")?"Sua opinião está guardada neste aparelho e será enviada assim que houver conexão.":"Sua opinião foi enviada."}</div><p class="m">Seu código neste teste: ${T.id}</p><p><button class="o" data-r="refaz">Responder de novo</button></p>`;
if(!viuPremium)return telaPremium();
const i=T.q=Math.min(Math.max(T.q||0,0),PT.length-1),[k,q,op]=PT[i],fim=i===PT.length-1;
return `<div class="row passo"><button class="o" data-r="${i?"antes":"premium"}">Voltar</button><span class="m">${i+1} de ${PT.length}</span></div><div class="seg" aria-hidden="true">${PT.map((_,n)=>`<i class="${n<=i?"on":""}"></i>`).join("")}</div>
<h1>${k==="porque"&&T.resp.volta?`Você respondeu “${T.resp.volta}” para abrir o Offly de novo amanhã. Por quê?`:q}</h1>${i?"":'<p class="m">Seja sincero: crítica ajuda mais do que elogio. Cada resposta é guardada quando você toca em “Próxima”.</p>'}
${op?op.map(o=>`<button class="op" data-r="op" data-k="${k}" data-v="${o}" aria-pressed="${T.resp[k]===o}">${o}</button>`).join(""):`<textarea class="campo" rows="5" data-rt="${k}" maxlength="500" aria-label="${q}" placeholder="Escreva aqui">${esc(T.resp[k]||"")}</textarea><p class="m">Não escreva nomes, telefones ou outros dados pessoais.</p>`}${k==="preco"?campoQuanto()+'<p style="margin-top:10px"><button class="link" data-r="premium">Rever o que o Premium libera</button></p>':""}
<p role="alert">${falta}</p><div class="row passo">${op?"<span></span>":'<button class="link" data-r="pula">Pular</button>'}<button data-r="${fim?"manda":"prox"}">${fim?"Enviar opinião":"Próxima"}</button></div>`};
// valida a pergunta atual; devolve o aviso ou ""
const confere=()=>{const [k,,op,ob]=PT[T.q],v=String(T.resp[k]||"").trim();if(op)return !v&&ob?"Escolha uma opção para continuar.":k==="preco"&&v==="Não"&&!(valor()<14.9)?"Escreva um valor menor que R$ 14,90, só com números. Pode ser 0.":"";return v?"":"Escreva uma resposta ou toque em “Pular”."};
const ate=()=>T.resp.preco==="Sim"?14.9:valor();
// guarda cada resposta ao avançar, para não perder quem para no meio; só repete se a resposta mudou
function guardaResp(){const k=PT[T.q][0],v=String(T.resp[k]||"").trim(),d={pergunta:k,resposta:v,...(k==="preco"?{pagaria_ate:ate()}:{}),...(v?{}:{pulou:true})},j=JSON.stringify(d);if(T.guardadas[k]===j)return;T.guardadas[k]=j;anota("resposta",d)}
document.addEventListener("input",e=>{const k=e.target.dataset.rt;if(k){T.resp[k]=e.target.value;guardaT()}});
// a apresentação aparece sempre antes do cadastro, também ao recarregar no meio ou refazer; o aceite só é pedido uma vez
let apresentou=false;
document.addEventListener("click",e=>{if(e.target.dataset.a==="refazer"){apresentou=false;pedeAceite()}});
// no visual novo, troca os emojis por ícones e mostra o cubo; os textos são os mesmos
function vesteAceite(m){if(VISUAL!=="novo")return;m.querySelector("h1").insertAdjacentHTML("beforebegin",`<div class="monta">${cubo1("","flutuac")}</div>`);
if(!apresentou)m.querySelectorAll(".card h2").forEach((h,i)=>{h.textContent=h.textContent.replace(/^\S+ /,"");h.parentElement.classList.add("ci");h.insertAdjacentHTML("beforebegin",`<span class="ai">${ic(["trofeu","cursos","comunidade"][i])}</span>`)})}
function pedeAceite(){const m=$("aceite"),sim=!T.aceite||(!P.ok&&!apresentou);m.hidden=!sim;ob.inert=sim;if(!sim)return;m.scrollTop=0;
if(!apresentou){m.innerHTML=`<div class="box in"><h1>Conheça o Offly</h1><p class="lema">“Seu tempo é seu bem mais precioso. Viva com a consciência disso.”</p><p>O Offly ajuda você a passar menos tempo em vídeos curtos, como TikTok, Reels e Shorts, e a usar esse tempo no que importa para você.</p>
<div class="card on"><h2>🏆 Desafios com amigos</h2><p>Criem uma meta juntos, acompanhem o progresso e descubram quem consegue rolar menos a tela.</p></div>
<div class="card on"><h2>📚 Troque o scroll por aprendizado</h2><p>Reduza os vídeos curtos, ganhe pontos e troque por cursos de idiomas, esportes, cinema e muito mais. O tempo de tela passa a trabalhar a seu favor.</p></div>
<div class="card on"><h2>👥 Comunidades</h2><p>Entre em grupos com interesses parecidos com os seus e evolua com pessoas que têm o mesmo objetivo.</p></div>
<p>Você não precisa apagar nenhum app. É você quem decide quando eles entram na sua vida.</p><p class="m" style="margin-top:10px">Esta é uma versão de teste: por enquanto, amigos, comunidades e cursos são exemplos.</p><button data-r="segue">Continuar</button></div>`;vesteAceite(m);return}
m.innerHTML=`<div class="box"><h1>Antes de começar o teste</h1><p>Tempo de tela, amigos, comunidades, cursos e Premium são simulados: o app não lê o uso do seu celular e nada é cobrado.</p><p style="margin-top:10px">Se você participar, guardamos algumas informações sobre o seu uso, para saber o que funciona e o que precisa melhorar.</p><div class="card"><h2>O que guardamos</h2><ul><li>as opções que você marcar no cadastro, na meta e nos desafios, como seu objetivo e o app que mais usa</li><li>as partes do app que você usa, por quanto tempo, e o tipo e a duração das atividades que registrar</li><li>o que você achou do app e sua faixa etária; cada resposta é guardada quando você avança</li></ul></div><div class="card"><h2>O que não guardamos</h2><p>Seu apelido, suas fotos e legendas, suas mensagens e os nomes de amigos e grupos que você adicionar. Isso fica só no seu celular.</p></div><p class="m">Usamos esses dados só para melhorar o Offly e os apagamos até 90 dias após o fim do teste. Eles ficam guardados no Supabase, em um servidor nos Estados Unidos. Você é identificado por um código aleatório. Participar é opcional. Para apagar antes, mande seu código a quem te enviou o link: ${T.id}</p><button data-r="sim">Tenho 18 anos ou mais e quero participar</button><button class="o" data-r="nao">Usar sem guardar meus dados</button></div>`;vesteAceite(m)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-r]");if(!b)return;const {r,k,v}=b.dataset;falta="";
if(r==="sim"||r==="nao"){T.aceite=r;guardaT();confirma18();pedeAceite();if(r==="sim"){anota("entrou",{largura:innerWidth});if(P.ok){T.cad=false;passo()}else{T.passo=-1;passo()}envia()}draw();return}
if(r==="rever"){T.aceite="";guardaT();pedeAceite();return}
if(r==="segue"){apresentou=true;pedeAceite();return}
if(r==="guia"){abreGuia();return}if(r==="entendi"){fechaGuia();return}
if(r==="nota"){T.notas[k]={...T.notas[k],nota:v,ok:false};guardaT();anota("aba",{aba:rotulo(k),nota:v})}
if(r==="comenta"){const n=T.notas[k];n.ok=true;guardaT();if((n.texto||"").trim())anota("aba",{aba:rotulo(k),nota:n.nota,comentario:n.texto.trim()});envia()}
if(r==="abre"){s.tab="Opiniao";viuPremium=T.q>0}
if(r==="antes"){T.q--;guardaT()}
if(r==="pula"){delete T.resp[PT[T.q][0]];guardaResp();T.q++;guardaT();envia()}
if(r==="prox"){falta=confere();if(!falta){guardaResp();T.q++;guardaT();envia()}}
if(r==="avaliar")viuPremium=true;if(r==="premium")viuPremium=false;
if(r==="op"){T.resp[k]=v;guardaT()}
if(r==="refaz"){T.enviou=false;T.q=0;T.guardadas={};viuPremium=false;guardaT()}
if(r==="manda"){falta=confere();if(!falta){guardaResp();const {quanto,...resp}=T.resp;anota("opiniao",{...resp,pagaria_ate:ate(),segundos_de_uso:T.seg+(desde?Math.round((Date.now()-desde)/1000):0)});T.enviou=true;guardaT();envia().then(()=>envia())}}
draw();if(["abre","refaz","avaliar","premium","antes"].includes(r)||(["prox","pula"].includes(r)&&!falta)||(r==="manda"&&T.enviou))scrollTo(0,0)});
if(T.aceite)anota("entrou",{largura:innerWidth});
// quem volta sempre começa pela aba Hoje, nunca no meio da avaliação
s.tab="Hoje";
passo(true);pedeAceite();draw();envia();
