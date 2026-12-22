const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store, no-cache, must-revalidate","Pragma":"no-cache","X-Content-Type-Options":"nosniff"}});
async function sameSecret(a,b){
 const enc=new TextEncoder();
 const [left,right]=await Promise.all([crypto.subtle.digest("SHA-256",enc.encode(a)),crypto.subtle.digest("SHA-256",enc.encode(b))]);
 const x=new Uint8Array(left),y=new Uint8Array(right);let diff=0;
 for(let i=0;i<x.length;i++)diff|=x[i]^y[i];
 return diff===0;
}
export async function onRequestPost({request,env}){
 if(!env.ADMIN_PASSWORD)return json({ok:false,error:"Admin password secret is not configured in Cloudflare yet."},503);
 const origin=request.headers.get("Origin");
 if(origin&&origin!==new URL(request.url).origin)return json({ok:false,error:"Request origin not allowed."},403);
 let body;
 try{body=await request.json();}catch{return json({ok:false,error:"Invalid request."},400);}
 const password=typeof body?.password==="string"?body.password:"";
 if(!password||password.length>512)return json({ok:false,error:"Please enter your admin password."},400);
 const valid=await sameSecret(password,env.ADMIN_PASSWORD);
 if(!valid)return json({ok:false,error:"Incorrect password. Please try again."},401);
 return json({ok:true});
}
