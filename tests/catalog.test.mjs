import test from 'node:test';
import assert from 'node:assert/strict';
import {publicResult,goalCodes} from '../lib/catalog-contract.js';
import {proxyFreeResult} from '../lib/catalog-proxy.js';
import {POST} from '../app/api/catalog/free-result/route.js';
const result=()=>({version:1,status:'matched',scope:'reviewed-sample',checkedAt:'2026-12-19T00:00:00Z',item:{number:'238',name:'운영자가 확인한 상품',image:'https://ecimg.cafe24img.com/product.jpg',price:25500,priceUnit:'KRW',url:'https://cosmoments.co.kr/product/detail.html?product_no=238',neckline:'브이넥',fit:'루즈핏',materials:'직접 입력한 소재',measurements:{length_cm:59,shoulder_cm:48,chest_flat_cm:49,sleeve_cm:51,armhole_cm:22,hem_flat_cm:34},reason:'선택한 목선 노출 목표와 덜 맞을 수 있어요.',basis:'운영자가 확인한 넥라인: 브이넥'}});
const request=(body={goal:'neck-covered'},headers={})=>new Request('http://localhost:3000/api/catalog/free-result',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body)});
test('actual product DTO retains measurements and product link but drops extra private fields',()=>{
 const raw=result();raw.secret='PRIVATE_KEY';raw.item.source_notes='PRIVATE_NOTE';raw.item.internal_purchase_cost=1;
 const clean=publicResult(raw);
 assert.equal(clean.item.number,'238');assert.equal(clean.item.measurements.chest_flat_cm,49);assert.equal(clean.item.price,25500);
 assert.ok(!JSON.stringify(clean).includes('PRIVATE_'));assert.ok(!('internal_purchase_cost' in clean.item));
});
test('unsafe links, mismatched product links, malformed prices and impossible measurements are rejected',()=>{
 for(const change of [item=>item.url='javascript:alert(1)',item=>item.url='https://evil.test/product/detail.html?product_no=238',item=>item.url='https://cosmoments.co.kr/product/detail.html?product_no=239',item=>item.url+='&token=private',item=>item.image='https://cafe24img.com.evil.test/a.jpg',item=>item.price=-1,item=>item.measurements.length_cm=9999]){
  const raw=result();change(raw.item);assert.throws(()=>publicResult(raw));
 }
});
test('unknown measurements remain null and no-match may never smuggle a recommended product',()=>{
 const raw=result();raw.item.measurements.chest_flat_cm=null;assert.equal(publicResult(raw).item.measurements.chest_flat_cm,null);
 assert.throws(()=>publicResult({...result(),status:'no_match'}));
 assert.equal(publicResult({...result(),status:'no_match',item:null}).item,null);
});
test('comparison cards retain an actual product and require the same safe DTO as negative examples',()=>{
 const raw={...result(),status:'comparison'};
 raw.item.neckline=null;raw.item.fit=null;raw.item.materials=null;
 raw.item.measurements={};
 const clean=publicResult(raw);assert.equal(clean.item.number,'238');assert.equal(clean.item.measurements.length_cm,null);
 assert.throws(()=>publicResult({...raw,item:null}));
 raw.item.url='https://evil.test/product/detail.html?product_no=238';assert.throws(()=>publicResult(raw));
});
test('customer proxy sends only an enumerated goal to a fixed server, without credentials or body answers',async()=>{
 const calls=[];
 const response=await proxyFreeResult(request({goal:'neck-covered'},{Cookie:'private_cookie',Authorization:'Basic private_admin'}),async(url,options)=>{calls.push({url,options});return Response.json(result());});
 assert.equal(response.status,200);
 assert.equal(calls[0].url,'https://fitnote-cafe24-auth.vercel.app/api/customer/free-result?goal=neck-covered');
 assert.deepEqual(calls[0].options.headers,{Accept:'application/json'});assert.equal(calls[0].options.redirect,'error');assert.equal(calls[0].options.method,'GET');
 assert.ok(!('body' in calls[0].options));assert.equal((await response.json()).item.number,'238');
});
test('oversize requests, extra answer keys, invalid goals and cross-site submissions never reach upstream',async()=>{
 let calls=0;const transport=async()=>{calls++;return Response.json(result());};
 for(const body of [{goal:'neck-covered',answers:{Q01:'private'}},{goal:'neck-covered',url:'https://evil.test'},[],{goal:'x'.repeat(300)},{goal:'invalid'}])assert.equal((await proxyFreeResult(request(body),transport)).status,400);
 assert.equal((await proxyFreeResult(request({goal:'neck-open'},{Origin:'https://evil.test'}),transport)).status,403);
 assert.equal((await proxyFreeResult(request({goal:'neck-open'},{'Sec-Fetch-Site':'cross-site'}),transport)).status,403);
 assert.equal(calls,0);
});
test('upstream failures are generic and response headers forbid caching selected goals in browsers',async()=>{
 const response=await proxyFreeResult(request(),async()=>new Response('PRIVATE_PROVIDER_ERROR',{status:503}));
 assert.equal(response.status,503);assert.deepEqual(await response.json(),{error:'catalog_unavailable'});assert.equal(response.headers.get('cache-control'),'no-store');
});
test('App Router POST is wired to the proxy with native Request and Response',async()=>{
 const original=globalThis.fetch;
 globalThis.fetch=async()=>Response.json(result());
 try{const response=await POST(request());assert.equal(response.status,200);assert.equal((await response.json()).item.number,'238');}
 finally{globalThis.fetch=original;}
 assert.equal(goalCodes['목선 노출을 줄이기'],'neck-covered');
});
