'use client';
import {useEffect,useRef,useState} from 'react';
import {useRouter} from 'next/navigation';
import {useFitnote} from '@/components/fitnote-provider';
import {Button} from '@/components/ui/button';
import {Card,CardHeader,CardTitle,CardContent} from '@/components/ui/card';
import {Input} from '@/components/ui/input';
import {ObservationReference} from '@/components/observation-reference';
import {questions,preferenceGroups,commonOptions,answered,needsConfidence,completeAnswers,extraQuestions} from '@/lib/self-check';
const core=questions.filter(q=>q.group!=='extra');
export function SelfCheckFlow(){
 const {answers,setAnswers,preferences,setPreferences}=useFitnote();const router=useRouter();
 const [stage,setStage]=useState(()=>completeAnswers(answers)?'review':'core');
 const [index,setIndex]=useState(0);const [extraIndex,setExtraIndex]=useState(0);const [includeAll,setIncludeAll]=useState(false);const [editing,setEditing]=useState(false);const [error,setError]=useState('');
 const heading=useRef(null);
 useEffect(()=>{heading.current?.focus();},[stage,index,extraIndex]);
 const extras=extraQuestions(answers,includeAll);
 const q=stage==='extra'?extras[extraIndex]:core[index];
 function go(next){setStage(next);setError('');}
 function updateAnswer(question,choice){
  setAnswers(previous=>{
   const old=previous[question.id];
   if(question.multiple){
    const exclusive=c=>commonOptions.includes(c)||c==='특별히 없어요';
    const selected=old?.choices||[];
    const choices=selected.includes(choice)?selected.filter(c=>c!==choice):exclusive(choice)?[choice]:[...selected.filter(c=>!exclusive(c)),choice];
    return {...previous,[question.id]:choices.length?{choice:choices[0],choices,confidence:null}:null};
   }
   return {...previous,[question.id]:{choice,confidence:old?.choice===choice?old.confidence:null}};
  });
 }
 function nextQuestion(){
  if(stage==='core'&&(!answered(answers[q.id],q)||needsConfidence(answers[q.id])&&!answers[q.id].confidence))return;
  if(editing){setEditing(false);return go('review');}
  if(stage==='extra'){if(extraIndex+1<extras.length)setExtraIndex(extraIndex+1);else go('preferences');}
  else if(index+1<core.length)setIndex(index+1);else go('extra-intro');
 }
 function previousQuestion(){
  if(editing){setEditing(false);return go('review');}
  if(stage==='extra'){if(extraIndex>0)setExtraIndex(extraIndex-1);else go('extra-intro');}
  else if(index>0)setIndex(index-1);else router.push('/');
 }
 function preferenceNext(){
  if(preferenceGroups.some(g=>!g.options.includes(preferences[g.key]))){setError('각 항목에서 하나를 골라주세요. 아직 모르겠다는 답도 괜찮아요.');return;}
  const value=String(preferences.budget||'');
  if(value&&(!/^\d+$/.test(value)||Number(value)<1||Number(value)>10000000)){setError('예산은 1~10,000,000원 범위로 입력하거나 비워주세요.');return;}
  const next=editing?'review':'photo';setEditing(false);go(next);
 }
 const titleProps={ref:heading,tabIndex:-1,className:'page-title outline-none !text-3xl sm:!text-4xl'};
 if(stage==='core'||stage==='extra'){
  const answer=answers[q.id];const current=stage==='extra'?extraIndex:index;const total=stage==='extra'?extras.length:core.length;
  const ready=stage==='extra'||answered(answer,q)&&(!needsConfidence(answer)||!!answer.confidence);
  return <div className="mx-auto max-w-3xl"><div className="flex justify-between text-xs font-semibold text-primary"><span>{stage==='extra'?'선택 보충 질문':q.group==='style'?'스타일 보정':'체형 자가 체크'}</span><span>{current+1} / {total}</span></div><progress className="my-4 h-1.5 w-full accent-primary" value={current+1} max={total} aria-label="질문 진행도"/><p className="eyebrow">{q.id} / {q.area}</p><h1 {...titleProps}>{q.title}</h1><section className="mb-5 rounded-xl bg-muted p-4 sm:p-5" aria-label="관찰 방법"><h2 className="mb-2 text-sm font-semibold">이렇게 살펴봐요</h2><ol className="list-decimal space-y-1 pl-5 text-sm leading-7">{q.observation.steps.map(step=><li key={step}>{step}</li>)}</ol></section><ObservationReference question={q}/><div><div><fieldset><legend className="sr-only">{q.multiple?'해당하는 답변 모두 선택':'답변 선택'}</legend><div className="space-y-2">{q.choices.map(choice=><label key={choice} className="choice"><input name={q.id} type={q.multiple?'checkbox':'radio'} value={choice} checked={q.multiple?(answer?.choices||[]).includes(choice):answer?.choice===choice} onChange={()=>updateAnswer(q,choice)}/><span><span className="block">{choice}</span>{q.observation.compare.find(([label])=>label===choice)?.[1]&&<span className="mt-1 block text-xs font-normal leading-6 text-muted-foreground">{q.observation.compare.find(([label])=>label===choice)[1]}</span>}</span></label>)}</div></fieldset>{needsConfidence(answer)&&<fieldset className="mt-6 border-t border-border pt-4"><legend className="px-1 text-sm">이 답변은 얼마나 확실한가요?</legend><div className="mt-2 flex flex-wrap gap-2">{[['clear','확실해요'],['uncertain','헷갈려요']].map(([value,label])=><label key={value} className="choice text-sm"><input type="radio" name={`${q.id}-confidence`} checked={answer.confidence===value} onChange={()=>setAnswers(previous=>({...previous,[q.id]:{...previous[q.id],confidence:value}}))}/>{label}</label>)}</div></fieldset>}</div></div><p className="mt-5 text-note">{q.observation.caution}</p><details className="mt-3 rounded-lg border border-border p-3"><summary className="text-sm font-medium">이 답으로 확인할 내용</summary><p className="mt-2 text-note">{q.observation.use}</p></details><p className="mt-4 text-note">중간은 관찰했지만 한쪽 특징이 뚜렷하지 않을 때, 모르겠어요는 보이지 않거나 판단이 어려울 때 골라요.{stage==='extra'?' 보충 질문은 답하지 않고 넘어갈 수 있어요.':''}</p><div className="mt-7 flex justify-between gap-4"><Button variant="outline" onClick={previousQuestion}>이전</Button><Button disabled={!ready} onClick={nextQuestion}>{editing?'답변 확인으로':current+1===total?'다음 단계로':'다음'}</Button></div></div>;
 }
 if(stage==='extra-intro')return <div className="mx-auto max-w-3xl"><p className="eyebrow">A LITTLE MORE, ONLY IF YOU WANT</p><h1 {...titleProps}>필수 관찰을 마쳤어요.</h1><p className="mb-6">헷갈린 부분과 착용 경험을 조금 더 살펴볼 수 있어요. 보충 질문은 선택이에요.</p><Card><CardHeader><CardTitle>선택해서 더 살펴볼 질문 {extras.length}개</CardTitle></CardHeader><CardContent><label className="flex items-start gap-3"><input type="checkbox" className="mt-1" checked={includeAll} onChange={e=>setIncludeAll(e.target.checked)}/><span>보충 질문 4개를 모두 볼게요<small className="mt-2 block text-note">손등 피부 질문은 탐색용으로 체형 판정에 사용하지 않아요.</small></span></label></CardContent></Card><div className="mt-7 flex flex-wrap gap-3"><Button onClick={()=>{setExtraIndex(0);go('extra');}}>보충 질문 살펴보기</Button><Button variant="outline" onClick={()=>go('preferences')}>보충 없이 취향 선택하기</Button><Button variant="ghost" onClick={()=>{setIndex(19);go('core');}}>이전 답변으로</Button></div></div>;
 if(stage==='preferences')return <div className="mx-auto max-w-3xl"><p className="eyebrow">YOUR OWN PREFERENCE</p><h1 {...titleProps}>어떤 모습을 원하나요?</h1><p className="mb-7 text-muted-foreground">내 특징과 함께 좋아하는 분위기와 입을 상황도 기록해요.</p><form onSubmit={e=>{e.preventDefault();preferenceNext();}} noValidate><div className="grid gap-8 md:grid-cols-2">{preferenceGroups.map(group=><fieldset key={group.key}><legend className="mb-3 font-semibold">{group.title}</legend><div className="space-y-2">{group.options.map(choice=><label key={choice} className="choice"><input type="radio" name={group.key} checked={preferences[group.key]===choice} onChange={()=>setPreferences(previous=>({...previous,[group.key]:choice}))}/>{choice}</label>)}</div></fieldset>)}</div><label className="mt-7 block"><span className="text-sm font-medium">예산 상한, 선택 입력</span><Input className="mt-2 max-w-sm" type="number" min="1" max="10000000" step="1" inputMode="numeric" placeholder="원 단위, 비워둬도 돼요" value={preferences.budget||''} onChange={e=>setPreferences(previous=>({...previous,budget:e.target.value}))}/></label><p className="mt-2 text-note">현재 무료 상품 비교에는 선택한 목표만 반영해요. 예산은 아직 상품 조회에 적용하지 않아요.</p><p role="alert" className="mt-4 min-h-6 text-sm text-red-800">{error}</p><div className="mt-4 flex flex-wrap gap-3"><Button type="submit">{editing?'답변 확인으로':'사진 보완 단계로'}</Button><Button variant="outline" onClick={()=>editing?(setEditing(false),go('review')):go('extra-intro')}>이전</Button></div></form></div>;
 if(stage==='photo')return <div className="mx-auto max-w-3xl"><p className="eyebrow">OPTIONAL, ALWAYS</p><h1 {...titleProps}>사진은 선택이에요.</h1><p className="mb-7">자가 체크만으로 계속할 수 있어요. 가려진 신체를 카메라가 정확히 측정한다고 약속하지 않아요.</p><div className="space-y-4">{[['사진으로 보완하기','촬영 조건을 확인한 정면·측면 사진에서 보이는 특징만 보완할 예정이에요.'],['카메라로 자세 맞추기','프레임과 자세 안내부터 검증할 예정이에요.']].map(([title,text])=><Card key={title}><CardHeader><CardTitle>{title}</CardTitle></CardHeader><CardContent><p className="text-sm text-muted-foreground">{text}</p><p className="mt-2 text-note">아직 연결 전이며 현재 사진 수집이나 카메라 권한 요청은 없어요.</p></CardContent></Card>)}</div><details className="my-6"><summary className="text-sm font-semibold">촬영 안내 살펴보기</summary><p className="mt-3 text-note">얇은 일상 상의와 몸에 비교적 맞는 하의를 권장하는 방향이에요. 탈의나 속옷 촬영을 요구하지 않고, 옷을 바꾸기 불편하면 건너뛰도록 설계해요.</p></details><div className="flex flex-wrap gap-3"><Button onClick={()=>go('review')}>사진 없이 답변 확인하기</Button><Button variant="outline" onClick={()=>go('preferences')}>이전</Button></div></div>;
 return <div className="mx-auto max-w-3xl"><p className="eyebrow">REVIEW YOUR NOTE</p><h1 {...titleProps}>내 기록을 확인해요.</h1><p className="mb-6">사진은 첨부하지 않은 상태예요. 결과를 보기 전에 답변을 수정할 수 있어요.</p><Card><CardContent><ul className="divide-y divide-border">{questions.filter(item=>answered(answers[item.id],item)).map(item=><li key={item.id} className="flex items-center justify-between gap-3 py-4"><div><p className="text-sm font-semibold">{item.area}</p><p className="text-sm">{answers[item.id].choices?.join(' / ')||answers[item.id].choice}</p><p className="text-note">{commonOptions.includes(answers[item.id].choice)?'추가 관찰이 필요한 응답':answers[item.id].confidence==='clear'?'확실해요':answers[item.id].confidence==='uncertain'?'헷갈려요':'선택 보충 응답'}</p></div>{item.group!=='extra'&&<Button size="sm" variant="ghost" onClick={()=>{setIndex(core.findIndex(v=>v.id===item.id));setEditing(true);go('core');}}>수정<span className="sr-only">: {item.area}</span></Button>}</li>)}</ul></CardContent></Card><Card className="mt-5"><CardHeader><CardTitle>취향과 상황</CardTitle></CardHeader><CardContent><ul className="mb-4 space-y-2 text-sm">{preferenceGroups.map(group=><li key={group.key}>{group.title} {preferences[group.key]||'미선택'}</li>)}</ul><Button variant="outline" onClick={()=>{setEditing(true);go('preferences');}}>취향 수정하기</Button></CardContent></Card><p role="alert" className="mt-4 min-h-6 text-sm text-red-800">{error}</p><div className="mt-4 flex flex-wrap gap-3"><Button onClick={()=>{if(!completeAnswers(answers)||preferenceGroups.some(g=>!g.options.includes(preferences[g.key]))){setError('기본 질문과 취향 선택을 확인해주세요.');return;}router.push('/results');}}>무료 결과 확인하기</Button><Button variant="outline" onClick={()=>go('photo')}>이전</Button></div></div>;
}
