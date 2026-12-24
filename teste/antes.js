// Marca a versão de teste e guarda os dados dela separados dos do app principal
window.TESTE=true;
for(const f of ["getItem","setItem","removeItem"]){const o=Storage.prototype[f];Storage.prototype[f]=function(k,...r){return o.call(this,"teste_"+k,...r)}}
// Recomeça do zero, com a apresentação, em dois casos: link com ?novo no fim ou teste iniciado numa versão antiga.
// Aumentar VERSAO faz todos recomeçarem; usar só quando a apresentação ou o aceite mudarem muito.
const VERSAO=2;
try{const t=JSON.parse(localStorage.getItem("offly_teste")),novo=new URLSearchParams(location.search).has("novo");
if(novo||(t?t.versao!==VERSAO:localStorage.getItem("offly_perfil")))["offly_teste","offly_perfil","offly2","offly_atv"].forEach(k=>localStorage.removeItem(k));
if(novo)history.replaceState(null,"",location.pathname)}catch(e){}
