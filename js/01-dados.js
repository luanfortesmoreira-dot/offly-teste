let P={r:{},i:0};try{P=JSON.parse(localStorage.getItem("offly_perfil"))||P}catch(e){}
const esc=t=>String(t).replace(/[&<>"]/g,c=>"&#"+c.charCodeAt(0)+";");
// idade: faixa do cadastro antigo; maior: resposta à confirmação feita ao abrir o chat
const menor=()=>P.r.idade==="Menos de 18 anos"||P.r.maior===false;
const saud=()=>{const h=new Date().getHours();return h<12?"Bom dia":h<18?"Boa tarde":"Boa noite"};
let s={tab:"Hoje",lim:60,uso:0,premium:false,grupos:[],turmas:[],aberto:null,cat:"Tudo",cursos:[],serie:0,desafio:true,amigos:[["Marina",31],["Caio",48],["Bia",72]]};
try{s={...s,...JSON.parse(localStorage.getItem("offly2"))}}catch(e){}
s.cursos=s.cursos.filter(i=>i!==4);if(s.cat==="Sedução")s.cat="Tudo";
const $=i=>document.getElementById(i);
// nome, membros, média min/dia, líder, minutos do líder
const G=[["Foco nos estudos",48,52,"Marina",18],["Universitários BH",312,71,"Caio",12],["Vestibular sem scroll",190,64,"Bia",15],["Corrida e rotina",87,45,"Davi",9],["Leitores noturnos",54,39,"Lia",11],["Devs offline",121,58,"Rafa",21],["Futebol de quarta",76,49,"Igor",16],["Trilhas e natureza",143,41,"Sofia",8]];
// série, meta, valor atual (começa em 0), níveis. Séries que dependem do tempo de tela ficam em 0 até existir medição real
const A=[["Dias dentro do limite","dias",0,[1,3,7,14,21,30,60,90,180,365]],["Sequência sem estourar","dias seguidos",0,[2,3,5,7,10,14,21,30,60,100]],["Tempo recuperado","minutos",0,[30,60,180,300,600,1200,3000,6000,12000,30000]],["Desafios concluídos","desafios",0,[1,3,5,10,15,20,30,40,50,75]],["1º lugar na comunidade","dias em 1º",0,[1,3,7,14,21,30,45,60,90,180]],["Pódio na comunidade","dias no top 3",0,[1,3,7,14,21,30,60,90,180,365]],["Amigos no Offly","amigos",0,[1,3,5,8,10,15,20,30,40,50]],["Metas diárias cumpridas","metas",0,[1,3,7,15,30,45,60,90,180,365]],["Metas semanais batidas","semanas",0,[1,2,3,4,6,8,12,24,36,52]],["Cursos resgatados","cursos",0,[1,2,3,4,5,6,7,8,10,11]]];
const NOMES=["Largada,Trinca,Semana limpa,Quinzena firme,Três semanas,Mês no azul,Bimestre blindado,Trimestre leve,Meio ano livre,Um ano inteiro".split(","),"Dobradinha,Embalo,Mão firme,Sete de ouro,Dez na linha,Casca grossa,Rotina de ferro,Muralha,Inabalável,Centenário".split(","),"Respiro,Intervalo ganho,Três horas suas,Tarde livre,Turno recuperado,Quase um dia,Dois dias de volta,Quatro dias de vida,Uma semana e tanto,Dono do relógio".split(","),"Estreia,Tomou gosto,Competidor,Casca de atleta,Figura carimbada,Veterano,Osso duro,Caçador de desafios,Máquina de provas,Invicto de espírito".split(","),"Topo por um dia,Defensor do topo,Semana de rei,Duas voltas na frente,Líder nato,Dono do mês,Coroa firme,Dinastia,Era de ouro,Intocável".split(","),"Subiu ao pódio,Bronze teimoso,Semana de medalha,Presença de prata,Três semanas no alto,Figura do mês,Elite do grupo,Trimestre premiado,Parede de medalhas,Hall da fama".split(","),"Dupla,Trio parada dura,Time de cinco,Galera reunida,Turma fechada,Rede forte,Ponto de encontro,Agitador,Embaixador,Multidão offline".split(","),"Alvo certo,Mira boa,Sete acertos,Pontaria afiada,Mês certeiro,Precisão,Sem desvio,Atirador de elite,Disciplina total,Ano na mosca".split(","),"Semana fechada,Bis,Tripleta,Mês redondo,Seis de seis,Dois meses fortes,Estação vencida,Semestre de aço,Nove meses firmes,Volta ao sol".split(","),"Matrícula,Curioso,Estudioso,Repertório,Poliglota de hobbies,Colecionador,Mente aberta,Enciclopédia,Sábio,Mestre de tudo".split(",")];
// os 3 primeiros amigos são exemplos e não contam
const atualiza=()=>{A[6][2]=Math.max(0,s.amigos.length-3);A[9][2]=s.cursos.length};
const feitas=()=>(atualiza(),A).flatMap(a=>a[3].map((m,i)=>a[2]>=m?(i+1)*50:0)).filter(x=>x);
const pontos=()=>feitas().reduce((a,b)=>a+b,0)+(typeof ganhos==="function"?ganhos():0)+(typeof extra==="function"?extra():0)-s.cursos.reduce((t,i)=>t+C[i][2],0);
// categoria, curso, pontos, premium
const C=[["Línguas","Inglês para conversar",600,0],["Línguas","Espanhol do zero",500,0],["Esportes","Comece a correr",400,0],["Esportes","Tênis: fundamentos",900,1],["Sedução","Confiança e paquera com respeito",800,1],["História","História do Brasil",500,0],["Escolar","Redação para o Enem",600,0],["Universitário","Excel e finanças",700,0],["Universitário","Oratória em apresentações",900,1],["Cinema","Como ler um filme",500,0],["Cinema","Roteiro de curtas",1200,1]];
const base=()=>[20,45,90,150,240,330,110]["Menos de 30|Entre 30|Entre 1 e|Entre 2|Entre 3|Mais de 5|Não sei".split("|").findIndex(k=>String(P.r.tempo).startsWith(k))]||110;
const METAS=[15,30,60,120,150];
const meta=()=>s.meta||({"15 minutos":15,"30 minutos":30,"1 hora":60,"2 horas":120,"Mais de 2 horas":150})[P.r.meta]||30;
const alvo=()=>Math.max(15,base()-meta());
const dias=()=>[.9,.8,.84,.66,.5,.4].map(f=>Math.round(base()*f)).concat(s.uso);
const poupado=()=>dias().map(x=>Math.max(0,base()-x));
