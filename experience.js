/* Reference-inspired mobile storefront experience layer */
(()=>{
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const state={page:"home",product:null,variant:"",variantImage:"",open:"reviews",address:{name:"",phone:"",line:"",city:"",pin:""},payment:"",category:"For You"};
 const money=n=>"₹"+Number(n||0).toLocaleString("en-IN");
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const getProducts=()=>{try{return [...new Map([...$$("[data-product]").map(b=>b.dataset.product).filter(Boolean).map(id=>[id,window.__fkProducts?.find?.(p=>p.id===id)]).filter(x=>x[1])]).values()]}catch{return []}};
 function products(){return (window.__fkProducts||[]).length?window.__fkProducts:[]}
 function pcard(p){return `<button class="xp-card" data-xp-product="${esc(p.id)}"><img src="${esc(p.image||"")}" alt=""><b>${esc(p.name)}</b><small>${esc(p.category||"")}</small><strong>${money(p.price)}</strong></button>`}
 function shell(title,body,active="home"){return `<div class="xp-page"><header class="xp-head"><button data-xp-back>‹</button><b>${title}</b><button data-xp-search>⌕</button></header><main class="xp-content">${body}</main><nav class="xp-nav">${[["home","⌂","Home"],["play","▷","Play"],["categories","▦","Categories"],["account","♙","Account"],["cart","🛒","Cart"]].map(([id,ic,l])=>`<button data-xp-nav="${id}" class="${active===id?"active":""}"><span>${ic}</span>${l}</button>`).join("")}</nav></div>`}
 function home(){state.page="home";location.hash="";location.reload()}
 function showCategory(){state.page="categories";const cats=["For You","Grocery","Fashion","Mobiles","Appliances","Electronics","Smart Gadgets","Home","Beauty & Personal Care"];const all=products();$("#app").innerHTML=shell("All Categories",`<div class="xp-category-layout"><aside>${cats.map(c=>`<button data-xp-cat="${esc(c)}" class="${state.category===c?"active":""}">${esc(c)}</button>`).join("")}</aside><section><h2>Popular Store</h2><div class="xp-grid">${all.slice(0,9).map(pcard).join("")}</div><h2>New & Upcoming Launches</h2><div class="xp-grid">${all.slice().reverse().map(pcard).join("")}</div></section></div>`,"categories")}
 function showAccount(){state.page="account";$("#app").innerHTML=shell("Hey, Tanbir",`<div class="xp-coin"><b>Your SuperCoin balance</b><strong>⚡ 0</strong><p>Extra SuperCoins and benefits</p></div><div class="xp-two"><button>▣ My Orders</button><button>♡ Wishlist</button></div><h2>Finance Options</h2><div class="xp-list"><p>💰　Instant Loan upto ₹15,00,000</p><p>💳　Pre-Approved Credit Card</p><p>▣　Flipkart EMI</p></div><h2>Recently Viewed Stores</h2><div class="xp-grid">${products().slice(0,4).map(pcard).join("")}</div>`,"account")}
 function showPlay(){state.page="play";$("#app").innerHTML=shell("▶ Explore　　🎭 Drama",`<div class="xp-play-tiles"><div>Replay<br><b>Food Price Crash</b></div><div>Replay<br><b>Baby Care Crash</b></div><div>Replay<br><b>Makeup & Fragrance</b></div></div><div class="xp-live-banner">UPCOMING LIVES CALENDAR　 →</div><h2>New Binge Worthy Dramas</h2><div class="xp-grid">${products().slice(0,6).map(pcard).join("")}</div><h2>Videos for you</h2><div class="xp-video-grid"><div>▷ 26.5K</div><div>▷ 26.8K</div></div>`,"play")}
 function showCart(){state.page="cart";$("#app").innerHTML=shell("My Cart",`<div class="xp-empty"><div>🛒</div><h2>Your cart is waiting</h2><p>Choose a product and use Buy Now to continue.</p><button data-xp-nav="home">Continue shopping</button></div>`,"cart")}
 function showProduct(id,fromHistory=false){
  const p=products().find(x=>String(x.id)===String(id));if(!p)return;
  if(!fromHistory)history.pushState({xpPage:"product",productId:String(id)},"",location.pathname+location.search);
  const isNewProduct=String(state.product?.id)!==String(p.id);state.page="product";state.product=p;
  if(isNewProduct){state.variant=p.color_variants?.[0]?.name||"";state.variantImage=p.color_variants?.[0]?.image_url||"";}
  const all=products(),similar=all.filter(x=>String(x.id)!==String(p.id)),gallery=[...new Set([p.image,...(Array.isArray(p.gallery_urls)?p.gallery_urls:[])].filter(Boolean))];
  const variants=Array.isArray(p.color_variants)?p.color_variants.filter(v=>v&&v.name):[];
  const optionType=variants.length&&/^\d+$/.test(String(state.variant||variants[0].name))?"Size":"Colour";
  const off=p.old&&Number(p.old)>Number(p.price)?Math.round((1-Number(p.price)/Number(p.old))*100):0;
  const count=Number(p.review_count||0),rated=p.rating!==undefined&&p.rating!==null&&String(p.rating)!=="";
  const rail=(items)=>'<div class="xp-rail">'+items.map(pcard).join("")+'</div>';
  const cards=similar.slice(0,8),discounted=similar.slice(2,8),bought=similar.slice(0,6);
  $("#app").innerHTML=`<div class="xp-detail"><header class="xp-head"><button data-xp-back aria-label="Back">‹</button><input placeholder="Search for products" readonly tabindex="-1"><button data-xp-nav="cart" aria-label="Cart">🛒</button></header>
  <div class="xp-hero-photo"><div class="xp-photo-track" data-xp-photo-track>${(gallery.length?gallery:[p.image]).map((url,i)=>`<div class="xp-photo-slide"><img src="${esc(i===0?(state.variantImage||url):url)}" alt="${esc(p.name)} photo ${i+1}" draggable="false"></div>`).join("")}</div><button class="xp-heart" data-xp-wishlist aria-label="Add to wishlist">♥</button></div>
  ${gallery.length>1?`<div class="xp-photo-dots" data-xp-photo-dots>${gallery.map((_,i)=>`<button type="button" data-xp-photo-dot="${i}" class="${i===0?"active":""}" aria-label="Show photo ${i+1}"></button>`).join("")}</div>`:""}
  <section class="xp-detail-info"><p class="xp-brand">${esc(p.brand||p.category||"Store")}</p><h1>${esc(p.name)}</h1><p class="xp-rating">${rated?`★ ${esc(p.rating)}　|　${count.toLocaleString("en-IN")} ratings`:"No ratings yet"}</p>
   <div class="xp-deal-label">SUPER DEALS</div><div class="xp-price">${off?`<span class="xp-off-label">↓ ${off}% OFF</span>`:""} ${p.old?`<del>${money(p.old)}</del>`:""} <b>${money(p.price)}</b></div>
   <div class="xp-savings">${off?`Special price · You save ${money(Number(p.old)-Number(p.price))}`:"Great value on this product"}</div><small class="xp-tax-note">Inclusive of all taxes</small>
  </section>
  <section class="xp-ref-section xp-offer-panel"><div class="xp-ref-title">Apply for Card, EMI and Pay Later <span>⌃</span></div><div class="xp-ref-offer-rail"><article><b>Card cashback & discounts</b><p>Check eligible bank offers at checkout.</p><strong>View offers ›</strong></article><article><b>Easy EMI options</b><p>Available payment options are shown before payment.</p><strong>Know more ›</strong></article></div></section>
  <section class="xp-ref-section"><h2>Delivery details</h2><div class="xp-ref-info blue"><span>⌖</span><div><b>Deliver to your location</b><small>Choose your address to check delivery availability.</small></div><button type="button" data-xp-delivery>›</button></div><div class="xp-ref-info"><span>♧</span><div><b>Delivery estimate</b><small>Estimated delivery will be confirmed during checkout.</small></div></div><div class="xp-ref-seller"><span>▤</span><div><b>Seller details</b><small>Seller information is shown with order details.</small></div><strong>See details</strong></div></section>
  <section class="xp-ref-section"><div class="xp-ref-title">Shop with peace of mind <span>⌃</span></div><div class="xp-ref-domestic"><span>▤ ✓</span> Domestic</div><div class="xp-ref-services">
    <div><b class="xp-service-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M13 13.5A17 17 0 1 1 9 30" stroke="#202124" stroke-width="2.4" stroke-linecap="round"/><path d="M8 18v-8l8 2" stroke="#202124" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 18h14l5 5v12H17z" fill="#2878E8" stroke="#1765CC" stroke-width="1.5" stroke-linejoin="round"/><path d="M17 18l5-5h13l-4 5" fill="#72A9F5" stroke="#1765CC" stroke-width="1.5" stroke-linejoin="round"/><path d="M24 24h7v7h-7z" fill="#fff" opacity=".95"/><path d="m24 24 3.5 3 3.5-3" stroke="#1765CC" stroke-width="1.2"/></svg></b><small>7-Day<br>Return ›</small></div>
    <div><b class="xp-service-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><rect x="6" y="12" width="36" height="24" rx="5" stroke="#252525" stroke-width="2.3"/><path d="M10 17h28" stroke="#252525" stroke-width="1.5"/><path d="M24 19v12M28 22c-.9-1-2-1.4-3.7-1.4-2.2 0-3.5 1.1-3.5 2.6 0 3.8 7.2 1.7 7.2 5.7 0 1.6-1.5 2.8-3.8 2.8-1.6 0-3-.6-4-1.7" stroke="#2878E8" stroke-width="2.1" stroke-linecap="round"/></svg></b><small>Secure UPI<br>payment ›</small></div>
    <div><b class="xp-service-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M9 25v-4a15 15 0 0 1 30 0v4" stroke="#222" stroke-width="2.3" stroke-linecap="round"/><path d="M8 24h7v12h-3a4 4 0 0 1-4-4zM40 24h-7v12h3a4 4 0 0 0 4-4z" fill="#DCEBFF" stroke="#222" stroke-width="1.8" stroke-linejoin="round"/><text x="24" y="30" text-anchor="middle" font-size="11" font-weight="800" fill="#2878E8">24×7</text></svg></b><small>Customer<br>support ›</small></div>
  </div></section>
  <section class="xp-ref-section xp-ref-products"><div class="xp-ref-title"><h2>Similar Products</h2><span class="xp-ref-arrow">➜</span></div>${rail(cards)}</section>
  <section class="xp-ref-section xp-ref-accordion"><button data-xp-accordion="details"><span><b>All details</b><small>Features, description and more</small></span><i>${state.open==="details"?"⌃":"⌄"}</i></button>${state.open==="details"?`<div class="xp-acc-body"><p>${esc(p.description||"Product information and specifications will be updated by the store.")}</p><div class="xp-pdp-spec-row"><span>Brand</span><b>${esc(p.brand||"—")}</b></div><div class="xp-pdp-spec-row"><span>Category</span><b>${esc(p.category||"General")}</b></div></div>`:""}</section>
  <section class="xp-ref-section xp-ref-products"><h2>Discounts on Similar Products</h2>${rail(discounted)}</section>
  <section class="xp-ref-section"><div class="xp-ref-title">Protection plans <span>⌃</span></div><article class="xp-ref-protection"><div><b>Product Protection Plan</b><strong>Optional</strong></div><p>Protection plan details and pricing, where available, will be shown at checkout.</p><small>✓ Service and support details</small><small>✓ Plan information before purchase</small></article></section>
  <section class="xp-ref-section xp-ref-accordion"><button data-xp-accordion="reviews"><span><b>Ratings and reviews</b><small>${rated?esc(p.rating)+" ★ · "+count.toLocaleString("en-IN")+" ratings":"No ratings yet"}</small></span><i>${state.open==="reviews"?"⌃":"⌄"}</i></button>${state.open==="reviews"?`<div class="xp-acc-body"><strong>${rated?"★ "+esc(p.rating)+" average rating":"No customer ratings yet"}</strong><p>${count?count.toLocaleString("en-IN")+" customer ratings are recorded for this product.":"Customer reviews will appear here when they are available."}</p></div>`:""}</section>
  <section class="xp-ref-section xp-ref-accordion"><button data-xp-accordion="questions"><span><b>Questions and Answers</b><small>No questions and answers available</small></span><i>${state.open==="questions"?"⌃":"⌄"}</i></button>${state.open==="questions"?'<div class="xp-acc-body"><p>No questions and answers available.</p></div>':""}</section>
  <section class="xp-ref-section"><div class="xp-ref-bank-banner"><b>Special offers on your purchase</b><span>Check available bank and UPI offers at checkout</span></div></section>
  <section class="xp-ref-section xp-ref-products"><div class="xp-ref-title"><h2>Bought Together</h2><span class="xp-ref-arrow">➜</span></div>${rail(bought)}</section>
  <section class="xp-ref-section xp-ref-interest"><h2>You might be interested in</h2><div class="xp-ref-interest-row"><span>✦</span><div><b>Explore more products</b><small>Browse products from the store catalogue</small></div><i>›</i></div><div class="xp-ref-interest-row"><span>⌕</span><div><b>More in ${esc(p.category||"For You")}</b><small>Discover related products</small></div><i>›</i></div></section>
  ${variants.length?`<section class="xp-detail-info xp-variant-panel"><h3>Selected ${optionType}: ${esc(state.variant||variants[0].name)}</h3><div class="xp-variants">${variants.map((v,i)=>`<button type="button" data-xp-variant="${i}" class="${state.variant===v.name?"selected":""}">${esc(v.name)}</button>`).join("")}</div></section>`:""}
  <div class="xp-buybar"><button data-xp-buy>Buy now</button></div></div>`;
  window.scrollTo(0,0);document.documentElement.scrollTop=0;document.body.scrollTop=0;const appRoot=$("#app");if(appRoot)appRoot.scrollTop=0;const detail=document.querySelector(".xp-detail");if(detail)detail.scrollTop=0;
  const photoTrack=document.querySelector("[data-xp-photo-track]"),photoDots=[...document.querySelectorAll("[data-xp-photo-dot]")];
  if(photoTrack&&photoDots.length){let photoIndex=0;const updatePhotoDots=()=>{const w=photoTrack.clientWidth||1;photoIndex=Math.max(0,Math.min(photoDots.length-1,Math.round(photoTrack.scrollLeft/w)));photoDots.forEach((d,i)=>d.classList.toggle("active",i===photoIndex));};photoTrack.addEventListener("scroll",()=>requestAnimationFrame(updatePhotoDots),{passive:true});photoDots.forEach((d,i)=>d.addEventListener("click",()=>photoTrack.scrollTo({left:i*photoTrack.clientWidth,behavior:"smooth"})));}
  document.querySelectorAll("[data-xp-delivery]").forEach(b=>b.onclick=()=>toast("Delivery address can be selected during checkout."));
  requestAnimationFrame(()=>{window.scrollTo(0,0);document.documentElement.scrollTop=0;document.body.scrollTop=0;});
 }

 // Lift the fixed Buy now bar above the Android keyboard while an input is focused.
 function syncBuyBarToKeyboard(){const vv=window.visualViewport;const bar=document.querySelector(".xp-detail .xp-buybar");if(!vv||!bar)return;const keyboard=Math.max(0,window.innerHeight-vv.height-vv.offsetTop);bar.style.bottom=keyboard+"px";}
 if(window.visualViewport){window.visualViewport.addEventListener("resize",syncBuyBarToKeyboard);window.visualViewport.addEventListener("scroll",syncBuyBarToKeyboard);window.addEventListener("resize",syncBuyBarToKeyboard);}
 function checkout(fromHistory=false){const p=state.product;if(!p)return;if(!fromHistory)history.pushState({xpPage:"checkout",productId:String(p.id)},"",location.pathname+location.search);state.page="checkout";const rating=Number(p.rating||4.2);const description=p.description||"Product details and specifications will be shown here.";$( "#app" ).innerHTML=shell("Confirm details",`<div class="xp-checkout">
  <div class="xp-checkout-progress" aria-label="Checkout progress">
   <div class="xp-progress-step done"><span>✓</span><small>Delivery</small></div><i class="done"></i>
   <div class="xp-progress-step active"><span>2</span><small>Review</small></div><i></i>
   <div class="xp-progress-step"><span>3</span><small>Payment</small></div><i></i>
   <div class="xp-progress-step"><span>4</span><small>Done</small></div>
  </div>
  <section class="xp-checkout-card xp-delivery-card">
   <div class="xp-checkout-section-title"><span class="xp-section-icon">⌖</span><div><h2>Delivery address</h2><p>Where should we deliver your order?</p></div></div>
   <form id="xp-address" class="xp-form">
    <label>Full name<input name="name" autocomplete="name" placeholder="Enter your full name" required value="${esc(state.address.name)}"></label>
    <label>Mobile number<input name="phone" autocomplete="tel" inputmode="numeric" placeholder="10-digit mobile number" required pattern="[0-9]{10}" value="${esc(state.address.phone)}"></label>
    <label>Address<textarea name="line" autocomplete="street-address" placeholder="House no., street, area" required>${esc(state.address.line)}</textarea></label>
    <div class="xp-form-two"><label>City / State<input name="city" autocomplete="address-level2" placeholder="City, State" required value="${esc(state.address.city)}"></label><label>PIN code<input name="pin" autocomplete="postal-code" inputmode="numeric" placeholder="6-digit PIN" required pattern="[0-9]{6}" value="${esc(state.address.pin)}"></label></div>
    <button type="submit">Continue to payment <span>→</span></button>
   </form>
  </section>
  <section class="xp-checkout-card xp-summary-card">
   <div class="xp-checkout-section-title"><span class="xp-section-icon">▣</span><div><h2>Order summary</h2><p>Review your selected product</p></div></div>
   <div class="xp-order-line">
    <div class="xp-order-image"><img src="${esc(p.image||"")}" alt="${esc(p.name)}"></div>
    <div class="xp-order-copy"><span class="xp-order-tag">YOUR ITEM</span><b>${esc(p.name)}</b>
     <div class="xp-order-rating"><strong>★ ${esc(p.rating||"4.2")}</strong><span>Customer rating</span></div>
     <p>Option: ${esc(state.variant||"Standard")}</p>
     <strong class="xp-order-price">${money(p.price)}</strong>
    </div>
   </div>
   <div class="xp-product-description"><h3>Product details</h3><p>${esc(description)}</p><div><span>Category</span><b>${esc(p.category||"General")}</b></div><div><span>Brand</span><b>${esc(p.brand||"—")}</b></div></div>
   <div class="xp-price-breakdown"><div><span>Price</span><b>${money(p.price)}</b></div><div><span>Delivery charges</span><b class="xp-free">FREE</b></div><div class="xp-grand-total"><span>Order total</span><strong>${money(p.price)}</strong></div></div>
  </section>
  <div class="xp-checkout-assurance"><span>✓ Secure checkout</span><span>✓ Clear price details</span><span>✓ Customer support</span></div>
 </div>`,"cart");}
 async function payment(fromHistory=false){const p=state.product;if(!p)return;if(!fromHistory)history.pushState({xpPage:"payment",productId:String(p.id)},"",location.pathname+location.search);let settings={};try{const r=await fetch("/api/storefront-config",{cache:"no-store"});if(r.ok){const d=await r.json();settings=d.settings||{};}}catch(e){console.warn("Could not load UPI settings",e);}const methods=[{id:"PhonePe",logo:"https://cdn.simpleicons.org/phonepe/5F259F",cls:"phonepe",sub:"Pay using PhonePe UPI"},{id:"Google Pay",logo:"https://cdn.simpleicons.org/googlepay/4285F4",cls:"gpay",sub:"Fast and secure Google Pay"},{id:"Paytm",logo:"https://cdn.simpleicons.org/paytm/00BAF2",cls:"paytm",sub:"Pay with Paytm UPI"},{id:"Other UPI",logo:"",cls:"other",sub:"Use any other UPI app"}];if(!state.payment)state.payment="PhonePe";const upiId=String(settings.upi_id||"").trim();const upiName=String(settings.upi_name||"Flipkart Store").trim();const qr=String(settings.upi_qr_url||"");$("#app").innerHTML=shell("Payment",`<div class="xp-payment-page">
 <div class="xp-payment-progress"><span class="complete">✓ Address</span><i></i><span class="complete">✓ Review</span><i></i><span class="current">3 Payment</span></div>
 <div class="xp-payment-intro"><h2>Choose a payment method</h2><p>Select your preferred UPI app to continue.</p></div>
 <section class="xp-payment-card">
  <div class="xp-payment-card-head"><div><b>UPI payment options</b><small>Choose one option below</small></div><span class="xp-verified-mark">UPI</span></div>
  <div class="xp-pay-options xp-pay-list">${methods.map(m=>`<button type="button" data-xp-pay="${m.id}" class="xp-pay-option ${state.payment===m.id?"selected":""}" aria-pressed="${state.payment===m.id}"><span class="xp-pay-logo ${m.cls}">${m.logo?`<img src="${m.logo}" alt="${m.id} logo" loading="lazy">`:`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="#eef4ff"/><path d="M15 24h18M24 15l9 9-9 9" fill="none" stroke="#2463c7" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`}</span><span class="xp-pay-label"><b>${m.id}</b><small>${m.sub}</small></span><span class="xp-pay-radio">${state.payment===m.id?"✓":""}</span></button>`).join("")}</div>
 </section>
 <section class="xp-payment-total"><div><span>Payable amount</span><strong>${money(p.price)}</strong></div><small>Final amount for this order</small></section>
 <section class="xp-upi-destination"><div><b>Paying to</b><strong>${esc(upiName)}</strong><span>${esc(upiId||"UPI ID not set by store admin")}</span></div>${qr?`<img src="${esc(qr)}" alt="Store UPI QR code">`:""}</section>
 <div class="xp-payment-security"><span>♧</span><div><b>UPI payment</b><small>Continue opens your selected UPI app with the store UPI ID and order amount filled in.</small></div></div>
 <button class="xp-continue xp-payment-continue" type="button" data-xp-continue-pay ${upiId?"":"disabled"}>Continue to payment <span>→</span></button>
 <p class="xp-payment-preview">After paying, keep the UPI app's payment confirmation. This store cannot automatically verify a transfer.</p>
 </div>`,"cart");}

 document.addEventListener("click",e=>{
  const product=e.target.closest("[data-xp-product],[data-product]");if(product){const id=product.dataset.xpProduct||product.dataset.product;if(id){e.preventDefault();e.stopImmediatePropagation();showProduct(id);return}}
  const nav=e.target.closest("[data-xp-nav]");if(nav){e.preventDefault();e.stopImmediatePropagation();({home,play:showPlay,categories:showCategory,account:showAccount,cart:showCart})[nav.dataset.xpNav]?.();return}
  const v=e.target.closest("[data-xp-variant],[data-xp-size],[data-option-value],[data-product-option],[data-variant-value]");if(v){e.preventDefault();e.stopPropagation();const raw=(v.hasAttribute("data-xp-variant")?v.textContent:(v.dataset.xpSize??v.dataset.optionValue??v.dataset.productOption??v.dataset.variantValue??v.value??v.textContent));const label=String(raw??"").trim();if(label){state.variant=label;const heading=document.querySelector(".xp-detail-info h3");const kind=(v.dataset.optionType||v.dataset.optionKind||"").toLowerCase();const isSize=kind==="size"||/^\d+(?:\s*(?:cm|mm|inch|in))?$/i.test(label);if(heading)heading.textContent="Selected "+(isSize?"Size":"Colour")+": "+label;const group=v.parentElement;group?.querySelectorAll("button,[role=option],input").forEach(b=>{const active=b===v;b.classList.toggle("selected",active);b.setAttribute("aria-pressed",active?"true":"false");if("checked" in b)b.checked=active;});const options=state.product?.color_variants||[];const choice=options.find(x=>String(x.name).toLowerCase()===label.toLowerCase())||options[Number(v.dataset.xpVariant)];if(choice?.image_url){state.variantImage=choice.image_url;const photo=document.querySelector(".xp-hero-photo img");if(photo){const preload=new Image();preload.onload=()=>{photo.style.opacity="0";setTimeout(()=>{photo.src=choice.image_url;photo.style.opacity="1";},100);};preload.src=choice.image_url;}}}return}
  const acc=e.target.closest("[data-xp-accordion]");if(acc){state.open=state.open===acc.dataset.xpAccordion?"":acc.dataset.xpAccordion;showProduct(state.product.id);return}
  const heart=e.target.closest("[data-xp-wishlist]");if(heart){e.preventDefault();heart.classList.toggle("is-liked");heart.setAttribute("aria-label",heart.classList.contains("is-liked")?"Remove from wishlist":"Add to wishlist");return}
  if(e.target.closest("[data-xp-buy]")){checkout();return}
  const back=e.target.closest("[data-xp-back]");if(back){if(history.state?.xpPage)history.back();else home();return}
  const pay=e.target.closest("[data-xp-pay]");if(pay){state.payment=pay.dataset.xpPay;payment();return}
  if(e.target.closest("[data-xp-continue-pay]")){const button=e.target.closest("[data-xp-continue-pay]");const amount=Number(state.product?.price||0);const destination=document.querySelector(".xp-upi-destination span");const upiId=destination?.textContent?.trim()||"";if(!upiId||upiId==="UPI ID not set by store admin"){button.disabled=true;return;}const name=document.querySelector(".xp-upi-destination strong")?.textContent?.trim()||"Store";const note=("Flipkart order "+(state.product?.name||"")).slice(0,70);const params=new URLSearchParams({pa:upiId,pn:name,am:amount.toFixed(2),cu:"INR",tn:note});window.location.href="upi://pay?"+params.toString();return}
  const cat=e.target.closest("[data-xp-cat]");if(cat){state.category=cat.dataset.xpCat;$$("[data-xp-cat]").forEach(x=>x.classList.toggle("active",x===cat));return}
  if(e.target.closest("[data-xp-search]")){home();return}
 },true);
 document.addEventListener("submit",e=>{if(e.target.id!=="xp-address")return;e.preventDefault();state.address=Object.fromEntries(new FormData(e.target));payment()},true);
 document.addEventListener("click",e=>{if(e.target.closest("[data-xp-nav='home']")&&state.page!=="home"){home()}},false);
 // Product data is exposed after the existing catalogue finishes loading.
 const observer=new MutationObserver(()=>{if(state.page==="home"){const root=$("#app");if(root&&!root.dataset.xpReady){root.dataset.xpReady="1";}}});
 observer.observe($("#app"),{childList:true,subtree:true});
 if(!history.state?.xpPage)history.replaceState({xpPage:"home"},"",location.pathname+location.search);
  window.addEventListener("popstate",e=>{const route=e.state?.xpPage||"home";const id=e.state?.productId;if(route==="home"){location.reload();return;}if(id){const p=products().find(x=>String(x.id)===String(id));if(p)state.product=p;}if(route==="product"&&id)showProduct(id,true);else if(route==="checkout"&&state.product)checkout(true);else if(route==="payment"&&state.product)payment(true);else location.reload();});
  window.addEventListener("hashchange",()=>{if(!location.hash)home()});
})();