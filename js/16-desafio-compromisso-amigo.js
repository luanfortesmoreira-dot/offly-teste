const PART=[["Marina",12,240],["Caio",10,200],["Bia",9,180],["Davi",8,160],["Lia",7,140]];
const PADRAO={nome:"7 dias fora da tela",desc:"Somar horas de atividades no mundo real.",dias:7,meta:100,un:"horas",premio:50,inicio:Date.now()-4*DIA,feito:68,fim:false};
V.Desafio=()=>{const d=U.desaf||PADRAO,voce=d.feito?Math.max(0,d.feito-PART.reduce((t,p)=>t+p[1],0)-14):0,rank=[["Você",Math.min(voce,11)],...PART].map(p=>[p[0],d.feito?p[1]:0]).sort((a,b)=>b[1]-a[1]),pct=Math.min(100,Math.round(d.feito/d.meta*100)),data=t=>new Date(t).toLocaleDateString("pt-BR");
return `${sair}<h1>${esc(d.nome)}</h1>${aviso_ex}<div class="card on"><p>${esc(d.desc)}</p>${barra("Meta coletiva: "+d.meta+" "+d.un,d.feito,d.meta)}${linha("Progresso",pct+"%")}${linha("Início e fim",data(d.inicio)+" a "+data(d.inicio+d.dias*DIA))}${linha("Tempo restante",d.fim?"Encerrado":Math.max(0,Math.ceil((d.inicio+d.dias*DIA-Date.now())/DIA))+" dias")}${linha("Participantes",14)}${linha("Recompensa",d.premio+" pts")}</div>
<div class="card"><h2>${d.fim?"Ranking final":"Ranking individual"}</h2>${rank.map((p,i)=>barra(`${i+1}º ${p[0]}`,p[1],Math.max(1,rank[0][1]))).join("")}<p class="m">Compartilhado com a comunidade: nome, contribuição e posição.</p></div>
${d.fim?`<div class="card on"><h2>Retrospectiva</h2><p>A comunidade atingiu ${pct}% da meta. Destaque: ${rank[0][0]}.</p></div>`:(lider()?`<button class="o" data-z="fim">Encerrar desafio</button>`:"")}
${!lider()?`<div class="card"><h2>🔒 Criar desafio coletivo</h2><p class="m">Só quem está em 1º no ranking entre amigos ou de uma comunidade sua pode criar um desafio.</p></div>`:`<div class="card"><h2>Painel do criador</h2><h2>Criar desafio coletivo</h2><input id="dn" class="campo" placeholder="Nome do desafio" aria-label="Nome do desafio" maxlength="40"><input id="dd" class="campo" placeholder="Descrição" aria-label="Descrição" maxlength="120"><input id="dm" class="campo" type="number" min="1" placeholder="Meta numérica" aria-label="Meta numérica"><select id="du" aria-label="Objetivo">${["horas","horas de foco","atividades","missões","pontos","min a menos de vídeos"].map(x=>`<option>${x}</option>`).join("")}</select><select id="dt" aria-label="Duração">${[3,7,14,30].map(x=>`<option value="${x}">${x} dias</option>`).join("")}</select><p><button data-z="cria">Criar desafio</button></p></div>`}`};
V.Parceiro=()=>{const p=U.parc,cab=`${sair}<h1>Compromisso com um amigo</h1>${aviso_ex}`;
if(!p)return cab+`<div class="card">Para abrir um compromisso, entre no perfil de um amigo pelo ranking ou pelo feed.</div>`;
if(!p.ok)return cab+`<div class="card on"><p>Convite enviado para ${esc(p.nome)}.</p><button data-z="aceita">Simular aceite</button> <button class="o" data-z="desfaz">Cancelar</button></div>`;
const M2=[["Dias de consistência",5,4],["Sessões de foco",3,4],["Atividades físicas",2,3]];
return cab+`<div class="card on"><h2>Meta juntos: 10 sessões de foco</h2>${barra("Progresso dos dois",7,10)}</div>${["Você",p.nome].map((n,j)=>`<div class="card"><h2>${esc(n)}</h2>${M2.map((m,i)=>j===0&&p.oculto.includes(i)?"":linha(m[0],m[j+1])).join("")}</div>`).join("")}
<div class="card"><h2>O que você compartilha</h2>${M2.map((m,i)=>`<button class="op" data-z="comp" data-v="${i}" aria-pressed="${!p.oculto.includes(i)}">${m[0]}</button>`).join("")}</div>
<button data-z="incentiva">Enviar incentivo</button> <button class="o" data-z="desfaz">Encerrar compromisso</button><p role="status">${aceno}</p>`};
let quem="";
V.Amigo=()=>{const a=s.amigos.find(x=>x[0]===quem),posts=demos(AMIGOS).filter(x=>x.quem===quem),p=U.parc;
return `${sair}<div class="row" style="justify-content:flex-start;margin-top:16px"><div class="av" style="display:grid;place-content:center;font-size:28px;color:var(--g)">${esc(quem[0]||"")}</div><div><h2>${esc(quem)}</h2><span class="m">Perfil de exemplo</span></div></div>
<div class="card">${linha("Vídeos curtos hoje",(a?a[1]:45)+" min")}${linha("Dias de consistência",4)}${linha("Atividades no mês",9)}</div>
<div class="card on"><h2>Compromisso com ${esc(quem)}</h2>${!p?`<button data-z="convn">Abrir compromisso</button>`:p.nome===quem?`<button data-z="parc">Ver compromisso</button>`:`<p class="m">Você já tem um compromisso com ${esc(p.nome)}. Encerre para abrir outro.</p><button class="o" data-z="parc">Ver</button>`}</div>${posts.map(post).join("")}`};
// só o 1º do ranking (amigos ou comunidade) ou quem tem Premium cria e encerra desafios
const lider=()=>s.premium||s.amigos.every(a=>s.uso<a[1])||s.grupos.some(i=>s.uso<G[i][4]);
const perfilB=V.Perfil,comuB=V.Comunidade;
V.Perfil=()=>`<div class="card on" style="margin-top:16px"><div class="row"><h2>Offly Wrapped</h2><button data-z="wrap">Ver meu mês</button></div></div>`+perfilB();
V.Comunidade=()=>(chat===null?`<div class="card on" style="margin-top:16px"><div class="row"><h2>Desafio coletivo</h2><button data-z="desafio">Ver</button></div></div>`:"")+comuB();
addEventListener("click",e=>{const b=e.target.closest("[data-z]");if(!b)return;const {z,v}=b.dataset,ir={wrap:"Wrap",perfil:"Perfil",comu:"Comunidade",desafio:"Desafio",parc:"Parceiro"}[z];
if(ir){s.tab=ir;tela=0;card="";aceno=""}
if(z==="mes"){mes=+v;tela=0;card=""}if(z==="prox")tela++;if(z==="ant")tela--;
if(z==="inc"){incluir=incluir.includes(+v)?incluir.filter(x=>x!==+v):[...incluir,+v];card=""}if(z==="card")card=story();
if(z==="fim")U.desaf={...(U.desaf||PADRAO),fim:true};
if(z==="cria"){const nome=$("dn").value.trim(),meta=+$("dm").value;if(!nome||!(meta>0)){e.stopPropagation();b.textContent="Preencha nome e meta";return};U.desaf={nome,desc:$("dd").value.trim(),meta,un:$("du").value,dias:+$("dt").value,premio:50,inicio:Date.now(),feito:0,fim:false}}
if(z==="amigo"){quem=v;s.tab="Amigo";scrollTo(0,0)}if(z==="convn"){U.parc={nome:quem,ok:false,oculto:[]};s.tab="Parceiro";scrollTo(0,0)}
if(z==="conv")U.parc={nome:s.amigos[+v][0],ok:false,oculto:[]};if(z==="aceita")U.parc.ok=true;if(z==="desfaz")delete U.parc;
if(z==="comp"){const o=U.parc.oculto;U.parc.oculto=o.includes(+v)?o.filter(x=>x!==+v):[...o,+v]}
if(z==="incentiva")aceno=`Incentivo para ${esc(U.parc.nome)} simulado.`;
grava();draw();if(ir||z==="cria"||z==="fim")scrollTo(0,0)},true);
draw();
