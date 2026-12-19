export const goalCodes={
 '목선이 시원해 보이기':'neck-open',
 '목선 노출을 줄이기':'neck-covered',
 '허리선 강조하기':'waist-emphasis',
 '상하체 균형 살리기':'balance',
 '편안한 핏으로 입기':'comfort',
 '특별히 정하지 않았어요':'undecided',
};
export const measurementLabels=[['length_cm','총장'],['shoulder_cm','어깨'],['chest_flat_cm','가슴단면'],['sleeve_cm','소매 길이'],['armhole_cm','암홀'],['hem_flat_cm','밑단단면']];
const nullableText=(value,max)=>value===null?null:typeof value==='string'&&value.length<=max?value:(()=>{throw new Error('Invalid catalog text');})();
function safeURL(value,image=false){
 if(value===null&&image)return null;
 if(typeof value!=='string'||value.length>2000)throw new Error('Invalid catalog URL');
 const u=new URL(value);
 const hosts=['cafe24.com','cafe24img.com','cafe24cdn.com','cafe24shop.com'];
 const allowed=image?(u.hostname==='shop-phinf.pstatic.net'||hosts.some(host=>u.hostname===host||u.hostname.endsWith('.'+host))):['cosmoments.co.kr','www.cosmoments.co.kr','cosmolook.cafe24.com'].includes(u.hostname);
 if(!allowed||u.protocol!=='https:'||u.username||u.password||u.port||u.hash)throw new Error('Invalid catalog URL');
 return u.href;
}
export function publicResult(raw){
 if(!raw||raw.version!==1||!['matched','comparison','no_match','unsupported_goal'].includes(raw.status)||typeof raw.checkedAt!=='string'||!Number.isFinite(Date.parse(raw.checkedAt))||raw.scope!=='reviewed-sample')throw new Error('Invalid catalog response');
 const out={version:1,status:raw.status,item:null,checkedAt:raw.checkedAt,scope:raw.scope};
 if(!['matched','comparison'].includes(raw.status)){if(raw.item!==null)throw new Error('Unexpected catalog item');return out;}
 const item=raw.item;
 if(!item||typeof item.number!=='string'||!/^([1-9][0-9]{0,9})$/.test(item.number)||typeof item.name!=='string'||!item.name.trim()||item.name.length>500||item.priceUnit!=='KRW'||!(item.price===null||typeof item.price==='number'&&Number.isFinite(item.price)&&item.price>=0&&item.price<100000000)||typeof item.reason!=='string'||!item.reason||item.reason.length>1000||typeof item.basis!=='string'||!item.basis||item.basis.length>500)throw new Error('Invalid catalog item');
 const url=safeURL(item.url);
 const buy=new URL(url);
 if(buy.pathname!=='/product/detail.html'||buy.searchParams.get('product_no')!==item.number||[...buy.searchParams.keys()].some(k=>k!=='product_no')||buy.searchParams.getAll('product_no').length!==1)throw new Error('Invalid product link');
 const measurements=Object.fromEntries(measurementLabels.map(([key])=>{
  const value=item.measurements?.[key]??null;
  if(value!==null&&!(typeof value==='number'&&Number.isFinite(value)&&value>0&&value<=500))throw new Error('Invalid measurement');
  return [key,value];
 }));
 out.item={number:item.number,name:item.name,image:safeURL(item.image,true),price:item.price,priceUnit:'KRW',url,neckline:nullableText(item.neckline,100),fit:nullableText(item.fit,100),materials:nullableText(item.materials,500),measurements,reason:item.reason,basis:item.basis};
 return out;
}
