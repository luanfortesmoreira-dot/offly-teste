U.sessoes=U.sessoes||[];U.miss=U.miss||{};U.fav=U.fav||[];
const nomes=g=>Object.entries(CAT).filter(c=>g.test(c[0])).flatMap(c=>c[1].split(",").map(x=>x.split(":")[0]));
const atvHoje=d=>U.atv.filter(a=>hoje(a.ts)===d),sesHoje=d=>U.sessoes.filter(a=>hoje(a.ts)===d),somaMin=l=>l.reduce((t,a)=>t+a.min,0);
// ícone, nome, descrição, pontos, meta, progresso, destino, respostas que combinam
const MIS={mov:["🏃","Movimente-se","20 minutos de atividade física",5,20,d=>somaMin(atvHoje(d).filter(a=>nomes(/Esportes|Movimento|Natureza/).includes(a.nome))),"Fora",/exerc/],
foco:["🎯","Momento de foco","Uma sessão de foco de 25 minutos",5,25,d=>Math.max(0,...sesHoje(d).map(a=>a.min)),"Foco",/foco|concentra|produtividade|Estudar/],
ler:["📚","Página virada","15 minutos de foco em leitura",5,15,d=>somaMin(sesHoje(d).filter(a=>a.cat==="Leitura")),"Foco",/Ler mais|Dormir/],
fora:["🌿","Porta afora","Registre uma atividade fora da tela",5,1,d=>atvHoje(d).length,"Fora",/fora das telas|qualidade/],
gente:["🤝","Gente de verdade","Registre uma atividade social",5,1,d=>atvHoje(d).filter(a=>nomes(/Social/).includes(a.nome)).length,"Fora",/amigos/],
pausa:["⏸️","Respire antes","Antes de abrir um app de vídeos, faça 15 minutos de foco",3,15,d=>Math.max(0,...sesHoje(d).map(a=>a.min)),"Foco",/autocontrole|diminuir|procrastin/]};
function missoes(){const d=hoje(Date.now());if(!U.miss[d]){const txt=[].concat(P.r.planos||[],P.r.motivos||[],P.r.objetivo||[]).join(" "),dia=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/DIA);
U.miss[d]={ids:Object.keys(MIS).map((k,i)=>[k,(MIS[k][7].test(txt)?0:3)+(i+dia)%6]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(x=>x[0]),ok:[]};grava()}return U.miss[d]}
function bonus(){const d=hoje(Date.now()),m=missoes();let novo=false;m.ids.forEach(k=>{if(!m.ok.includes(k)&&MIS[k][5](d)>=MIS[k][4]){m.ok.push(k);novo=true}});if(novo)grava();
return Object.values(U.miss).flatMap(x=>x.ok).reduce((t,k)=>t+MIS[k][3],0)+U.sessoes.reduce((t,a)=>t+a.pts,0)}
const feitos=()=>new Set([...U.atv,...U.sessoes].map(a=>hoje(a.ts)));
function sequencia(){const f=feitos();let n=0,d=new Date();if(!f.has(d.toDateString()))d.setDate(d.getDate()-1);while(f.has(d.toDateString())){n++;d.setDate(d.getDate()-1)}return n}
function maior(){let m=0,n=0,a=0;[...feitos()].map(x=>+new Date(x)).sort((x,y)=>x-y).forEach(t=>{n=a&&Math.round((t-a)/DIA)===1?n+1:1;a=t;m=Math.max(m,n)});return m}
