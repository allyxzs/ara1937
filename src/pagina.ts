// Trilingual page (EN default, PT, ES).
export const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1937 — Budget Grocery Planner</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#f8fafc;
background:radial-gradient(900px 520px at 10% -10%,#facc1533,transparent),radial-gradient(820px 520px at 112% 112%,#facc1526,transparent),#07090d;min-height:100vh}
.wrap{max-width:980px;margin:auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill strong{padding:8px 12px;letter-spacing:.08em}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#e2e8f0;font-weight:700;cursor:pointer}
.pill button.on{background:#facc15;color:#111827}
h1{font-size:clamp(30px,5vw,54px);margin:22px 0 6px;line-height:1.05}
.sub{color:#cbd5e1;max-width:760px;line-height:1.6;margin:0}
.card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.13);border-radius:26px;padding:22px;backdrop-filter:blur(14px);margin-top:18px;box-shadow:0 24px 60px rgba(0,0,0,.35)}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin-top:18px}
.kpi{border-radius:22px;padding:18px;background:linear-gradient(150deg,rgba(255,255,255,.10),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.13)}
.kpi small{color:#a8b3c2;text-transform:uppercase;letter-spacing:.09em;font-weight:700}
.kpi b{display:block;font-size:44px;margin-top:6px;color:#facc15}
h2{margin:0 0 14px;font-size:22px}
.row{display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:space-between;align-items:center;padding:13px 16px;border-radius:16px;background:rgba(255,255,255,.055);margin-top:10px;border:1px solid rgba(255,255,255,.07)}
.row .d{color:#a8b3c2}.tag{border-radius:999px;padding:4px 12px;font-weight:800;font-size:13px;background:#facc152e;color:#facc15;border:1px solid #facc1566}
textarea{width:100%;min-height:130px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:#0b0f16;color:#f1f5f9;padding:14px;font-family:ui-monospace,monospace;font-size:13px}
.btn{border:0;border-radius:999px;padding:13px 26px;font-weight:800;background:#facc15;color:#111827;cursor:pointer;margin-top:12px;font-size:16px}
.note{color:#9fb0c3;font-size:14px;line-height:1.6;margin-top:16px}

.receipt{max-width:460px;margin:auto;background:#f8f5ec;color:#1f2937;border-radius:6px;padding:26px 24px;font-family:ui-monospace,monospace;box-shadow:0 24px 50px rgba(0,0,0,.45)}
.receipt h3{text-align:center;margin:0 0 4px;letter-spacing:.12em}
.rline{display:flex;justify-content:space-between;gap:14px;border-bottom:1px dashed #b6ad97;padding:9px 0;font-size:14px}
.rtotal{display:flex;justify-content:space-between;font-weight:800;font-size:19px;border-top:3px double #1f2937;margin-top:12px;padding-top:12px}
.zig{height:12px;background:linear-gradient(45deg,transparent 33.3%,#f8f5ec 33.3%,#f8f5ec 66.6%,transparent 66.6%),linear-gradient(-45deg,transparent 33.3%,#f8f5ec 33.3%,#f8f5ec 66.6%,transparent 66.6%);background-size:16px 32px;max-width:460px;margin:auto}

</style></head><body><div class="wrap">
<header><div class="pill"><strong>ARA 1937</strong></div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<div class="kpis">
<div class="kpi"><small data-i18n="k1"></small><b id="k1">–</b></div>
<div class="kpi"><small data-i18n="k2"></small><b id="k2">–</b></div>
<div class="kpi"><small data-i18n="k3"></small><b id="k3">–</b></div></div>
<section class="card"><h2 data-i18n="hero"></h2><div id="hero"></div></section>
<section class="card"><h2 data-i18n="results"></h2><div id="rows"></div></section>
<section class="card"><h2 data-i18n="try"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input" spellcheck="false"></textarea><br>
<button class="btn" id="run" data-i18n="run"></button><p id="msg" class="note" role="status"></p></section>
<p class="note" data-i18n="limits"></p></div>
<script>
const I18N={"en":{"try":"Try your own data","run":"Run planner","results":"Results in detail","ok":"Planner updated with your data.","err":"Invalid JSON or values — check the example format.","title":"Budget Grocery Planner","hero":"Receipt tape — best price per unit","subtitle":"Compare grocery offers by price per 100 g, 100 ml or unit and build the cheapest basket within budget. Private, offline, trilingual.","k1":"Products","k2":"Basket total","k3":"Avg saving","tryhint":"Paste JSON like the example with budget and offers (product, brand, price, amount, unit) and compare locally.","limits":"Prices are the ones you type in. The planner does not fetch store prices and cannot judge quality or freshness — check labels and expiry dates.","receipt":"BEST BASKET","best":"best unit price"},"pt":{"try":"Teste com seus dados","run":"Rodar planejador","results":"Resultados em detalhe","ok":"Planejador atualizado com seus dados.","err":"JSON ou valores inválidos — confira o formato do exemplo.","title":"Planejador de Mercado Econômico","hero":"Fita de caixa — melhor preço por unidade","subtitle":"Compare ofertas de mercado por preço a cada 100 g, 100 ml ou unidade e monte a cesta mais barata dentro do orçamento. Privado, offline, trilíngue.","k1":"Produtos","k2":"Total da cesta","k3":"Economia média","tryhint":"Cole JSON como o exemplo com budget e offers (product, brand, price, amount, unit) e compare localmente.","limits":"Os preços são os que você digita. O planejador não busca preços de lojas e não julga qualidade nem frescor — confira rótulos e validades.","receipt":"CESTA VENCEDORA","best":"melhor preço unitário"},"es":{"try":"Prueba con tus datos","run":"Ejecutar planificador","results":"Resultados en detalle","ok":"Planificador actualizado con tus datos.","err":"JSON o valores no válidos — revisa el formato del ejemplo.","title":"Planificador de Compras Económicas","hero":"Cinta de recibo — mejor precio por unidad","subtitle":"Compara ofertas por precio cada 100 g, 100 ml o unidad y arma la cesta más barata dentro del presupuesto. Privado, sin conexión, trilingüe.","k1":"Productos","k2":"Total de la cesta","k3":"Ahorro medio","tryhint":"Pega JSON como el ejemplo con budget y offers (product, brand, price, amount, unit) y compara localmente.","limits":"Los precios son los que escribes. El planificador no busca precios de tiendas y no juzga calidad ni frescura: revisa etiquetas y vencimientos.","receipt":"CESTA GANADORA","best":"mejor precio unitario"}};
let lang=localStorage.getItem("ara1937-lang")||"en"; if(!I18N[lang])lang="en";
let data=null;
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]);
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
function render(){const t=I18N[lang];
 ["k1","k2","k3"].forEach((k,i)=>document.getElementById(k).textContent=data.kpis[i]);
 document.getElementById("hero").innerHTML=heroHTML(data.rows,t);
 document.getElementById("rows").innerHTML=data.rows.map(r=>
  '<div class="row"><strong>'+esc(r.name)+'</strong><span class="d">'+esc(r.detail)+'</span><span class="tag">'+esc(t[r.tag]||r.tag)+'</span></div>').join("");}

function heroHTML(rows,t){return '<div class="receipt"><h3>'+esc(t.receipt)+'</h3>'+
 rows.map(r=>'<div class="rline"><span>'+esc(r.name)+'</span><strong>'+Number(r.value).toFixed(2)+'</strong></div>').join("")+
 '<div class="rtotal"><span>'+esc(t.best)+'</span><span>'+esc(t.receipt)+'</span></div></div><div class="zig"></div>';}

document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1937-lang",lang);apply();});
document.getElementById("run").onclick=async()=>{try{
 const r=await fetch("/api/compare",{method:"POST",headers:{"Content-Type":"application/json"},body:document.getElementById("input").value});
 if(!r.ok)throw new Error(await r.text()); data=await r.json(); render();
 document.getElementById("msg").textContent=I18N[lang].ok;}
 catch(e){document.getElementById("msg").textContent=I18N[lang].err;}};
document.getElementById("input").value=JSON.stringify({"budget": 80, "offers": [{"product": "Rice", "brand": "A", "price": 24.9, "amount": 5, "unit": "kg"}, {"product": "Rice", "brand": "B", "price": 5.9, "amount": 1, "unit": "kg"}, {"product": "Coffee", "brand": "A", "price": 18.9, "amount": 500, "unit": "g"}, {"product": "Coffee", "brand": "B", "price": 10.5, "amount": 250, "unit": "g"}]},null,2);
fetch("/api/demo").then(r=>r.json()).then(d=>{data=d;apply();}).catch(()=>apply());
apply();
</script></body></html>
`;
