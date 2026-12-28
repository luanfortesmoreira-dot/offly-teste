// CHAVE DO VISUAL. "novo" = refinamento de dezembro de 2026 (css/novo.css e js/23 e 24). "antigo" = visual anterior.
// Para voltar para todos, troque a palavra abaixo. Para comparar só no seu aparelho, abra o link com ?visual=antigo ou ?visual=novo.
const VISUAL_PADRAO="novo";
let VISUAL=VISUAL_PADRAO;
try{const q=new URLSearchParams(location.search).get("visual");if(q==="antigo"||q==="novo")localStorage.setItem("offly_visual",q);VISUAL=localStorage.getItem("offly_visual")||VISUAL_PADRAO}catch(e){}
if(VISUAL==="novo")document.write('<link rel="stylesheet" href="css/novo.css'+(document.currentScript.src.match(/\?.*$/)||[""])[0]+'">');
