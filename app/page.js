"use client";
import { useMemo, useState } from "react";
import { IMAGES } from "./images";

const GOVS = [
  ["القاهرة","Cairo",60],["الجيزة","Giza",60],["القليوبية","Qalyubia",65],["الإسكندرية","Alexandria",75],
  ["البحيرة","Beheira",80],["الغربية","Gharbia",75],["المنوفية","Monufia",75],["الدقهلية","Dakahlia",80],
  ["دمياط","Damietta",85],["بورسعيد","Port Said",85],["الإسماعيلية","Ismailia",80],["السويس","Suez",80],
  ["الشرقية","Sharqia",75],["كفر الشيخ","Kafr El Sheikh",85],["الفيوم","Fayoum",85],["بني سويف","Beni Suef",90],
  ["المنيا","Minya",100],["أسيوط","Asyut",110],["سوهاج","Sohag",115],["قنا","Qena",125],
  ["الأقصر","Luxor",135],["أسوان","Aswan",145],["البحر الأحمر","Red Sea",150],["الوادي الجديد","New Valley",160],
  ["مطروح","Matrouh",140],["شمال سيناء","North Sinai",150],["جنوب سيناء","South Sinai",160],
];

const PRODUCTS = [
  { id:"d1", img:IMAGES.d1, cat:"hoodies", price:1390, tagAr:"جديد", tagEn:"New",
    ar:"طقم هودي أصفر بسوستة + جينز أسود واسع", en:"Yellow zip hoodie + black wide jeans set" },
  { id:"d2", img:IMAGES.d2, cat:"sets", price:1190, tagAr:"عملنالك منه الأسود", tagEn:"Now in black",
    ar:"بوليرو أسود + توب أبيض + جينز واسع", en:"Black bolero + white top + wide jeans" },
  { id:"d3", img:IMAGES.d3, cat:"knit", price:1290, tagAr:"الأكثر طلبًا", tagEn:"Most wanted",
    ar:"سويتر أوفرسايز لبني + جينز واسع", en:"Baby-blue oversized sweater + wide jeans" },
  { id:"d4", img:IMAGES.d4, cat:"sets", price:990, tagAr:"", tagEn:"",
    ar:"بولو تريكو أبيض + سويت بانتس رمادي", en:"White polo knit + grey sweatpants" },
  { id:"d5", img:IMAGES.d5, cat:"knit", price:1150, tagAr:"لون جديد", tagEn:"New colour",
    ar:"سويتر كروشيه مخطط أخضر + جينز واسع", en:"Green striped crochet sweater + wide jeans" },
  { id:"d6", img:IMAGES.d6, cat:"hoodies", price:1350, tagAr:"", tagEn:"",
    ar:"هودي بني بسوستة + جينز واسع مغسول", en:"Brown zip hoodie + washed wide jeans" },
  { id:"d7", img:IMAGES.d7, cat:"hoodies", price:1090, tagAr:"", tagEn:"",
    ar:"سويت شيرت كحلي + جينز واسع مغسول", en:"Navy sweatshirt + washed wide jeans" },
  { id:"d8", img:IMAGES.d8, cat:"knit", price:1050, tagAr:"", tagEn:"",
    ar:"سويتر بولو مخطط بياقة صفرا + بنطلون رمادي واسع", en:"Striped polo sweater, yellow collar + grey wide pants" },
];

