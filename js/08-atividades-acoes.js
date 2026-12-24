function publica(){const [n,b]=F.atv.split(":"),nome=n.startsWith("Outr")?String(F.nome||"").trim():n,min=Math.round(+F.min),h=U.atv.filter(a=>hoje(a.ts)===hoje(Date.now()));
if(!nome||!(min>=10&&min<=600)||!F.foto||!F.tipo)return "Preencha atividade, duração (10 a 600 min), foto e forma de publicação.";
if(h.some(a=>a.nome.toLowerCase()===nome.toLowerCase()))return "Essa atividade já foi registrada hoje.";
if(U.atv.some(a=>a.foto===F.foto))return "Essa foto já foi usada.";
const pts=Math.max(0,Math.min(Math.round(+b*Math.min(min,120)/30),60,100-h.reduce((t,a)=>t+a.pts,0)));
U.atv.push({ts:Date.now(),nome,min,pts,tipo:F.tipo,foto:F.foto,leg:F.leg||""});
if(!grava()){U.atv.pop();return "Sem espaço neste navegador. Exclua publicações antigas."}
F={};return `Atividade registrada: +${pts} pontos.${pts?"":" Limite diário de 100 pontos atingido."}`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-t],[data-x]");if(!b)return;const {x,v,t}=b.dataset;
if(t){aviso="";ver=null;apagar=false}
if(x==="reg")F={reg:1};if(x==="atv")F={atv:v,reg:1};if(x==="cancela")F=F.atv?{reg:1}:{};if(x==="ex"){U.semEx=!U.semEx;grava()}if(x==="tipo")F.tipo=v;
if(x==="publica")aviso=publica();else if(x)aviso="";
if(x==="ver")ver=+v;
if(x==="del"){const a=U.atv.find(a=>a.ts===+v);delete a.foto;grava()}
if(x==="salva")aviso=grava()?"":"Não foi possível salvar.";
if(x==="apaga"){if(apagar){try{["offly_atv","offly_perfil","offly2"].forEach(k=>localStorage.removeItem(k))}catch(e){}location.reload();return}apagar=true}
draw();if(["reg","atv","publica"].includes(x))scrollTo(0,0)});
document.addEventListener("input",e=>{const d=e.target.dataset;if(d.c)F[d.c]=e.target.value;if(d.u)U[d.u]=d.u==="user"?e.target.value.toLowerCase().replace(/[^a-z0-9_.]/g,""):e.target.value});
document.addEventListener("change",e=>{const k=e.target.dataset.f,f=k&&e.target.files[0];if(!f)return;const img=new Image(),url=URL.createObjectURL(f);
img.onload=()=>{const r=Math.min(1,640/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=img.width*r;c.height=img.height*r;c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);const data=c.toDataURL("image/jpeg",.7);if(k==="perfil"){U.foto=data;grava()}else F.foto=data;draw()};
img.onerror=()=>{aviso="Não consegui abrir essa imagem.";draw()};img.src=url});
