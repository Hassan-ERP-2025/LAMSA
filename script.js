/* ============================================
   LAMSA — shared logic
   ============================================ */

const PRODUCTS = [
  {id:"p01",cat:"رجالي",catEn:"men",name:"قميص كتان فضفاض بأكمام طويلة",price:899,oldPrice:1199,badge:"خصم 25%",
    colors:[{name:"بيج",hex:"#cdbb9a"},{name:"أبيض",hex:"#f3f0e8"},{name:"أخضر زيتي",hex:"#5b6048"}],
    sizes:["S","M","L","XL","XXL"],
    images:[
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=900&q=80",
      "https://images.unsplash.com/photo-1602810316693-3667c854239a?w=900&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=900&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=80"
    ],
    desc:"قميص رجالي من الكتان الطبيعي بقصة مريحة وأكمام قابلة للطي، مثالي للأجواء الدافئة. تصميم بسيط بخامة تتنفس وتدوم طويلًا."},

  {id:"p02",cat:"حريمي",catEn:"women",name:"فستان صيفي بطبعة نباتية",price:1450,oldPrice:null,badge:"جديد",
    colors:[{name:"تيراكوتا",hex:"#c1572f"},{name:"كحلي",hex:"#26314a"}],
    sizes:["XS","S","M","L"],
    images:[
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=900&q=80",
      "https://images.unsplash.com/photo-1583496661160-fb5886a13d77?w=900&q=80",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=900&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900&q=80"
    ],
    desc:"فستان نسائي خفيف بطبعة نباتية وقصة واسعة تمنحك حرية الحركة طوال اليوم. مناسب للنزهات والمناسبات النهارية."},

  {id:"p03",cat:"أطفال",catEn:"kids",name:"طقم تيشيرت وشورت قطن",price:540,oldPrice:680,badge:"خصم",
    colors:[{name:"أصفر",hex:"#e0b33c"},{name:"سماوي",hex:"#7da7b5"}],
    sizes:["2-3","4-5","6-7","8-9"],
    images:[
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=900&q=80",
      "https://images.unsplash.com/photo-1604004555489-723a93d6ce74?w=900&q=80",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900&q=80",
      "https://images.unsplash.com/photo-1503944168849-8f8dc7b67c47?w=900&q=80"
    ],
    desc:"طقم قطني مريح للأطفال يناسب اللعب والحركة طوال اليوم، خامة ناعمة وآمنة على البشرة الحساسة."},

  {id:"p04",cat:"رجالي",catEn:"men",name:"جاكيت دنيم كلاسيك",price:1690,oldPrice:null,badge:null,
    colors:[{name:"أزرق غامق",hex:"#3b4f63"},{name:"أسود",hex:"#23221f"}],
    sizes:["S","M","L","XL"],
    images:[
      "https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?w=900&q=80",
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=900&q=80",
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=900&q=80",
      "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=900&q=80"
    ],
    desc:"جاكيت دنيم بقصة كلاسيكية يصلح لإطلالات الانتقال بين الفصول، بجيوب عملية وخامة متينة."},

  {id:"p05",cat:"حريمي",catEn:"women",name:"بلوزة حرير بأكمام منفوشة",price:980,oldPrice:1250,badge:"خصم 22%",
    colors:[{name:"وردي ترابي",hex:"#c98a78"},{name:"كريمي",hex:"#ece3d2"}],
    sizes:["XS","S","M","L"],
    images:[
      "https://images.unsplash.com/photo-1551803091-e20673f15770?w=900&q=80",
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=900&q=80",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=900&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80"
    ],
    desc:"بلوزة أنيقة من خامة ساتان ناعمة بأكمام منفوشة تضيف لمسة أنثوية لإطلالتك اليومية أو المسائية."},

  {id:"p06",cat:"أطفال",catEn:"kids",name:"فستان كاروهات بحزام",price:610,oldPrice:null,badge:"جديد",
    colors:[{name:"أحمر",hex:"#a13a2e"},{name:"بيج",hex:"#d9c9a8"}],
    sizes:["3-4","5-6","7-8"],
    images:[
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=900&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80",
      "https://images.unsplash.com/photo-1503944168849-8f8dc7b67c47?w=900&q=80",
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=900&q=80"
    ],
    desc:"فستان بناتي بطبعة كاروهات وحزام خصر، خامة قطنية مريحة مثالية للمناسبات والخروجات."},

  {id:"p07",cat:"إكسسوارات",catEn:"accessories",name:"حقيبة جلد طبيعي كروس",price:1320,oldPrice:null,badge:null,
    colors:[{name:"بني",hex:"#5c3b27"},{name:"أسود",hex:"#1f1c19"}],
    sizes:["مقاس واحد"],
    images:[
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=80",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=900&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&q=80"
    ],
    desc:"حقيبة كروس من الجلد الطبيعي بتصميم عملي وحزام قابل للتعديل، تناسب الاستخدام اليومي."},

  {id:"p08",cat:"رجالي",catEn:"men",name:"بنطلون شينو مستقيم",price:760,oldPrice:950,badge:"خصم 20%",
    colors:[{name:"بيج رملي",hex:"#cdb88f"},{name:"كحلي",hex:"#293246"},{name:"زيتي",hex:"#565a42"}],
    sizes:["30","32","34","36","38"],
    images:[
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=900&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=80",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=900&q=80",
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=900&q=80"
    ],
    desc:"بنطلون شينو بقصة مستقيمة وخامة قطنية متينة تناسب الإطلالات اليومية والمكتبية."},

  {id:"p09",cat:"حريمي",catEn:"women",name:"بنطلون جينز واسع",price:890,oldPrice:null,badge:"جديد",
    colors:[{name:"أزرق فاتح",hex:"#7f9bb0"},{name:"أزرق غامق",hex:"#33495f"}],
    sizes:["XS","S","M","L","XL"],
    images:[
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900&q=80",
      "https://images.unsplash.com/photo-1475178626620-a4d074967452?w=900&q=80",
      "https://images.unsplash.com/photo-1551854838-212c50b4c184?w=900&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&q=80"
    ],
    desc:"جينز بقصة واسعة (وايد ليج) يمنحك راحة وأناقة في نفس الوقت، يناسب كل المناسبات اليومية."},

  {id:"p10",cat:"إكسسوارات",catEn:"accessories",name:"وشاح حرير مطبوع",price:380,oldPrice:480,badge:"خصم",
    colors:[{name:"متعدد",hex:"#b5673f"}],
    sizes:["مقاس واحد"],
    images:[
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900&q=80",
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=900&q=80",
      "https://images.unsplash.com/photo-1601924579468-989b4daa5e22?w=900&q=80",
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900&q=80"
    ],
    desc:"وشاح من الحرير الناعم بطبعة مستوحاة من الزخارف الشرقية، إضافة أنيقة لأي إطلالة."},

  {id:"p11",cat:"أطفال",catEn:"kids",name:"جاكيت شتوي مبطن",price:920,oldPrice:null,badge:null,
    colors:[{name:"كحلي",hex:"#28344a"},{name:"أحمر",hex:"#9c3a2e"}],
    sizes:["4-5","6-7","8-9","10-11"],
    images:[
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=900&q=80",
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=900&q=80",
      "https://images.unsplash.com/photo-1503944168849-8f8dc7b67c47?w=900&q=80",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900&q=80"
    ],
    desc:"جاكيت دافئ ومبطن للأطفال يحميهم في الشتاء، بتصميم عملي وسحاب متين."},

  {id:"p12",cat:"رجالي",catEn:"men",name:"تيشيرت بيما كوتون بيسك",price:320,oldPrice:null,badge:"الأكثر مبيعًا",
    colors:[{name:"أبيض",hex:"#f3f0e8"},{name:"أسود",hex:"#201f1c"},{name:"رمادي",hex:"#8a877e"}],
    sizes:["S","M","L","XL","XXL"],
    images:[
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=80",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=900&q=80",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=900&q=80"
    ],
    desc:"تيشيرت أساسي من قطن بيما الفاخر، خامة ناعمة وثقيلة الوزن قليلًا لتدوم طويلًا دون أن تفقد شكلها."}
];