const T = {
  ar:{ dir:"rtl", ribbon:"نسخة تجريبية (Demo) لمتجر ديزي — الأسعار تقديرية للعرض فقط وليست أسعار البراند الرسمية",
    shop:"تسوقي", story:"حكايتنا", help:"المقاسات والشحن", cart:"السلة", lang:"EN",
    kicker:"براند أونلاين من القاهرة 🌼", h1a:"الأوتفيت جاهز على البورد،", h1b:"اطلبيه من غير ما تسألي «بكام؟»",
    sub:"ديزي بتجهزلك اللوك كامل: جينز واسع + قطعة فوق مريحة، زي ما بتشوفيه على إنستجرام بالظبط. هنا السعر والمقاس والطلب في مكان واحد — من غير رسايل وانتظار رد.",
    cta1:"شوفي الأطقم", cta2:"إزاي أطلب؟",
    t1:"139K", t1s:"متابعة على إنستجرام", t2:"القاهرة", t2s:"براند أونلاين + فروع", t3:"27 محافظة", t3s:"شحن لكل مصر", t4:"عند الاستلام", t4s:"أو إنستاباي / كارت",
    shopH:"بورد الشتا", shopSub:"كل قطعة هنا صورة حقيقية من بوستات ديزي في ديسمبر. اختاري المقاس وضيفي للسلة — الأسعار تقديرية للنسخة التجريبية.",
    all:"الكل", sets:"أطقم كاملة", hoodies:"هوديز وسويت شيرت", knit:"تريكو",
    est:"سعر تقديري — Demo", add:"ضيفي للسلة", added:"اتضاف ✓", egp:"ج.م",
    storyH:"مين ديزي؟", storyP:"ديزي براند ملابس أونلاين من القاهرة، صاحبته منة إبراهيم. اللوك بتاعها معروف: أوتفيت كامل متصور على ورق كرافت، جينز واسع وقطعة فوق أوفرسايز مريحة ومحتشمة. بدل ما تسألي على السعر في الكومنتات وتستني الرد في الرسايل، المتجر ده بيخليكي تطلبي في دقيقة.",
    helpH:"المقاسات والشحن والدفع", helpP:"المقاسات S لحد XL، والقصّة أوفرسايز — لو بين مقاسين اختاري الأصغر. الشحن لكل محافظات مصر الـ27 وبيتحسب حسب المحافظة في صفحة الطلب. الدفع عند الاستلام، أو إنستاباي، أو كارت (تجريبي في النسخة دي).",
    cartH:"سلتك", empty:"السلة فاضية… البورد مستنيكي 🌼", subtotal:"المجموع الفرعي", shipping:"الشحن", total:"الإجمالي",
    shipLater:"بيتحسب في صفحة الطلب", checkout:"كمّلي الطلب", remove:"شيلي", cont:"كمّلي تسوق",
    coH:"إتمام الطلب", name:"الاسم بالكامل", mobile:"رقم الموبايل (واتساب)", email:"الإيميل",
    gov:"المحافظة", govPh:"اختاري المحافظة", city:"المدينة / المركز", area:"الحي / المنطقة", street:"الشارع ورقم العمارة والشقة",
    notes:"ملاحظات (اختياري)", payH:"طريقة الدفع", cod:"الدفع عند الاستلام", instapay:"إنستاباي (InstaPay)", card:"كارت بنكي — تجريبي",
    cardNote:"في النسخة التجريبية دي مش هيتخصم أي مبلغ من الكارت.", place:"أكّدي الطلب", back:"رجوع للمتجر",
    eName:"اكتبي الاسم", eMobile:"رقم مصري صحيح: 01 وبعده 9 أرقام", eEmail:"إيميل صحيح مطلوب", eGov:"اختاري المحافظة",
    eCity:"اكتبي المدينة", eArea:"اكتبي الحي", eStreet:"اكتبي العنوان بالتفصيل",
    okH:"طلبك وصل يا قمر 🌼", okP:"هنأكد معاكي على الموبايل قبل الشحن. ده رقم طلبك:",
    okName:"الاسم", okGov:"المحافظة", okPay:"الدفع", okTotal:"الإجمالي عند الاستلام/الدفع",
    foot:"ديزي — براند أونلاين، القاهرة، مصر. نسخة تجريبية للعرض: الأسعار تقديرية وليست أسعارًا رسمية، ولا يتم تنفيذ طلبات حقيقية من هذه الصفحة.",
    size:"المقاس" },
  en:{ dir:"ltr", ribbon:"Demo store concept for Daisy — prices are estimated for display only, not the brand's official prices",
    shop:"Shop", story:"Our story", help:"Sizes & shipping", cart:"Cart", lang:"عربي",
    kicker:"Online fashion brand from Cairo 🌼", h1a:"The outfit is already on the board —", h1b:"order it without asking “how much?”",
    sub:"Daisy builds the full look for you: wide-leg jeans + a comfy top, exactly like the Instagram boards. Here the price, size and checkout live in one place — no DMs, no waiting for a reply.",
    cta1:"Shop the sets", cta2:"How to order",
    t1:"139K", t1s:"Instagram followers", t2:"Cairo", t2s:"Online brand + branches", t3:"27 governorates", t3s:"Shipping across Egypt", t4:"Cash on delivery", t4s:"Or InstaPay / card",
    shopH:"The winter board", shopSub:"Every piece here is a real photo from Daisy's December posts. Pick a size and add to cart — prices are estimated for this demo.",
    all:"All", sets:"Full sets", hoodies:"Hoodies & sweatshirts", knit:"Knitwear",
    est:"Estimated demo price", add:"Add to cart", added:"Added ✓", egp:"EGP",
    storyH:"Who is Daisy?", storyP:"Daisy is an online clothing brand from Cairo, owned by Menna Ibrahem. Its signature look: a complete outfit shot on crumpled kraft paper — wide-leg jeans with an oversized, modest-friendly top. Instead of asking the price in comments and waiting on DMs, this store lets you order in a minute.",
    helpH:"Sizes, shipping & payment", helpP:"Sizes S to XL with an oversized fit — between sizes, take the smaller. Shipping to all 27 Egyptian governorates, calculated by governorate at checkout. Pay cash on delivery, InstaPay, or card (demo in this version).",
    cartH:"Your cart", empty:"Your cart is empty… the board is waiting 🌼", subtotal:"Subtotal", shipping:"Shipping", total:"Total",
    shipLater:"Calculated at checkout", checkout:"Checkout", remove:"Remove", cont:"Continue shopping",
    coH:"Checkout", name:"Full name", mobile:"Mobile number (WhatsApp)", email:"Email",
    gov:"Governorate", govPh:"Choose governorate", city:"City / district", area:"Area / neighbourhood", street:"Street, building & flat",
    notes:"Notes (optional)", payH:"Payment method", cod:"Cash on delivery", instapay:"InstaPay", card:"Bank card — demo",
    cardNote:"In this demo version no amount is charged to any card.", place:"Place order", back:"Back to store",
    eName:"Enter your name", eMobile:"Valid Egyptian mobile: 01 + 9 digits", eEmail:"Valid email required", eGov:"Choose a governorate",
    eCity:"Enter your city", eArea:"Enter your area", eStreet:"Enter your full address",
    okH:"Order received 🌼", okP:"We will confirm on your mobile before shipping. Your order number:",
    okName:"Name", okGov:"Governorate", okPay:"Payment", okTotal:"Total due",
    foot:"Daisy — online brand, Cairo, Egypt. Demo concept: prices are estimated, not official, and no real orders are fulfilled from this page.",
    size:"Size" },
};

