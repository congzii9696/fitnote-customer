'use client';
import {useId,useState} from 'react';
import {comparisonCopy} from '@/lib/report-copy';

export function GarmentIllustration({variant='open',label,className=''}){
 const covered=variant==='covered',waist=variant==='waist';
 const shape=waist?'M76 48 45 60 18 114 48 130 66 99 76 139 65 209 155 209 144 139 154 99 172 130 202 114 175 60 144 48':'M76 48 45 60 18 114 48 130 66 99 66 209 154 209 154 99 172 130 202 114 175 60 144 48';
 return <svg viewBox="0 0 220 240" role="img" aria-label={label} className={className}>
  <ellipse cx="110" cy="222" rx="65" ry="7" fill="#263b3010"/>
  <path d={shape} fill="#d4dbcd" stroke="#485d4c" strokeWidth="2" strokeLinejoin="round"/>
  {covered?<><path d="M76 49V28Q110 18 144 28V49Q110 64 76 49Z" fill="#c0cbb8" stroke="#485d4c" strokeWidth="2"/><path d="M84 30v15m9-17v20m10-21v23m10-23v23m10-22v20m10-18v15" stroke="#7d8f74" opacity=".5"/></>:variant==='open'?<path d="M76 48 110 94 144 48" fill="#f5f1e8" stroke="#485d4c" strokeWidth="2" strokeLinejoin="round"/>:<path d="M76 48Q110 82 144 48" fill="#f5f1e8" stroke="#485d4c" strokeWidth="2"/>}
  <path d="M74 197h72M30 113l16 8m128 0 16-8" fill="none" stroke="#9bac93" strokeWidth="3"/>
  {waist&&<><path d="M76 138Q110 146 144 138" stroke="#485d4c" strokeWidth="6" fill="none"/><path d="m112 140 13 22m-13-22-5 23" stroke="#485d4c" strokeWidth="3"/><circle cx="111" cy="141" r="5" fill="#a8b993"/></>}
  <path d="M85 110v75m16-75v75m18-75v75m16-75v75" stroke="#9bac93" opacity=".23"/>
 </svg>;
}
export function StyleComparison({goal}){
 const id=useId();const [topic,setTopic]=useState(goal==='허리선 강조하기'?'waist':'neckline');
 const copy=comparisonCopy(topic,goal);
 return <section className="report-comparison" aria-labelledby={id}>
  <div className="report-section-heading"><div><p className="eyebrow">SEE THE DIFFERENCE</p><h2 id={id}>차이를 보면, 기준이 생겨요.</h2></div><span className="report-caption">직접 바꿔보는 리포트 예시</span></div>
  <fieldset className="report-switch"><legend className="sr-only">비교할 디자인 포인트</legend>{[['neckline','넥라인'],['waist','허리선']].map(([value,label])=><label key={value}><input type="radio" name={id} value={value} checked={topic===value} onChange={()=>setTopic(value)}/><span>{label}</span></label>)}</fieldset>
  <div aria-live="polite"><h3 className="report-comparison-title">{copy.title}</h3><p className="report-caption">{copy.description}</p></div>
  <div className="report-comparison-grid">{[copy.left,copy.right].map((item,index)=><figure key={index} className={index?'report-look report-look-right':'report-look'}><div className="report-look-top"><span>0{index+1}</span><span>{index?'이런 선택도 있어요':'이 차이를 살펴봐요'}</span></div><GarmentIllustration variant={item.variant} label={item.label}/><figcaption><b>{item.label}</b><p>{item.text}</p></figcaption></figure>)}</div>
  <p className="report-takeaway"><span aria-hidden="true">↳</span> {copy.takeaway}</p>
  <p className="report-caption mt-3">디자인을 설명하는 예시 그림이에요. 실제 상품·고객 착용 사진이나 개인화 추천 결과는 아니에요.</p>
 </section>;
}
