const PHONE="201215414398";
let lang="ar", active="الكل";
const $=s=>document.querySelector(s);
const wa=msg=>"https://wa.me/"+PHONE+"?text="+encodeURIComponent(msg);

["#headerWa","#contactWa","#floatWa"].forEach(s=>{
  const el=$(s);
  if(el) el.href=wa("مرحبًا Ctrl Tech، أريد الاستفسار عن منتجاتكم وخدماتكم.");
});

window.MA_PRODUCTS=[...(window.NEW_PRODUCTS||[]),...(window.MA_PRODUCTS||[])].filter(p=>p.image).filter((p,i,arr)=>arr.findIndex(x=>x.id===p.id)===i);
const _order=["اللابات","كمبيوتر","دراعات","هيدفون","السماعات الكبيرة","الاسبيكر الصغير","ماوسات","كيبوردات","حوامل الشاشات","الكابلات","أسلاك نت","مشتركات","شواحن وأدبترات","شنط لابتوب","راوترات وشبكات","كاميرات مراقبة","بطاريات وحجارة","قطع غيار","إكسسوارات"];
const _present=new Set(window.MA_PRODUCTS.map(p=>p.category).filter(Boolean));
const _cats=[..._order.filter(x=>_present.has(x)),...[..._present].filter(x=>!_order.includes(x))];
const categories=[["الكل","All"],..._cats.map(x=>[x,x])];
const _oldCategories=[
 ["الكل","All"],
 ["كمبيوتر","Desktops"],
 ["قطع غيار","Components"],
 ["إكسسوارات","Accessories"],
 ["سماعات 2B","2B Headphones"],
 ["سماعات وسبيكرات","Headphones & Speakers"],
 ["كابلات وأسلاك نت","Cables & Network Wires"],
 ["شنط لابتوب","Laptop Bags"],
 ["راوترات وشبكات","Routers & Networks"],
 ["شواحن وباور","Chargers & Power"],
 ["كاميرات مراقبة","CCTV"],
 ["أدوات صيانة","Repair Tools"]
];

const mapCat=Object.fromEntries(categories.slice(1).map(x=>x));

function renderCats(){
  $("#categories").innerHTML=categories.map(([ar,en])=>{
    const cat=ar==="الكل"?"الكل":ar;
    const selected=active===cat;
    const count=cat==="الكل"?window.MA_PRODUCTS.length:window.MA_PRODUCTS.filter(p=>p.category===cat).length; return `<button class="cat ${selected?"active":""}" data-cat="${cat}">${lang==="ar"?ar:en} <small>(${count})</small></button>`;
  }).join("");
  document.querySelectorAll(".cat").forEach(b=>{
    b.onclick=()=>{ active=b.dataset.cat; renderCats(); renderProducts(); };
  });
}

function renderProducts(){
  const syn={mouse:"ماوس",keyboard:"كيبورد",headphone:"هيدفون",headset:"سماعة",speaker:"سبيكر صب",laptop:"لابتوب",cable:"كابل",charger:"شاحن",camera:"كاميرا",router:"راوتر",bag:"شنطة",stand:"حامل ستاند",hub:"هب",controller:"دراع",gamepad:"دراع"};
  let q=$("#search").value.trim().toLowerCase(); if(syn[q])q=syn[q];
  let items=(window.MA_PRODUCTS||[]).filter(p=>
    (active==="الكل"||p.category===active)&&
    (!q||q.split(/\s+/).some(w=>[p.name,p.category,p.spec].join(" ").toLowerCase().includes(w)))
  );
  const sortEl=$("#sort"); const sort=sortEl?sortEl.value:"new";
  items=[...items].sort((a,b)=>sort==="name"?a.name.localeCompare(b.name,"ar"):sort==="price-low"?(Number(a.price)||1e12)-(Number(b.price)||1e12):sort==="price-high"?(Number(b.price)||0)-(Number(a.price)||0):b.id-a.id);
  $("#empty").classList.toggle("hidden",items.length>0);
  $("#productGrid").innerHTML=items.map(p=>{
    const imgUrl=p.image?new URL(p.image.replace("product-","share-").replace(".webp",".html"),location.href).href:"";
    const msg=(lang==="ar"?"مرحبًا، أريد الاستفسار عن: ":"Hello, I want to ask about: ")+p.name+(imgUrl?"\n"+imgUrl:"");
    const askUrl=wa(msg);
    return `
    <article class="product">
      <a class="product-visual" href="product.html?id=${p.id}" aria-label="${p.name}">
        ${p.image?`<img src="${p.image}" alt="${p.name}" loading="lazy" decoding="async">`:(p.icon||"▣")}
      </a>
      <div class="product-body">
        <div class="product-cat">${lang==="en"?(mapCat[p.category]||p.category):p.category}</div>
        <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <div class="spec">${p.spec||""}</div>
        <div class="price-row">
          <span class="price">${p.price?Number(p.price).toLocaleString()+(lang==="ar"?" جنيه":" EGP"):(lang==="ar"?"اسأل عن السعر":"Ask for price")}</span>
          <span class="stock">${p.stock||""}</span>
        </div>
        <a class="ask" target="_blank" href="${askUrl}">
          ${lang==="ar"?"اسأل عن المنتج ↗":"Ask about product ↗"}
        </a>
      </div>
    </article>`}).join("");
}

$("#search").addEventListener("input",renderProducts); const _sort=$("#sort"); if(_sort)_sort.addEventListener("change",renderProducts);
$("#langBtn").onclick=()=>{
  lang=lang==="ar"?"en":"ar";
  document.body.classList.toggle("en",lang==="en");
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  $("#langBtn").textContent=lang==="ar"?"EN":"عربي";
  document.querySelectorAll("[data-ar]").forEach(el=>{ el.innerHTML=el.dataset[lang]; });
  $("#search").placeholder=lang==="ar"?"ابحث عن منتج...":"Search products...";
  renderCats(); renderProducts();
};
$("#menuBtn").onclick=()=>$("#nav").classList.toggle("open");
document.querySelectorAll("nav a").forEach(a=>{ a.onclick=()=>$("#nav").classList.remove("open"); });
$("#year").textContent=new Date().getFullYear();
renderCats();renderProducts();
fetch("prices.json?v="+Date.now()).then(r=>r.ok?r.json():null).then(d=>{
 if(!d)return; const m=d.prices||d;
 window.MA_PRODUCTS.forEach(p=>{ const v=Array.isArray(m)?(m.find(x=>x.id==p.id)||{}).price:(m[p.id]&&typeof m[p.id]==="object"?m[p.id].price:m[p.id]); if(v)p.price=v; });
 renderProducts();
}).catch(()=>{});