const CATEGORY_IMAGES = {
  men:"https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=700&q=80",
  women:"https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=700&q=80",
  kids:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=700&q=80",
  accessories:"https://images.unsplash.com/photo-1611923134239-b9be5816e23c?w=700&q=80"
};

/* ---------- Cart (localStorage) ---------- */
const CART_KEY = "lamsa_cart";

function getCart(){
  try{ return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch(e){ return []; }
}
function saveCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}
function addToCart(item){
  const cart = getCart();
  const existing = cart.find(c => c.id===item.id && c.size===item.size && c.color===item.color);
  if(existing){ existing.qty += item.qty; }
  else { cart.push(item); }
  saveCart(cart);
}
function removeFromCart(index){
  const cart = getCart();
  cart.splice(index,1);
  saveCart(cart);
  renderCartPage();
}
function cartCount(){
  return getCart().reduce((sum,i)=>sum+i.qty,0);
}
function updateCartBadge(){
  document.querySelectorAll(".cart-count").forEach(el=>{
    el.textContent = cartCount();
  });
}

/* ---------- Header / Footer (shared partials) ---------- */
function renderHeader(){
  const slot = document.getElementById("site-header");
  if(!slot) return;
  slot.innerHTML = `
    <div class="top-strip">
      <div class="top-strip__track">
        <span>شحن مجاني للطلبات فوق 1000 جنيه</span>
        <span>إرجاع مجاني خلال 14 يوم</span>
        <span>تخفيضات الموسم حتى 40%</span>
        <span>شحن مجاني للطلبات فوق 1000 جنيه</span>
        <span>إرجاع مجاني خلال 14 يوم</span>
        <span>تخفيضات الموسم حتى 40%</span>
      </div>
    </div>
    <header class="site-header">
      <div class="site-header__inner">
        <button class="burger">☰</button>
        <a href="index.html" class="logo">لمسة<small>LAMSA · since 2026</small></a>
        <nav class="main-nav">
          <a href="index.html#new">جديدنا</a>
          <a href="men.html">رجالي</a>
          <a href="women.html">حريمي</a>
          <a href="kids.html">أطفال</a>
          <a href="accessories.html">إكسسوارات</a>
          <a href="index.html#sale">تخفيضات</a>
        </nav>
        <div class="header-icons">
          <div class="search-pop">
            <span>⚲</span>
            <input type="text" placeholder="دور على حاجة...">
          </div>
          <a class="icon-btn" href="#">♡</a>
          <a class="icon-btn" href="cart.html">🛍
            <span class="cart-count">0</span>
          </a>
        </div>
      </div>
    </header>
  `;
  updateCartBadge();
}

