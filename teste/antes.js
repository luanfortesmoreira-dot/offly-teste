// Marca a versão de teste e guarda os dados dela separados dos do app principal
window.TESTE=true;
for(const f of ["getItem","setItem","removeItem"]){const o=Storage.prototype[f];Storage.prototype[f]=function(k,...r){return o.call(this,"teste_"+k,...r)}}
// Recomeça do zero, com a apresentação, em dois casos: link com ?novo no fim ou teste iniciado numa versão antiga.
// Aumentar VERSAO faz todos recomeçarem; usar só quando a apresentação ou o aceite mudarem muito.
const VERSAO=2;
// O navegador pode guardar uma cópia antiga da página. Compara com versao.txt (criado por publicar.sh) e, se mudou, abre a nova.
const BUSCA=new URLSearchParams(location.search);
if(window.PAGINA){const t0=Date.now();fetch("versao.txt?t="+t0,{cache:"no-store"}).then(r=>r.ok?r.text():"").then(v=>{v=v.trim();
if(/^\d+$/.test(v)&&v!==PAGINA&&BUSCA.get("v")!==v&&Date.now()-t0<5000)location.replace(location.pathname+"?v="+v+(BUSCA.has("novo")?"&novo":""))}).catch(()=>{})}
try{const t=JSON.parse(localStorage.getItem("offly_teste")),novo=BUSCA.has("novo");
if(novo||(t?t.versao!==VERSAO:localStorage.getItem("offly_perfil")))["offly_teste","offly_perfil","offly2","offly_atv"].forEach(k=>localStorage.removeItem(k));
if(novo||BUSCA.has("v"))history.replaceState(null,"",location.pathname)}catch(e){}
