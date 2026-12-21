'use client';
import Link from 'next/link';
import {useFitnote} from '@/components/fitnote-provider';
import {completeAnswers,preferenceGroups,summarize} from '@/lib/self-check';
import {reportProfile} from '@/lib/report-copy';
import {Button} from '@/components/ui/button';
import {CatalogCaution} from '@/components/catalog-caution';
import {ReportTeaser} from '@/components/report-experience';
import {StyleComparison} from '@/components/style-comparison';

export function FreeResult(){
 const {answers,preferences}=useFitnote();
 if(!completeAnswers(answers)||preferenceGroups.some(g=>!g.options.includes(preferences[g.key])))return <div className="mx-auto max-w-3xl"><h1 className="page-title">먼저 내 특징을 기록해주세요.</h1><p className="mb-7">직접 방문하거나 새로고침하면 이전 답변을 불러오지 않아요. 자가 체크를 마치면 결과를 볼 수 있어요.</p><Button asChild><Link href="/check">자가 체크 시작하기</Link></Button></div>;
 const result=summarize(answers,preferences),profile=reportProfile(answers,preferences);
 return <div className="report-result">
  <section className="report-result-hero"><div><p className="eyebrow">YOUR FIRST FIT NOTE · 자가 체크 완료</p><h1>{profile.headline}</h1><p className="report-lead">원하는 분위기는 <b>{preferences.mood}</b>, 입고 싶은 순간은 <b>{preferences.occasion}</b>.<br/>이제 옷을 고르는 기준으로 이어가 볼까요?</p><div className="report-context-chips"><span>내가 선택한 목표</span><b>{preferences.goal}</b></div><div className="report-hero-actions"><Button asChild size="lg"><Link href="/report">내 리포트 미리보기 <span aria-hidden="true">↗</span></Link></Button><a href="#free-product" className="report-text-link">무료 상품부터 확인하기 ↓</a></div><p className="report-caption mt-4">직접 선택한 답변과 목표의 요약이에요. 체형 유형이나 사이즈를 확정한 결과는 아니에요.</p></div><ReportTeaser/></section>
  <div className="report-result-intro"><p className="eyebrow">START WITH YOUR GOAL</p><h2>{profile.question}</h2><p>{profile.point}</p></div>
  <StyleComparison goal={preferences.goal}/>
  <section id="free-product" className="report-free-product" aria-labelledby="free-product-title"><div className="report-section-heading"><div><p className="eyebrow">A REAL PIECE TO COMPARE</p><h2 id="free-product-title">실제 옷으로 한 번 더 살펴봐요.</h2></div><span className="report-caption">무료 공개 · 실제 상품 1개</span></div><div className="report-product-shell"><CatalogCaution goal={preferences.goal} example={result.example}/></div></section>
  <section className="report-records" aria-label="자가 체크 기록"><details><summary>선택한 특징 {result.observations.length}개</summary><p className="report-caption mt-3">특징을 선택한 응답 {result.selectedCount}개 · 중간·모르겠음 {result.unknownCount}개. 선택한 답변을 기록한 것이며 검증된 체형 판정은 아니에요.</p>{result.observations.length?<ul className="mt-4 grid gap-3 sm:grid-cols-2">{result.observations.map(o=><li key={o.id} className="rounded-lg border border-border bg-card p-4"><b className="text-sm">{o.area}</b><p className="text-sm text-muted-foreground">{o.choice}</p></li>)}</ul>:<p className="report-caption mt-3">아직 선택한 특징이 없어요. 중간이나 모르겠어요로 답해도 괜찮아요.</p>}{result.poseReminder&&<p className="notice mt-4">자세에 힘을 줬다고 답했어요. 편안한 자세로 다시 관찰해보면 좋아요.</p>}</details><Link href="/check" className="report-text-link">답변 확인·수정하기 ↗</Link></section>
  <section className="report-result-next"><div><p className="eyebrow">FROM A PIECE TO A WHOLE LOOK</p><h2>이 옷 다음에는,<br/>어떻게 함께 입을까요?</h2><p>선택 기준에서 추천 이유, 코디까지 이어지는<br/>출시 예정 리포트 구성을 먼저 살펴보세요.</p></div><div><p className="report-caption">추천 상품 비공개</p><Button asChild size="lg"><Link href="/report">유료 리포트 구성 보기 <span aria-hidden="true">↗</span></Link></Button><p className="report-caption mt-2">예정 가격 9,900원 · 현재 결제 없음</p></div></section>
 </div>;
}
