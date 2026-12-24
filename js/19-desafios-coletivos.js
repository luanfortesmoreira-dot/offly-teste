// desafios coletivos
U.desafios=U.desafios||[];
const novoN=()=>({nome:"",desc:"",meta:"",un:"horas",dias:7,conv:[]});let N=novoN(),modo="novo",sel=0,erro="";
// totais acumulados; cada desafio guarda os valores do início e conta só o que veio depois
const totais=()=>{const p=feitas().reduce((a,b)=>a+b,0)+ganhos()+extra();return{"missões":Object.values(U.miss).flatMap(x=>x.ok).length,"pontos":p}};
U.desafios.forEach(d=>{d.ini=d.ini||totais()});grava();
const contrib=d=>{const t=totais();const a=U.atv.filter(x=>x.ts>=d.id),f=U.sessoes.filter(x=>x.ts>=d.id);return Math.round(({"horas":somaMin(a)/60,"horas de foco":somaMin(f)/60,"atividades":a.length,"missões":t["missões"]-d.ini["missões"],"pontos":t.pontos-d.ini.pontos}[d.un]||0)*10)/10};
const volta2=`<button class="o" data-q="volta" style="margin-top:16px">Voltar</button>`;
V.Comunidade=()=>{if(chat!==null&&s.grupos.includes(chat))return comuB();const meus=U.desafios.length?`<h2>Seus desafios</h2>${U.desafios.map((d,i)=>`<div class="card on"><div class="row"><div><h2>🤝 ${esc(d.nome)}</h2><span class="m">${d.conv.length+1} participantes, ${d.fim?"encerrado":d.dias+" dias"}</span></div><button class="o" data-q="ver" data-v="${i}">Abrir</button></div></div>`).join("")}`:"";
return `<div style="text-align:right;margin-top:16px"><button data-q="novo">+ Criar desafio coletivo</button></div>`+comuB().replace("<h2>Comunidades</h2>",()=>meus+"<h2>Comunidades</h2>")};
V.Desafio=()=>{if(modo==="novo"){if(!podeDesafio())return `${volta2}<h1>🔒 Criar desafio coletivo</h1><div class="card"><p>No plano gratuito, só o criador do grupo pode criar um desafio coletivo. Crie seu grupo de amigos ou conheça o Premium.</p></div><button data-g="novo">Criar grupo de amigos</button> <button class="o" data-a="ir">Conhecer o Premium</button>`;
const campo=(k,l,t)=>`<input class="campo" type="${t||"text"}" data-campo="${k}" aria-label="${l}" placeholder="${l}" maxlength="80" value="${esc(N[k])}">`,op=(k,l,f)=>`<select data-campo="${k}" aria-label="${k}">${l.map(x=>`<option value="${x}" ${String(N[k])===String(x)?"selected":""}>${f(x)}</option>`).join("")}</select>`;
return `${volta2}<h1>Criar desafio coletivo</h1><div class="card">${campo("nome","Nome do desafio")}${campo("desc","Descrição")}${campo("meta","Meta numérica","number")}${op("un",["horas","horas de foco","atividades","missões","pontos"],x=>x)}${op("dias",[3,7,14,30],x=>x+" dias")}</div><div class="card"><h2>Quem vai participar?</h2>${s.amigos.filter(a=>s.premium||s.turmas.some(g=>g.membros.includes(a[0]))).map(a=>`<button class="op" data-q="conv" data-v="${esc(a[0])}" aria-pressed="${N.conv.includes(a[0])}">${N.conv.includes(a[0])?"✓ ":"+ "}${esc(a[0])}</button>`).join("")}</div><p role="alert">${erro}</p><button data-q="cria">Criar desafio</button>`}
const d=U.desafios[sel],eu=contrib(d),pct=Math.min(100,Math.round(eu/d.meta*100));
return `${volta2}<h1>${esc(d.nome)}</h1><p>${esc(d.desc)}</p><div class="card on">${barra(`Meta coletiva: ${d.meta} ${d.un}`,eu,d.meta)}${linha("Progresso",pct+"%")}${linha("Tempo restante",d.fim?"Encerrado":Math.max(0,Math.ceil((d.id+d.dias*DIA-Date.now())/DIA))+" dias")}</div><div class="card"><h2>Participantes</h2>${linha("Você",eu+" "+d.un)}${d.conv.map(n=>linha(esc(n),"Convite simulado")).join("")}</div>${!d.fim?`<button class="o" data-q="fim">Encerrar desafio</button>`:""}`};
document.addEventListener("input",e=>{const k=e.target.dataset.campo;if(k)N[k]=e.target.value});
document.addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(!b)return;const {q,v}=b.dataset;erro="";
if(q==="novo"){modo="novo";N=novoN();const g=s.turmas[v??(s.premium?-1:0)];if(g)N.conv=[...g.membros];s.tab="Desafio"}if(q==="ver"){modo="ver";sel=+v;s.tab="Desafio"}if(q==="volta")s.tab="Comunidade";
if(q==="conv")N.conv=N.conv.includes(v)?N.conv.filter(x=>x!==v):[...N.conv,v];
if(q==="cria"&&podeDesafio()){if(!N.nome.trim()||!(+N.meta>0)||!N.conv.length)erro="Preencha o nome e a meta e convide pelo menos uma pessoa.";else{U.desafios.push({...N,nome:N.nome.trim(),meta:+N.meta,dias:+N.dias,id:Date.now(),ini:totais()});s.tab="Comunidade"}}
if(q==="fim")U.desafios[sel].fim=true;
grava();draw();if(["novo","ver","volta"].includes(q)||q==="cria"&&!erro)scrollTo(0,0)});
draw();
