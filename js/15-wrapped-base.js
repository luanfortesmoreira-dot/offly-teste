let tela=0,mes=0,incluir=[0,1,2],card="",aceno="";
const MESES=[["Dezembro 2026",18,24,"Corrida",[["Corrida",9],["Academia",7],["Leitura",5],["Basquete",3],["Natação",2]],[22,11,90],[46,3,2,7],[95,62]],["Novembro 2026",11,15,"Academia",[["Academia",6],["Caminhada",5],["Leitura",4],["Futebol",2]],[14,7,45],[31,2,1,4],[118,95]]];
const linha=(a,b)=>`<div class="row"><span>${a}</span><b>${b}</b></div>`,num=(n,t)=>`<div class="num">${n}</div><p>${t}</p>`,barra=(a,v,max)=>`${linha(a,v)}<progress max="${max}" value="${v}"></progress>`;
const sair=`<button class="o" data-z="comu" style="margin-top:16px">Voltar</button>`,aviso_ex='<p class="m">Demonstração com registros inventados. Nada é enviado a outras pessoas.</p>';
function slides(){const [n,rec,fora,fav,top,[ses,h,maiorS],[mis,dp,dc,conq],[antes,agora]]=MESES[mes];return [
`<h1 class="num">Seu mês fora da tela.</h1><p>${n}. Veja tudo o que você conquistou.</p>`,
num(rec+" h","Você recuperou este mês."),
`<h1>Você experimentou</h1><div class="chips" style="flex-wrap:wrap">${top.map(a=>`<button class="o">${a[0]}</button>`).join("")}</div>`,
`<h1>${fav} foi sua atividade favorita.</h1>${top.map(a=>barra(a[0],a[1],top[0][1])).join("")}`,
num(fora+" h","vivendo experiências fora da tela."),
num(ses,`sessões de foco, ${h} horas no total. A maior durou ${maiorS} minutos.${mes?"":" Foram 8 a mais que no mês anterior."}`),
`<h1>Missões e desafios</h1>${linha("Missões concluídas",mis)}${linha("Desafios coletivos",dp)}${linha("Desafios concluídos",dc)}${linha("Conquistas desbloqueadas",conq)}`,
`<h1>Vídeos curtos por dia</h1>${barra("Mês anterior, min",antes,antes)}${barra("Este mês, min",agora,antes)}`,
num("⭐",mes?"Destaque: seu primeiro mês com 14 sessões de foco.":"Você foi mais consistente do que no mês passado."),
`<h1 class="num">Você está evoluindo.</h1><p>Mais um mês vivendo além da tela.</p>`]}
function story(){const m=MESES[mes],c=document.createElement("canvas");c.width=1080;c.height=1920;const g=c.getContext("2d");g.fillStyle="#121312";g.fillRect(0,0,1080,1920);g.textAlign="center";
const esc_=(t,y,px,cor)=>{g.fillStyle=cor;g.font=`700 ${px}px sans-serif`;g.fillText(t,540,y,960)};
esc_("Offly.",200,80,"#fff");esc_(m[0],290,48,"#4dfa9a");
[[m[1]+" h","de tempo recuperado"],[m[4].reduce((t,a)=>t+a[1],0),"atividades realizadas"],[m[3],"atividade favorita"]].filter((x,i)=>incluir.includes(i)).forEach((x,i)=>{esc_(x[0],560+i*330,150,"#4dfa9a");esc_(x[1],640+i*330,48,"#b9d8c6")});
esc_("Menos tempo rolando. Mais tempo vivendo.",1780,44,"#fff");return c.toDataURL("image/png")}
V.Wrap=()=>{const l=slides(),ult=tela===l.length;return `${sair.replace('"comu"','"perfil"')}<div class="chips" style="margin-top:10px">${MESES.map((m,i)=>`<button class="${mes===i?"":"o"}" data-z="mes" data-v="${i}">${m[0]}</button>`).join("")}</div><p class="m">Offly Wrapped com registros inventados.</p>
${ult?`<h1>Compartilhar</h1>${["Tempo recuperado","Atividades realizadas","Atividade favorita"].map((o,i)=>`<button class="op" data-z="inc" data-v="${i}" aria-pressed="${incluir.includes(i)}">${o}</button>`).join("")}<button data-z="card">Gerar card para Stories</button>${card?`<img class="foto" src="${card}" alt="Card do Offly Wrapped"><p class="m">Toque e segure a imagem para salvar.</p>`:""}`:`<progress max="${l.length}" value="${tela+1}"></progress><div class="card on slide in">${l[tela]}</div>`}
<div class="row"><button class="o" data-z="ant" ${tela?"":"disabled"}>Anterior</button>${ult?"":`<button data-z="prox">Próximo</button>`}</div>`};
