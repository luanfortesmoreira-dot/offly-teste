// Marca a versão de teste e guarda os dados dela separados dos do app principal
window.TESTE=true;
for(const f of ["getItem","setItem","removeItem"]){const o=Storage.prototype[f];Storage.prototype[f]=function(k,...r){return o.call(this,"teste_"+k,...r)}}
