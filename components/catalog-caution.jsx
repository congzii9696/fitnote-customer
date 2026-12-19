'use client';
import {useRef,useState} from 'react';
import Image from 'next/image';
import {goalCodes,measurementLabels,publicResult} from '@/lib/catalog-contract';
import {Button} from '@/components/ui/button';
export function CatalogCaution({goal,example}){
 const [state,setState]=useState({goal:null,status:'idle',result:null});
 const pending=useRef(false);
 const status=state.goal===goal?state.status:'idle';
 const result=state.goal===goal?state.result:null;
 async function load(){
  if(pending.current||!goalCodes[goal])return;
  pending.current=true;
  setState({goal,status:'loading',result:null});
  try{
   const response=await fetch('/api/catalog/free-result',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({goal:goalCodes[goal]}),cache:'no-store',signal:AbortSignal.timeout(35000)});
   if(!response.ok)throw new Error('Catalog unavailable');
   const data=publicResult(await response.json());
   setState({goal,status:'ready',result:data});
  }catch{setState({goal,status:'error',result:null});}
  finally{pending.current=false;}
 }
 return <div>
  <p className="mb-4 text-note">선택한 목표에 따라 옷을 살펴보세요. 비추천 근거가 부족하면 비교 참고 상품을 보여드려요. 사이즈는 상품 실측과 함께 확인해주세요.</p>
  {status==='idle'&&<Button onClick={load}>내 목표로 실제 상품 확인하기</Button>}
  <div aria-live="polite" aria-atomic="true">
   {status==='loading'&&<p className="py-4 text-sm" role="status">현재 판매 상태와 확인된 상품 정보를 살펴보고 있어요.</p>}
   {status==='error'&&<div><p className="mb-3 text-sm">지금은 상품 정보를 가져오지 못했어요. 답변은 그대로 있어요.</p><Button variant="outline" onClick={load}>상품 다시 확인하기</Button></div>}
   {status==='ready'&&!result?.item&&<div><p className="mb-3 text-sm">상품을 다시 불러와주세요.</p><Button variant="outline" onClick={load}>상품 다시 확인하기</Button></div>}
  </div>
  {result?.item&&<article className="space-y-4">
   <p className="rounded-lg bg-muted p-3 text-sm font-semibold">{result.status==='comparison'?'비교 참고 상품 · 비추천 판단 전':'선택한 목표와 덜 맞을 수 있는 상품'}</p>
   {result.item.image&&<Image src={result.item.image} alt={result.item.name} width={640} height={720} unoptimized referrerPolicy="no-referrer" className="max-h-80 w-full rounded-xl bg-muted object-contain"/>}
   <p className="text-note">코스모먼츠 · 상품 {result.item.number}</p>
   <h3 className="text-lg font-semibold [overflow-wrap:anywhere]">{result.item.name}</h3>
   <p className="font-semibold">{result.item.price===null?'가격 확인 필요':new Intl.NumberFormat('ko-KR',{style:'currency',currency:'KRW',maximumFractionDigits:0}).format(result.item.price)}</p>
   <p className="text-sm">{result.item.reason}</p>
   <p className="text-note">근거: {result.item.basis}</p>
   <dl className="space-y-2 text-sm">{[['넥라인',result.item.neckline],['확인된 핏',result.item.fit],['소재',result.item.materials]].filter(([,value])=>value).map(([label,value])=><div key={label}><dt className="font-semibold">{label}</dt><dd>{value}</dd></div>)}</dl>
   <details><summary className="text-sm font-medium">저장된 의류 실측 보기 · cm</summary><dl className="mt-3 grid grid-cols-2 gap-3 text-sm">{measurementLabels.map(([key,label])=><div key={key}><dt>{label}</dt><dd>{result.item.measurements[key]===null?'미확인':result.item.measurements[key]+'cm'}</dd></div>)}</dl><p className="mt-3 text-note">옷을 잰 값이에요. 가슴·밑단은 단면이며 고객 몸둘레가 아니에요.</p></details>
   <p className="text-note">상품 확인 시각: {new Date(result.checkedAt).toLocaleString('ko-KR')} · 옵션별 재고와 최종 가격은 판매처에서 확인해주세요.</p>
   <Button asChild variant="outline"><a href={result.item.url} target="_blank" rel="noopener noreferrer">상품 상세 보기</a></Button>
  </article>}
  {example&&!result?.item&&<details className="mt-5 border-t border-border pt-4"><summary className="text-sm font-medium">디자인 참고 설명 보기</summary><h3 className="mt-3 font-semibold">{example.title}</h3><p className="mt-2 text-sm">{example.reason}</p><p className="mt-2 text-note">실제 상품의 설명이 아닌 디자인 참고 예시예요.</p></details>}
  <p className="mt-4 text-note">상품 확인 버튼을 누르면 선택한 스타일 목표만 조회에 사용해요. 자가 체크 답변과 사진은 보내지 않아요.</p>
 </div>;
}