function renderFooter(){
  const slot = document.getElementById("site-footer");
  if(!slot) return;
  slot.innerHTML = `
    <footer class="footer">
      <div class="container footer__top">
        <div class="footer__brand">
          <a href="index.html" class="logo">لمسة<small>LAMSA · since 2026</small></a>
          <p>لمسة بتختار لك القطع اللي تكمّل ستايلك — هدوم رجالي وحريمي وأطفال وإكسسوارات بخامات حقيقية وتصميم بيدوم.</p>
        </div>
        <div>
          <h4>تسوقي</h4>
          <ul>
            <li><a href="men.html">رجالي</a></li>
            <li><a href="women.html">حريمي</a></li>
            <li><a href="kids.html">أطفال</a></li>
            <li><a href="accessories.html">إكسسوارات</a></li>
          </ul>
        </div>
        <div>
          <h4>خدمة العملاء</h4>
          <ul>
            <li><a href="#">تواصل معنا</a></li>
            <li><a href="#">سياسة الإرجاع</a></li>
            <li><a href="#">دليل المقاسات</a></li>
            <li><a href="#">تتبع الطلب</a></li>
          </ul>
        </div>
        <div>
          <h4>الشركة</h4>
          <ul>
            <li><a href="#">من إحنا</a></li>
            <li><a href="#">فرص العمل</a></li>
            <li><a href="#">الاستدامة</a></li>
          </ul>
        </div>
        <div class="footer__newsletter">
          <h4>اشتركي معانا</h4>
          <p style="font-size:13px;color:rgba(246,241,230,.55);margin-bottom:16px;">عروض وكولكشنز جديدة قبل أي حد</p>
          <form onsubmit="event.preventDefault(); this.querySelector('input').value=''; alert('تم الاشتراك بنجاح ✦')">
            <input type="email" placeholder="بريدك الإلكتروني" required>
            <button type="submit">→</button>
          </form>
        </div>
      </div>
      <div class="container footer__bottom">
        <span>© 2026 LAMSA — لمسة. جميع الحقوق محفوظة.</span>
        <div class="socials">
          <a href="#">ig</a><a href="#">fb</a><a href="#">tt</a>
        </div>
      </div>
    </footer>
  `;
}

