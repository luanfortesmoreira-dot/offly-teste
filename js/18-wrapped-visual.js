const EMO={Corrida:"🏃",Academia:"🏋️",Leitura:"📚",Basquete:"🏀","Natação":"🏊",Caminhada:"🚶",Futebol:"⚽"},em=n=>EMO[n]||"✨";
slides=function(){const [n,rec,fora,fav,top,[ses,h,maiorS],[mis,dp,dc,conq],[antes,agora]]=MESES[mes];
const e=x=>`<div class="emo">${x}</div>`,big=(v,u)=>`<div class="big"><span data-n="${v}">${v}</span>${u||""}</div>`,pos=(i,a,b,w)=>`<div class="pos" style="--w:${w}%;animation-delay:${.2+i*.12}s">${a}<b>${b}</b></div>`;
return [["#1f8a52","#3b2a7a",`${e("🌱")}<h1>Seu mês fora da tela</h1><p>${n}. Veja tudo o que você conquistou.</p>`],
["#0f766e","#14532d",`${e("⏳")}<p>Você recuperou</p>${big(rec,"h")}<p>este mês. Dá para ver ${Math.floor(rec/2)} filmes inteiros. 🍿</p>`],
["#7c3aed","#0e7490",`<h1>Você experimentou 👀</h1><div>${top.map((a,i)=>`<span class="tag" style="animation-delay:${.2+i*.15}s">${em(a[0])} ${a[0]}</span>`).join("")}</div>`],
["#c2410c","#831843",`${e(em(fav))}<p>Sua favorita foi</p><h1>${fav}</h1>${top.slice(0,4).map((a,i)=>pos(i,`${["🥇","🥈","🥉","4º"][i]} ${a[0]}`,a[1]+"x",a[1]/top[0][1]*100)).join("")}`],
["#0369a1","#14532d",`${e("🏞️")}${big(fora,"h")}<p>vivendo experiências fora da tela.</p>`],
["#4338ca","#065f46",`${e("🎯")}${big(ses)}<p>sessões de foco, ${h} horas no total. A maior durou ${maiorS} minutos.</p>`],
["#a16207","#14532d",`<h1>Missões e desafios 🏆</h1>${[["✅ Missões",mis],["🤝 Desafios coletivos",dp],["🔥 Desafios concluídos",dc],["🎖️ Conquistas",conq]].map((x,i)=>pos(i,x[0],x[1],0)).join("")}`],
["#166534","#1e3a8a",`${e("📉")}<h1>Vídeos curtos por dia</h1>${pos(0,"Mês anterior",antes+" min",100)}${pos(1,"Este mês",agora+" min",agora/antes*100)}<p>${antes-agora} minutos a menos por dia.</p>`],
["#b45309","#4c1d95",`${e("⭐")}<h1>${mes?"Primeiro mês com 14 sessões de foco":"Você foi mais consistente que no mês passado"}</h1>`],
["#15803d","#0f766e",`${e("🚀")}<h1>Você está evoluindo</h1><p>Mais um mês vivendo além da tela.</p>`]]};
V.Wrap=()=>{const l=slides(),ult=tela>=l.length,x=l[tela];return `<button class="o" data-z="perfil" style="margin-top:16px">Voltar</button><div class="chips" style="margin-top:10px">${MESES.map((m,i)=>`<button class="${mes===i?"":"o"}" data-z="mes" data-v="${i}">${m[0]}</button>`).join("")}</div><div class="seg">${l.map((_,i)=>`<i class="${i<=tela?"on":""}"></i>`).join("")}</div>
${ult?`<h1>Compartilhar ✨</h1>${["Tempo recuperado","Atividades realizadas","Atividade favorita"].map((o,i)=>`<button class="op" data-z="inc" data-v="${i}" aria-pressed="${incluir.includes(i)}">${o}</button>`).join("")}<button data-z="card">Gerar card para Stories</button>${card?`<img class="foto" src="${card}" alt="Card do Offly Wrapped"><p class="m">Toque e segure a imagem para salvar.</p>`:""}`:`<div class="wr" style="--c1:${x[0]};--c2:${x[1]}">${x[2]}</div><p class="m">Offly Wrapped com registros de exemplo.</p>`}
<div class="row"><button class="o" data-z="ant" ${tela?"":"disabled"}>Anterior</button>${ult?"":`<button data-z="prox">Próximo</button>`}</div>`};
story=function(){const m=MESES[mes],c=document.createElement("canvas");c.width=1080;c.height=1920;const g=c.getContext("2d");
g.fillStyle="#0d100e";g.fillRect(0,0,1080,1920);[[980,160,"#22c55e"],[60,1780,"#7c3aed"],[0,500,"#0e7490"]].forEach(([x,y,cor])=>{const r=g.createRadialGradient(x,y,0,x,y,850);r.addColorStop(0,cor+"aa");r.addColorStop(1,cor+"00");g.fillStyle=r;g.fillRect(0,0,1080,1920)});
const face=(p,cor)=>{g.fillStyle=cor;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.fill()},cubo=(x,y,l)=>{const a=l*.87,b=l/2;face([[x,y-l],[x+a,y-b],[x,y],[x-a,y-b]],"#86ffbd");face([[x-a,y-b],[x,y],[x,y+l],[x-a,y+b]],"#35c977");face([[x+a,y-b],[x,y],[x,y+l],[x+a,y+b]],"#1f8a52")};
[[120,260,55],[215,315,55],[990,1690,48],[880,480,30]].forEach(q=>cubo(...q));
const txt=(t,x,y,px,cor,w=900)=>{g.textAlign="center";g.fillStyle=cor;g.font=`800 ${px}px Unbounded,sans-serif`;g.fillText(t,x,y,w)};
txt("Offly.",540,190,70,"#fff");txt("MEU MÊS",540,370,110,"#fff");txt("FORA DA TELA",540,480,82,"#4dfa9a");txt(m[0],540,560,38,"#b9d8c6");
[["⏳",m[1]+" h","recuperadas"],["🔥",m[4].reduce((t,a)=>t+a[1],0),"atividades"],[em(m[3]),m[3],"minha favorita"]].filter((x,i)=>incluir.includes(i)).forEach((x,i)=>{const y=640+i*340;g.fillStyle="#ffffff17";g.beginPath();g.roundRect(90,y,900,300,56);g.fill();txt(x[0],230,y+190,110,"#fff");txt(x[1],630,y+165,100,"#4dfa9a",600);txt(x[2],630,y+240,36,"#f4fff9",600)});
txt("Menos tempo rolando.",540,1760,44,"#fff");txt("Mais tempo vivendo. 🌱",540,1830,44,"#4dfa9a");return c.toDataURL("image/png")};
document.fonts&&document.fonts.load("800 40px Unbounded").catch(()=>{});
let contou="";new MutationObserver(()=>{const el=document.querySelector(".wr [data-n]"),k=mes+"-"+tela;if(!el||k===contou)return;contou=k;const v=+el.dataset.n,t0=performance.now(),p=t=>{const q=Math.max(0,Math.min(1,(t-t0)/900));el.textContent=Math.round(v*q);if(q<1)requestAnimationFrame(p)};requestAnimationFrame(p)}).observe($("v"),{childList:true});