export default function Page() {
  const [lang, setLang] = useState("ar");
  const t = T[lang];
  const [cat, setCat] = useState("all");
  const [sizes, setSizes] = useState({});
  const [cart, setCart] = useState([]);
  const [drawer, setDrawer] = useState(false);
  const [view, setView] = useState("home");
  const [justAdded, setJustAdded] = useState("");
  const [form, setForm] = useState({ name:"", mobile:"", email:"", gov:"", city:"", area:"", street:"", notes:"", pay:"cod" });
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  const fmt = (n) => n.toLocaleString(lang === "ar" ? "ar-EG" : "en-US");
  const items = useMemo(() => cart.map(c => ({ ...c, p: PRODUCTS.find(p => p.id === c.id) })), [cart]);
  const subtotal = items.reduce((s, c) => s + c.p.price * c.qty, 0);
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const govRow = GOVS.find(g => g[0] === form.gov);
  const shipping = govRow ? govRow[2] : 0;

  function add(p) {
    const size = sizes[p.id] || "M";
    setCart(prev => {
      const i = prev.findIndex(c => c.id === p.id && c.size === size);
      if (i >= 0) { const n = [...prev]; n[i] = { ...n[i], qty: n[i].qty + 1 }; return n; }
      return [...prev, { id: p.id, size, qty: 1 }];
    });
    setJustAdded(p.id); setTimeout(() => setJustAdded(""), 1200);
  }
  function setQty(idx, d) {
    setCart(prev => prev.map((c, i) => i === idx ? { ...c, qty: c.qty + d } : c).filter(c => c.qty > 0));
  }
  function place() {
    const e = {};
    if (!form.name.trim()) e.name = t.eName;
    if (!/^01[0125]\d{8}$/.test(form.mobile.trim())) e.mobile = t.eMobile;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = t.eEmail;
    if (!form.gov) e.gov = t.eGov;
    if (!form.city.trim()) e.city = t.eCity;
    if (!form.area.trim()) e.area = t.eArea;
    if (!form.street.trim()) e.street = t.eStreet;
    setErrors(e);
    if (Object.keys(e).length) return;
    const no = "DSY-" + Math.floor(100000 + Math.random() * 900000);
    setOrder({ no, total: subtotal + shipping, items: items.map(c => ({ name: lang === "ar" ? c.p.ar : c.p.en, size: c.size, qty: c.qty, price: c.p.price })) });
    setCart([]); setView("done"); window.scrollTo(0, 0);
  }
  const payLabel = form.pay === "cod" ? t.cod : form.pay === "instapay" ? t.instapay : t.card;
  const shown = PRODUCTS.filter(p => cat === "all" || p.cat === cat);

  return (
    <div dir={t.dir} lang={lang}>
      <div className="ribbon"><b>DEMO</b> — {t.ribbon}</div>
      <header><div className="bar">
        <div className="logo"><span>Daisy</span> ديزي<small dir="ltr">@__ddaisy.store</small></div>
        <nav>
          <a href="#shop" onClick={() => setView("home")}>{t.shop}</a>
          <a href="#story" onClick={() => setView("home")}>{t.story}</a>
          <a href="#help" onClick={() => setView("home")}>{t.help}</a>
        </nav>
        <button className="pill" onClick={() => setLang(lang === "ar" ? "en" : "ar")}>{t.lang}</button>
        <button className="pill cartbtn" onClick={() => setDrawer(true)}>{t.cart} ({count})</button>
      </div></header>

      {view === "home" && (
        <main className="wrap">
          <section className="hero">
            <div>
              <span className="kicker">{t.kicker}</span>
              <h1>{t.h1a}<br /><span className="hl">{t.h1b}</span></h1>
              <p className="sub">{t.sub}</p>
              <div className="cta">
                <a className="btn" href="#shop">{t.cta1}</a>
                <a className="btn alt" href="#help">{t.cta2}</a>
              </div>
            </div>
            <div className="board" aria-hidden="true">
              <figure className="polaroid p1"><span className="tape" /><img src={IMAGES.d3} alt="" /><figcaption>Daisy board ✿</figcaption></figure>
              <figure className="polaroid p2"><span className="tape" /><img src={IMAGES.d1} alt="" /><figcaption>winter 2025</figcaption></figure>
            </div>
          </section>

          <div className="trust">
            <div><b>{t.t1}</b>{t.t1s}</div><div><b>{t.t2}</b>{t.t2s}</div>
            <div><b>{t.t3}</b>{t.t3s}</div><div><b>{t.t4}</b>{t.t4s}</div>
          </div>

          <section id="shop">
            <h2>{t.shopH}</h2><p className="lede">{t.shopSub}</p>
            <div className="chips">
              {[["all", t.all], ["sets", t.sets], ["hoodies", t.hoodies], ["knit", t.knit]].map(([k, label]) => (
                <button key={k} className={"chip" + (cat === k ? " on" : "")} onClick={() => setCat(k)}>{label}</button>
              ))}
            </div>
            <div className="grid">
              {shown.map(p => (
                <article className="card" key={p.id}>
                  <div className="ph">
                    <img src={p.img} alt={lang === "ar" ? p.ar : p.en} loading="lazy" />
                    {(lang === "ar" ? p.tagAr : p.tagEn) && <span className="tag">{lang === "ar" ? p.tagAr : p.tagEn}</span>}
                    <span className="sticker">{fmt(p.price)} {t.egp}</span>
                  </div>
                  <h3>{lang === "ar" ? p.ar : p.en}</h3>
                  <p className="en">{lang === "ar" ? p.en : p.ar}</p>
                  <p className="est">{t.est}</p>
                  <div className="sizes" aria-label={t.size}>
                    {["S", "M", "L", "XL"].map(s => (
                      <button key={s} className={(sizes[p.id] || "M") === s ? "on" : ""} onClick={() => setSizes({ ...sizes, [p.id]: s })}>{s}</button>
                    ))}
                  </div>
                  <button className="add" onClick={() => add(p)}>{justAdded === p.id ? t.added : t.add}</button>
                </article>
              ))}
            </div>
          </section>

          <div className="two">
            <section className="note" id="story"><span className="tape" /><h3>{t.storyH}</h3><p>{t.storyP}</p></section>
            <section className="note" id="help"><span className="tape" /><h3>{t.helpH}</h3><p>{t.helpP}</p></section>
          </div>
        </main>
      )}

      {view === "checkout" && (
        <main className="view">
          <h2 style={{ marginTop: 6 }}>{t.coH}</h2>
          <div className="panel">
            <div className="f2">
              <div className="field"><label htmlFor="name">{t.name}</label>
                <input id="name" name="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                {errors.name && <p className="err">{errors.name}</p>}</div>
              <div className="field"><label htmlFor="mobile">{t.mobile}</label>
                <input id="mobile" name="mobile" inputMode="tel" placeholder="01012345678" value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value })} />
                {errors.mobile && <p className="err">{errors.mobile}</p>}</div>
            </div>
            <div className="field"><label htmlFor="email">{t.email}</label>
              <input id="email" name="email" type="email" placeholder="test@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              {errors.email && <p className="err">{errors.email}</p>}</div>
            <div className="f2">
              <div className="field"><label htmlFor="gov">{t.gov}</label>
                <select id="gov" name="governorate" value={form.gov} onChange={e => setForm({ ...form, gov: e.target.value })}>
                  <option value="">{t.govPh}</option>
                  {GOVS.map(g => <option key={g[0]} value={g[0]}>{lang === "ar" ? g[0] : g[1]} — {fmt(g[2])} {t.egp}</option>)}
                </select>{errors.gov && <p className="err">{errors.gov}</p>}</div>
              <div className="field"><label htmlFor="city">{t.city}</label>
                <input id="city" name="city" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
                {errors.city && <p className="err">{errors.city}</p>}</div>
            </div>
            <div className="f2">
              <div className="field"><label htmlFor="area">{t.area}</label>
                <input id="area" name="area" value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} />
                {errors.area && <p className="err">{errors.area}</p>}</div>
              <div className="field"><label htmlFor="street">{t.street}</label>
                <input id="street" name="street" value={form.street} onChange={e => setForm({ ...form, street: e.target.value })} />
                {errors.street && <p className="err">{errors.street}</p>}</div>
            </div>
            <div className="field"><label htmlFor="notes">{t.notes}</label>
              <textarea id="notes" name="notes" rows="2" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} /></div>
            <label>{t.payH}</label>
            <div className="pay">
              {[["cod", t.cod], ["instapay", t.instapay], ["card", t.card]].map(([k, label]) => (
                <label key={k} className={form.pay === k ? "on" : ""}>
                  <input type="radio" name="pay" value={k} checked={form.pay === k} onChange={() => setForm({ ...form, pay: k })} />{label}
                </label>
              ))}
            </div>
            {form.pay === "card" && <p className="err" style={{ color: "#7a6a50" }}>{t.cardNote}</p>}
            <div className="totals">
              <div>{t.subtotal}: <b>{fmt(subtotal)} {t.egp}</b> <small>({t.est})</small></div>
              <div>{t.shipping}: <b>{govRow ? fmt(shipping) + " " + t.egp : t.shipLater}</b></div>
              <div className="grand">{t.total}: {fmt(subtotal + shipping)} {t.egp}</div>
            </div>
            <button className="btn wide" onClick={place}>{t.place}</button>
            <button className="pill wide" onClick={() => setView("home")}>{t.back}</button>
          </div>
        </main>
      )}

      {view === "done" && order && (
        <main className="view"><div className="panel success">
          <div className="big">🌼</div>
          <h2 style={{ margin: "6px 0" }}>{t.okH}</h2>
          <p>{t.okP}</p>
          <div className="orderno">{order.no}</div>
          <div className="sum">
            {order.items.map((c, i) => <div key={i}>• {c.name} — {t.size} {c.size} × {c.qty} — {fmt(c.price * c.qty)} {t.egp}</div>)}
            <div>{t.okName}: <b>{form.name}</b> · {form.mobile}</div>
            <div>{t.okGov}: <b>{lang === "ar" ? form.gov : (govRow ? govRow[1] : form.gov)}</b> — {form.city}، {form.area}، {form.street}</div>
            <div>{t.okPay}: <b>{payLabel}</b></div>
            <div className="grand" style={{ fontSize: 20, fontWeight: 700 }}>{t.okTotal}: {fmt(order.total)} {t.egp}</div>
          </div>
          <button className="btn wide" onClick={() => setView("home")}>{t.cont}</button>
        </div></main>
      )}

      {drawer && (
        <div className="drawerwrap" onClick={() => setDrawer(false)}>
          <aside className="drawer" onClick={e => e.stopPropagation()}>
            <h3>{t.cartH} ({count})</h3>
            {items.length === 0 && <p>{t.empty}</p>}
            {items.map((c, i) => (
              <div className="line" key={i}>
                <img src={c.p.img} alt="" />
                <div className="grow">
                  <b>{lang === "ar" ? c.p.ar : c.p.en}</b>
                  <small>{t.size} {c.size} · {fmt(c.p.price)} {t.egp} ({t.est})</small>
                  <div className="qty">
                    <button onClick={() => setQty(i, -1)}>−</button><span>{c.qty}</span>
                    <button onClick={() => setQty(i, 1)}>+</button>
                    <button className="rm" onClick={() => setQty(i, -c.qty)}>{t.remove}</button>
                  </div>
                </div>
                <b>{fmt(c.p.price * c.qty)}</b>
              </div>
            ))}
            {items.length > 0 && (<>
              <div className="totals">
                <div>{t.subtotal}: <b>{fmt(subtotal)} {t.egp}</b></div>
                <div>{t.shipping}: {t.shipLater}</div>
              </div>
              <button className="btn wide" onClick={() => { setDrawer(false); setView("checkout"); window.scrollTo(0, 0); }}>{t.checkout}</button>
            </>)}
            <button className="pill wide" onClick={() => setDrawer(false)}>{t.cont}</button>
          </aside>
        </div>
      )}

      <footer>
        <div><a href="https://www.instagram.com/__ddaisy.store/" target="_blank" rel="noreferrer">Instagram @__ddaisy.store</a> · <a href="https://www.tiktok.com/@_daisy.store" target="_blank" rel="noreferrer">TikTok @_daisy.store</a></div>
        <div>{t.foot}</div>
      </footer>
    </div>
  );
}
