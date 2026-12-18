import {goalCodes,publicResult} from './catalog-contract.js';
const endpoint='https://fitnote-cafe24-auth.vercel.app/api/customer/free-result';
function json(body,status=200){return Response.json(body,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});}
async function limitedBody(request){
 if(Number(request.headers.get('content-length'))>256||!request.body)throw new Error('invalid_input');
 const reader=request.body.getReader(),chunks=[];let size=0;
 try{while(true){const {value,done}=await reader.read();if(done)break;size+=value.byteLength;if(size>256)throw new Error('invalid_input');chunks.push(value);}}finally{await reader.cancel().catch(()=>{});}
 const joined=new Uint8Array(size);let offset=0;for(const chunk of chunks){joined.set(chunk,offset);offset+=chunk.byteLength;}
 return JSON.parse(new TextDecoder().decode(joined));
}
export async function proxyFreeResult(request,transport=fetch){
 const origin=request.headers.get('origin');
 if(request.headers.get('sec-fetch-site')==='cross-site'||origin&&origin!==new URL(request.url).origin)return json({error:'invalid_origin'},403);
 if(!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type')||''))return json({error:'invalid_input'},400);
 let body;
 try{body=await limitedBody(request);}catch{return json({error:'invalid_input'},400);}
 if(!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).length!==1||!Object.values(goalCodes).includes(body.goal))return json({error:'invalid_input'},400);
 try{
  const url=new URL(endpoint);url.searchParams.set('goal',body.goal);
  const response=await transport(url.href,{method:'GET',headers:{Accept:'application/json'},cache:'no-store',redirect:'error',signal:AbortSignal.timeout(30000)});
  if(!response.ok||Number(response.headers.get('content-length'))>20000)throw new Error('catalog_unavailable');
  const text=await response.text();if(text.length>20000)throw new Error('catalog_unavailable');
  return json(publicResult(JSON.parse(text)));
 }catch{return json({error:'catalog_unavailable'},503);}
}
