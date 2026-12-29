const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store, no-cache, must-revalidate","X-Content-Type-Options":"nosniff"}});
const BASE="https://zexzrkaiqrlabnvkmvsn.supabase.co/rest/v1/";
async function sb(env,path,init={}){if(!env.SUPABASE_SERVICE_ROLE_KEY)throw new Error("Order service is not configured.");const r=await fetch(BASE+path,{...init,headers:{apikey:env.SUPABASE_SERVICE_ROLE_KEY,Authorization:"Bearer "+env.SUPABASE_SERVICE_ROLE_KEY,"Content-Type":"application/json",Prefer:"return=representation",...(init.headers||{})}});const d=await r.json().catch(()=>null);if(!r.ok)throw new Error(d?.message||d?.hint||("Database request failed ("+r.status+")."));return d;}
const hash=async value=>{const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value));return [...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,"0")).join("");};
const safe=(v)=>v&&typeof v==="object"&&!Array.isArray(v)?v:{};
function deviceInfo(ua){const s=String(ua||"");return {device_type:/iPad|Tablet|PlayBook/i.test(s)?"Tablet":/Mobi|Android|iPhone|iPod/i.test(s)?"Mobile":"Desktop",os:/Android/i.test(s)?"Android":/iPhone|iPad|iPod/i.test(s)?"iOS":/Windows/i.test(s)?"Windows":/Mac OS X|Macintosh/i.test(s)?"macOS":/Linux/i.test(s)?"Linux":"Unknown",browser:/SamsungBrowser/i.test(s)?"Samsung Internet":/Edg\//i.test(s)?"Edge":/Firefox\//i.test(s)?"Firefox":/Chrome\//i.test(s)?"Chrome":/Safari\//i.test(s)?"Safari":"Other"};}
const clean=(v,n=240)=>String(v??"").trim().slice(0,n);
async function onRequest({request,env}){
 const origin=request.headers.get("Origin");if(origin&&origin!==new URL(request.url).origin)return json({error:"Request origin not allowed."},403);
 try{
  if(request.method==="POST"){
   const b=await request.json().catch(()=>null);if(!b)return json({error:"Invalid order details."},400);
   const token=clean(b.token,128),productId=clean(b.product_id,80),name=clean(b.customer_name,100),phone=clean(b.phone,24),address=clean(b.address,300),city=clean(b.city,100),state=clean(b.state,100),postal=clean(b.postal_code,12);
   if(!/^[a-f0-9]{64}$/i.test(token))return json({error:"Please refresh and try placing your order again."},400);
   if(!productId||!name||!/^[0-9+ -]{10,18}$/.test(phone)||!address||!city||!state||!/^[0-9]{6}$/.test(postal))return json({error:"Please enter your name, valid phone number and complete delivery address."},400);
   const products=await sb(env,"products?select=id,name,image_url,price,stock_quantity,is_active&id=eq."+encodeURIComponent(productId)+"&limit=1");
   const product=products?.[0];if(!product||!product.is_active)return json({error:"This product is no longer available. Please refresh the store."},404);
   if(Number(product.stock_quantity||0)<=0)return json({error:"This product is currently out of stock."},409);
   const settingsRows=await sb(env,"fk_store_settings?select=payload&id=eq.true&limit=1");
   const settings=safe(settingsRows?.[0]?.payload),upiId=clean(settings.upi_id,120),upiName=clean(settings.upi_name||"Flipkart Store",120);
   if(!upiId||!upiId.includes("@"))return json({error:"UPI ID is not set in Admin Dashboard → UPI settings."},409);
   const price=Number(product.price);if(!Number.isFinite(price)||price<=0)return json({error:"The product price is invalid."},409);
   const orderNumber="FK"+new Date().toISOString().slice(2,10).replace(/-/g,"")+crypto.randomUUID().slice(0,6).toUpperCase();
   const payload={order_number:orderNumber,status:"pending",payment_method:"UPI",payment_status:"pending",customer_name:name,phone,address,shipping_address:address,city,shipping_city:city,state,shipping_state:state,postal_code:postal,shipping_postal_code:postal,subtotal:price,total:price,currency:"INR",items:[{product_id:product.id,name:product.name,image_url:product.image_url||"",price,quantity:1}]};
   const tokenHash=await hash(token),sourceProductLinkId=clean(b.source_product_link_id,80)===productId?productId:"";
   const inserted=await sb(env,"fk_orders",{method:"POST",body:JSON.stringify({user_id:null,order_number:orderNumber,payload,customer_token_hash:tokenHash})});
   const order=inserted?.[0];if(!order?.id)throw new Error("Order could not be saved.");
   try{await sb(env,"fk_order_items",{method:"POST",body:JSON.stringify({order_id:order.id,payload:{product_id:product.id,name:product.name,image_url:product.image_url||"",price,quantity:1}})});}catch(e){await sb(env,"fk_orders?id=eq."+encodeURIComponent(order.id),{method:"DELETE"}).catch(()=>{});throw e;}
   if(sourceProductLinkId){try{await sb(env,"product_link_events",{method:"POST",body:JSON.stringify({product_id:sourceProductLinkId,event_type:"order",...deviceInfo(request.headers.get("User-Agent"))})});}catch(e){console.warn("Product link order attribution could not be recorded.",e);}}
   const params=new URLSearchParams({pa:upiId,pn:upiName,am:price.toFixed(2),cu:"INR",tn:"Order "+orderNumber});
   return json({ok:true,order:{id:order.id,order_number:orderNumber,status:"pending",payment_status:"pending",total:price,created_at:order.created_at,items:payload.items},upi_url:"upi://pay?"+params.toString()},201);
  }
  if(request.method==="GET"){
   const u=new URL(request.url),token=clean(u.searchParams.get("token"),128);if(!/^[a-f0-9]{64}$/i.test(token))return json({error:"Order access token is invalid."},400);
   const tokenHash=await hash(token),rows=await sb(env,"fk_orders?select=id,order_number,payload,created_at,updated_at&customer_token_hash=eq."+tokenHash+"&limit=50&order=created_at.desc");
   const orders=[];for(const row of rows||[]){const p=safe(row.payload),items=await sb(env,"fk_order_items?select=payload&order_id=eq."+encodeURIComponent(row.id));orders.push({id:row.id,order_number:row.order_number||p.order_number,status:p.status||"pending",payment_status:p.payment_status||"pending",payment_method:p.payment_method||"UPI",total:p.total??p.subtotal??0,created_at:row.created_at,customer_name:p.customer_name||"",phone:p.phone||"",address:p.shipping_address||p.address||"",city:p.shipping_city||p.city||"",state:p.shipping_state||p.state||"",postal_code:p.shipping_postal_code||p.postal_code||"",items:(items||[]).map(x=>safe(x.payload))});}
   return json({orders});
  }
  return json({error:"Method not allowed."},405);
 }catch(e){return json({error:e.message||"Order request failed."},500);}
}
export {onRequest};