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
 function showProduct(id){const p=products().find(x=>String(x.id)===String(id));if(!p)return;const isNewProduct=String(state.product?.id)!==String(p.id);state.page="product";state.product=p;if(isNewProduct){state.variant=p.color_variants?.[0]?.name||"";state.variantImage=p.color_variants?.[0]?.image_url||"";}const similar=products().filter(x=>x.id!==p.id).slice(0,6);const variants=Array.isArray(p.color_variants)?p.color_variants.filter(v=>v&&v.name):[];const optionType=variants.length&&/^\d+$/.test(String(state.variant||variants[0].name))?"Size":"Colour";$("#app").innerHTML=`<div class="xp-detail"><header class="xp-head"><button data-xp-back>‹</button><input placeholder="Search for products"><button data-xp-nav="cart">🛒</button></header><div class="xp-hero-photo"><img src="${esc(state.variantImage||p.image||"")}" alt="${esc(p.name)}"><button class="xp-heart" data-xp-wishlist aria-label="Add to wishlist">♥</button><span>★ ${esc(p.rating||"4.2")}　|　Verified ratings</span></div><section class="xp-detail-info"><p class="xp-brand">${esc(p.brand||p.category||"Store")}</p><h1>${esc(p.name)}</h1><p class="xp-rating">★ ${esc(p.rating||"4.2")}　|　Ratings & reviews</p><div class="xp-price"><b>${money(p.price)}</b> ${p.old?`<del>${money(p.old)}</del>`:""} <span>Value 365</span></div><p class="xp-stock">Only few left · Delivery estimate shown at checkout</p>${variants.length?`<h3>Selected ${optionType}: ${esc(state.variant||variants[0].name)}</h3><div class="xp-variants">${variants.map((v,i)=>`<button type="button" data-xp-variant="${i}" class="${state.variant===v.name?"selected":""}">${esc(v.name)}</button>`).join("")}</div>`:""}<div class="xp-benefits"><span>▣ 10-Day Return</span><span>₹ UPI Payment</span><span>24×7 Support</span></div><h2>Similar Products</h2><div class="xp-rail">${similar.map(pcard).join("")}</div>${["highlights","details","reviews","questions"].map((k,i)=>`<section class="xp-accordion"><button data-xp-accordion="${k}"><b>${["Product highlights","All details","Ratings and reviews","Questions and Answers"][i]}</b><span>${state.open===k?"⌃":"⌄"}</span></button>${state.open===k?`<div class="xp-acc-body">${k==="reviews"?`<strong>★ ${esc(p.rating||"4.2")}　Average</strong><p>Based on customer ratings</p><div class="xp-review"><b>★★★★★　Classy product</b><p>Good product quality and value.</p><small>Verified buyer</small></div>`:k==="questions"?"No questions yet":`<p>${esc(p.description||"Product features, specifications and usage details.")}</p><p>Category: ${esc(p.category||"General")}</p>`}</div>`:""}</section>`).join("")}</section><div class="xp-buybar"><button data-xp-buy>Buy now</button></div></div>`;window.scrollTo(0,0);document.documentElement.scrollTop=0;document.body.scrollTop=0;const appRoot=$("#app");if(appRoot)appRoot.scrollTop=0;const detail=document.querySelector(".xp-detail");if(detail)detail.scrollTop=0;requestAnimationFrame(()=>{window.scrollTo(0,0);document.documentElement.scrollTop=0;document.body.scrollTop=0;});}

 // Lift the fixed Buy now bar above the Android keyboard while an input is focused.
 function syncBuyBarToKeyboard(){const vv=window.visualViewport;const bar=document.querySelector(".xp-detail .xp-buybar");if(!vv||!bar)return;const keyboard=Math.max(0,window.innerHeight-vv.height-vv.offsetTop);bar.style.bottom=keyboard+"px";}
 if(window.visualViewport){window.visualViewport.addEventListener("resize",syncBuyBarToKeyboard);window.visualViewport.addEventListener("scroll",syncBuyBarToKeyboard);window.addEventListener("resize",syncBuyBarToKeyboard);}
 function checkout(){const p=state.product;if(!p)return;state.page="checkout";const rating=Number(p.rating||4.2);const description=p.description||"Product details and specifications will be shown here.";$( "#app" ).innerHTML=shell("Confirm details",`<div class="xp-checkout">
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
 function payment(){const p=state.product;const methods=[{id:"PhonePe",logo:"https://cdn.simpleicons.org/phonepe/5F259F",cls:"phonepe",sub:"Pay using PhonePe UPI"},{id:"Google Pay",logo:"https://cdn.simpleicons.org/googlepay/4285F4",cls:"gpay",sub:"Fast and secure Google Pay"},{id:"Paytm",logo:"https://cdn.simpleicons.org/paytm/00BAF2",cls:"paytm",sub:"Pay with Paytm UPI"},{id:"Other UPI",logo:"",cls:"other",sub:"Use any other UPI app"}];$("#app").innerHTML=shell("Payment",`<div class="xp-payment-page">
 <div class="xp-payment-progress"><span class="complete">✓ Address</span><i></i><span class="complete">✓ Review</span><i></i><span class="current">3 Payment</span></div>
 <div class="xp-payment-intro"><h2>Choose a payment method</h2><p>Select your preferred UPI app to continue.</p></div>
 <section class="xp-payment-card">
  <div class="xp-payment-card-head"><div><b>UPI payment options</b><small>Choose one option below</small></div><span class="xp-verified-mark">UPI</span></div>
  <div class="xp-pay-options xp-pay-list">${methods.map(m=>`<button type="button" data-xp-pay="${m.id}" class="xp-pay-option ${state.payment===m.id?"selected":""}" aria-pressed="${state.payment===m.id}"><span class="xp-pay-logo ${m.cls}">${m.logo?`<img src="${m.logo}" alt="${m.id} logo" loading="lazy">`:`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="#eef4ff"/><path d="M15 24h18M24 15l9 9-9 9" fill="none" stroke="#2463c7" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`}</span><span class="xp-pay-label"><b>${m.id}</b><small>${m.sub}</small></span><span class="xp-pay-radio">${state.payment===m.id?"✓":""}</span></button>`).join("")}</div>
 </section>
 <section class="xp-payment-total"><div><span>Payable amount</span><strong>${money(p.price)}</strong></div><small>Final amount for this order</small></section>
 <div class="xp-payment-security"><span>♧</span><div><b>Safe and secure payment</b><small>Your payment option is selected on this preview screen.</small></div></div>
 <button class="xp-continue xp-payment-continue" type="button" disabled>Continue to payment</button>
 <p class="xp-payment-preview">Online payment is not activated on this preview yet.</p>
 </div>`,"cart");}

 document.addEventListener("click",e=>{
  const product=e.target.closest("[data-xp-product],[data-product]");if(product){const id=product.dataset.xpProduct||product.dataset.product;if(id){e.preventDefault();e.stopImmediatePropagation();showProduct(id);return}}
  const nav=e.target.closest("[data-xp-nav]");if(nav){e.preventDefault();e.stopImmediatePropagation();({home,play:showPlay,categories:showCategory,account:showAccount,cart:showCart})[nav.dataset.xpNav]?.();return}
  const v=e.target.closest("[data-xp-variant],[data-xp-size],[data-option-value],[data-product-option],[data-variant-value]");if(v){e.preventDefault();e.stopPropagation();const raw=(v.hasAttribute("data-xp-variant")?v.textContent:(v.dataset.xpSize??v.dataset.optionValue??v.dataset.productOption??v.dataset.variantValue??v.value??v.textContent));const label=String(raw??"").trim();if(label){state.variant=label;const heading=document.querySelector(".xp-detail-info h3");const kind=(v.dataset.optionType||v.dataset.optionKind||"").toLowerCase();const isSize=kind==="size"||/^\d+(?:\s*(?:cm|mm|inch|in))?$/i.test(label);if(heading)heading.textContent="Selected "+(isSize?"Size":"Colour")+": "+label;const group=v.parentElement;group?.querySelectorAll("button,[role=option],input").forEach(b=>{const active=b===v;b.classList.toggle("selected",active);b.setAttribute("aria-pressed",active?"true":"false");if("checked" in b)b.checked=active;});const options=state.product?.color_variants||[];const choice=options.find(x=>String(x.name).toLowerCase()===label.toLowerCase())||options[Number(v.dataset.xpVariant)];if(choice?.image_url){state.variantImage=choice.image_url;const photo=document.querySelector(".xp-hero-photo img");if(photo){const preload=new Image();preload.onload=()=>{photo.style.opacity="0";setTimeout(()=>{photo.src=choice.image_url;photo.style.opacity="1";},100);};preload.src=choice.image_url;}}}return}
  const acc=e.target.closest("[data-xp-accordion]");if(acc){state.open=state.open===acc.dataset.xpAccordion?"":acc.dataset.xpAccordion;showProduct(state.product.id);return}
  const heart=e.target.closest("[data-xp-wishlist]");if(heart){e.preventDefault();heart.classList.toggle("is-liked");heart.setAttribute("aria-label",heart.classList.contains("is-liked")?"Remove from wishlist":"Add to wishlist");return}
  if(e.target.closest("[data-xp-buy]")){checkout();return}
  const back=e.target.closest("[data-xp-back]");if(back){if(state.page==="checkout"){showProduct(state.product.id)}else home();return}
  const pay=e.target.closest("[data-xp-pay]");if(pay){state.payment=pay.dataset.xpPay;payment();return}
  const cat=e.target.closest("[data-xp-cat]");if(cat){state.category=cat.dataset.xpCat;$$("[data-xp-cat]").forEach(x=>x.classList.toggle("active",x===cat));return}
  if(e.target.closest("[data-xp-search]")){home();return}
 },true);
 document.addEventListener("submit",e=>{if(e.target.id!=="xp-address")return;e.preventDefault();state.address=Object.fromEntries(new FormData(e.target));payment()},true);
 document.addEventListener("click",e=>{if(e.target.closest("[data-xp-nav='home']")&&state.page!=="home"){home()}},false);
 // Product data is exposed after the existing catalogue finishes loading.
 const observer=new MutationObserver(()=>{if(state.page==="home"){const root=$("#app");if(root&&!root.dataset.xpReady){root.dataset.xpReady="1";}}});
 observer.observe($("#app"),{childList:true,subtree:true});
 window.addEventListener("hashchange",()=>{if(!location.hash)home()});
})();