/* ---------- Product card markup ---------- */
function productCard(p){
  const off = p.oldPrice ? Math.round((1-p.price/p.oldPrice)*100) : null;
  return `
    <a href="product.html?id=${p.id}" class="prod-card reveal">
      <div class="prod-card__img">
        ${p.badge ? `<span class="badge ${p.badge==='جديد'?'new':''}">${p.badge}</span>` : ""}
        <img class="main" src="${p.images[0]}" alt="${p.name}">
        <img class="alt" src="${p.images[1]}" alt="${p.name}">
        <div class="quick-add">إضافة سريعة للسلة</div>
      </div>
      <div class="prod-card__info">
        <div class="prod-card__cat">${p.cat}</div>
        <div class="prod-card__name">${p.name}</div>
        <div class="prod-card__price">
          <span class="price-now">${p.price} ج.م</span>
          ${p.oldPrice ? `<span class="price-old">${p.oldPrice} ج.م</span><span class="price-off">-${off}%</span>` : ""}
        </div>
      </div>
    </a>
  `;
}

/* ---------- Reveal-on-scroll ---------- */
function initReveal(){
  const els = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
    });
  },{threshold:.12});
  els.forEach(el=>io.observe(el));
}

/* ---------- Category page renderer ---------- */
const CATEGORY_LABELS = {
  men:{ar:"رجالي",hero:"تشكيلة رجالي",sub:"قطع أساسية وعملية بخامات تدوم، من القمصان للجواكت.",img:"https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=1200&q=80"},
  women:{ar:"حريمي",hero:"تشكيلة حريمي",sub:"فساتين وبلايز وقطع يومية تجمع بين الراحة والأناقة.",img:"https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=80"},
  kids:{ar:"أطفال",hero:"تشكيلة أطفال",sub:"هدوم مريحة وآمنة على بشرة الأطفال، تناسب اللعب طول اليوم.",img:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=1200&q=80"},
  accessories:{ar:"إكسسوارات",hero:"تشكيلة إكسسوارات",sub:"تفاصيل صغيرة بتفرق — شنط وأوشحة تكمل أي إطلالة.",img:"https://images.unsplash.com/photo-1611923134239-b9be5816e23c?w=1200&q=80"}
};

function renderCategoryPage(catEn){
  const meta = CATEGORY_LABELS[catEn];
  document.title = meta.ar + " | LAMSA لمسة";

  const heroSlot = document.getElementById("cat-hero");
  if(heroSlot){
    heroSlot.innerHTML = `
      <div class="hero__copy">
        <div class="hero__eyebrow">${meta.ar}</div>
        <h1 class="hero__title">${meta.hero}</h1>
        <p class="hero__sub">${meta.sub}</p>
      </div>
      <div class="hero__visual"><img src="${meta.img}" alt="${meta.ar}"></div>
    `;
  }

  const breadcrumb = document.getElementById("breadcrumb");
  if(breadcrumb){
    breadcrumb.innerHTML = `<a href="index.html">الرئيسية</a> / <span>${meta.ar}</span>`;
  }

  const grid = document.getElementById("cat-grid-products");
  if(grid){
    const items = PRODUCTS.filter(p=>p.catEn===catEn);
    grid.innerHTML = items.map(productCard).join("");
  }
}

/* ---------- WhatsApp checkout ---------- */
const WHATSAPP_NUMBER = "201065777168";

function openCheckoutForm(){
  const cart = getCart();
  if(cart.length===0) return;
  document.getElementById("checkout-overlay").classList.add("show");
}
function closeCheckoutForm(){
  document.getElementById("checkout-overlay").classList.remove("show");
}

function submitCheckoutForm(e){
  e.preventDefault();
  const name = document.getElementById("ck-name").value.trim();
  const phone = document.getElementById("ck-phone").value.trim();
  const city = document.getElementById("ck-city").value.trim();
  const address = document.getElementById("ck-address").value.trim();
  const notes = document.getElementById("ck-notes").value.trim();

  const cart = getCart();
  const subtotal = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const shipping = subtotal >= 1000 ? 0 : 60;
  const total = subtotal + shipping;

  let msg = "";
  msg += "*طلب جديد من متجر LAMSA لمسة*\n";
  msg += "----------------------------\n\n";
  msg += "*بيانات العميل*\n";
  msg += `الاسم: ${name}\n`;
  msg += `رقم الهاتف: ${phone}\n`;
  msg += `المحافظة/المدينة: ${city}\n`;
  msg += `العنوان بالتفصيل: ${address}\n`;
  if(notes) msg += `ملاحظات: ${notes}\n`;
  msg += "\n*تفاصيل الطلب*\n";
  msg += "----------------------------\n";
  cart.forEach((item,i)=>{
    msg += `${i+1}. ${item.name}\n`;
    msg += `المقاس: ${item.size} | اللون: ${item.color} | الكمية: ${item.qty}\n`;
    msg += `السعر: ${item.price * item.qty} ج.م\n\n`;
  });
  msg += "----------------------------\n";
  msg += `المجموع الفرعي: ${subtotal} ج.م\n`;
  msg += `الشحن: ${shipping===0 ? "مجاني" : shipping+" ج.م"}\n`;
  msg += `*الإجمالي: ${total} ج.م*\n\n`;
  msg += "شكرًا لاختياركم لمسة، هنتواصل معاكم لتأكيد الطلب.";

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
  saveCart([]);
  closeCheckoutForm();
  renderCartPage();
}


function renderCartPage(){
  const list = document.getElementById("cart-list");
  const summary = document.getElementById("cart-summary");
  if(!list) return;
  const cart = getCart();

  if(cart.length===0){
    list.innerHTML = `
      <div class="empty-cart">
        <h3>سلتك فاضية</h3>
        <p>لسه ماخترتيش حاجة... وقت الكولكشن الجديد!</p>
        <a href="index.html" class="btn btn-primary">يلا نتسوق</a>
      </div>`;
    summary.style.display = "none";
    return;
  }

  summary.style.display = "block";
  list.innerHTML = cart.map((item,i)=>`
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}">
      <div>
        <h4>${item.name}</h4>
        <div class="meta">المقاس: ${item.size} · اللون: ${item.color} · الكمية: ${item.qty}</div>
        <span class="remove" onclick="removeFromCart(${i})">إزالة</span>
      </div>
      <div class="price">${item.price * item.qty} ج.م</div>
    </div>
  `).join("");

  const subtotal = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const shipping = subtotal >= 1000 ? 0 : 60;
  const total = subtotal + shipping;

  summary.innerHTML = `
    <h3>ملخص الطلب</h3>
    <div class="summary-row"><span>المجموع الفرعي</span><span>${subtotal} ج.م</span></div>
    <div class="summary-row"><span>الشحن</span><span>${shipping===0?"مجاني":shipping+" ج.م"}</span></div>
    <div class="summary-row total"><span>الإجمالي</span><span>${total} ج.م</span></div>
    <button class="btn btn-dark" style="width:100%;justify-content:center;margin-top:18px;" onclick="openCheckoutForm()">إتمام الشراء عبر واتساب</button>
  `;
}

document.addEventListener("DOMContentLoaded", ()=>{
  renderHeader();
  renderFooter();
  updateCartBadge();
});
