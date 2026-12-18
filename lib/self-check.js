import {observationGuides} from './observation-guides.js';
// FITNOTE plan v1.1. Observations only: no unvalidated type scoring.
export const commonOptions=['중간에 가까워요','모르겠어요'];
const question=(id,area,title,choices,guide,group='basic',diagram='torso')=>({id,area,title,choices:[...choices,...commonOptions],guide,group,diagram});
export const questions=[
 question('Q01','목 길이','턱 아래부터 어깨까지 드러나는 목은 어떤가요?',['짧게 보여요','길게 보여요'],'턱을 들거나 내리지 않고 거울 정면을 봐주세요. 목을 움츠리지 않아도 괜찮은 편안한 자세로 관찰해요.','basic','neck'),
 question('Q02','목 굵기','정면에서 목선의 폭은 어떻게 보이나요?',['가늘게 보여요','굵게 보여요'],'목을 세게 늘리지 말고 자연스러운 상태에서 확인해요. 목의 길이와 굵기는 따로 답해주세요.','basic','neck'),
 question('Q03','쇄골','어깨에 힘을 뺐을 때 쇄골은 어떻게 보이나요?',['거의 보이지 않아요','가는 선이 보여요','굵고 뚜렷한 선이 보여요'],'고개와 어깨를 편안히 두고 확인해요. 옷에 가려져 확인할 수 없으면 모르겠어요를 골라도 돼요.','basic','clavicle'),
 question('Q04','어깨선','목에서 어깨 끝으로 이어지는 선은 어떤가요?',['완만히 내려와요','비교적 수평이에요','좌우 기울기가 달라요'],'어깨를 올리거나 뒤로 젖히지 않은 정면에서 확인해요. 셔츠의 봉제선과 몸의 어깨선을 구분해주세요.','basic','shoulder'),
 question('Q05','손목 단면','손목을 옆으로 돌려 보면 어떤 형태에 가까운가요?',['두께감 있고 둥글어요','얇고 납작해요','각이 느껴져요'],'시계를 벗고 손목을 가볍게 돌려 확인해요. 반대 손으로 힘주어 누르지 않아요.','basic','wrist'),
 question('Q06','손목뼈','새끼손가락 쪽 손목의 뼈 돌출은 어떤가요?',['눈에 잘 띄지 않아요','작게 드러나요','크게 도드라져요'],'손목을 꺾지 않고 힘을 빼주세요. 통증이 있다면 관찰하지 않아도 괜찮아요.','basic','wrist'),
 question('Q07','손가락 관절','손가락 중간 마디는 주변과 어떻게 이어지나요?',['매끈하게 이어져요','마디가 도드라져요'],'주먹을 쥐지 말고 손을 편안히 펴주세요. 손가락 하나만 특이하다면 중간이나 모르겠어요를 선택해요.','basic','hand'),
 question('Q08','손바닥','손을 옆에서 보았을 때 두께는 어떤가요?',['도톰해요','얇아요'],'손바닥을 접거나 눌러서 비교하지 말고 편안히 편 상태에서 관찰해요.','basic','hand'),
 question('Q09','손등','손등에서 먼저 눈에 들어오는 것은 무엇인가요?',['매끈한 표면이에요','뼈와 힘줄의 윤곽이에요'],'손에 힘을 주지 않아요. 혈관이 보인다는 이유만으로 뼈와 힘줄을 선택하지 않아도 돼요.','basic','hand'),
 question('Q10','상부 몸통','옆에서 본 가슴 위쪽의 앞선은 어떤가요?',['앞쪽으로 둥근 선이 보여요','비교적 완만한 선이 보여요'],'브라 컵 크기가 아닌 상부 몸통의 특징을 봐주세요. 옷에 가려 판단하기 어렵다면 모르겠어요를 골라요.','basic','side'),
 question('Q11','등 윗부분','등에서 날개뼈의 윤곽이 보이나요?',['윤곽이 잘 드러나지 않아요','윤곽이 드러나요'],'몸을 무리하게 비틀지 말고 거울로 편하게 확인해요. 혼자 보기 어렵다면 넘어갈 수 있어요.','basic','back'),
 question('Q12','허리 위치','옷의 허리밴드와 별개로 내 허리 위치를 찾을 수 있나요?',['위치를 찾을 수 있어요','위치가 뚜렷하지 않아요'],'평소 바지 허리선이 아닌 몸의 자연스러운 허리선을 관찰해요. 기준이 헷갈리면 모르겠어요로 답해주세요.','basic','waist'),
 question('Q13','옆 힙 라인','옆에서 본 엉덩이 라인은 어떤가요?',['둥글게 돌출돼요','완만하고 평평한 편이에요'],'배를 집어넣거나 허리를 꺾지 않아요. 보정 의류나 두꺼운 옷 때문에 가려지면 모르겠어요를 선택해요.','basic','side'),
 question('Q14','무릎','무릎 앞쪽 뼈의 윤곽이 구분되나요?',['윤곽이 잘 드러나지 않아요','윤곽이 뚜렷하게 드러나요'],'무릎에 힘을 줘 잠그지 않아요. 확인하기 어렵거나 불편하면 관찰을 멈춰도 돼요.','basic','knee'),
 question('Q15','정강이','정강이 앞선은 어떻게 보이나요?',['매끈해 보여요','뼈의 윤곽이 뚜렷해요'],'다리의 굵기가 아니라 앞선의 윤곽을 확인해요. 옷에 가려지면 모르겠어요로 답해주세요.','basic','knee'),
 question('Q16','몸통 착용 여유','기본 셔츠를 입을 때 몸통은 주로 어떤가요?',['단추 사이가 벌어져요','몸통 여유가 많이 남아요','특별한 불편이 없어요'],'정면의 너비와 옆면의 두께는 달라요. Q10의 답변을 다시 생각하며 자연스러운 옆모습을 확인해요.','basic','side'),
 question('Q17','허리 굴곡','정면에서 허리의 안쪽 곡선은 어떤가요?',['뚜렷하게 들어가요','완만하게 들어가요','거의 일자예요'],'옷의 재단선과 몸의 허리선을 구분해요. 이 답변은 스타일 보정에 사용하며 유형 확정 점수로 쓰지 않아요.','style','waist'),
 question('Q18','어깨와 골반','정면에서 어깨와 골반의 너비는 어떤가요?',['어깨 쪽이 넓어요','비슷해요','골반 쪽이 넓어요'],'고개를 기울이거나 한쪽 다리에 체중을 싣지 않아요. 세 체형 유형과 별도로 관찰하는 특징이에요.','style','balance'),
 question('Q19','상하체 비율','거울에서 느끼는 상하체 비율은 어떤가요?',['몸통이 긴 편이에요','다리가 긴 편이에요','비슷해요'],'카메라의 광각이나 하이웨스트 바지 때문에 헷갈리면 모르겠어요를 선택해요. 실제 길이를 측정하는 질문은 아니에요.','style','balance'),
 question('Q20','관찰 자세','지금까지 편안한 자세로 관찰했나요?',['네, 편안하게 관찰했어요','어깨나 허리에 힘을 줬어요'],'힘을 줬다면 앞 질문으로 돌아가 자세를 풀고 다시 확인해도 좋아요. 이 답변에 유형 점수를 부여하지 않아요.','style','balance'),
 question('Q21','손등 피부','손등 같은 위치를 가볍게 집었을 때 느낌은 어떤가요?',['도톰하게 느껴져요','얇게 느껴져요','관찰하지 않을게요'],'탐색용 보충 질문이에요. 힘과 위치의 기준이 검증되지 않아 체형 판정 점수에 사용하지 않아요. 불편하면 집지 마세요.','extra','hand'),
 question('Q22','촉감','팔 바깥쪽을 가볍게 눌렀을 때 어떤 느낌인가요?',['단단하고 탄탄해요','부드러워요'],'촉각 관찰을 보완하는 초안이에요. 재현성 검증 전에는 이 답변 하나로 체형을 판정하지 않아요.','extra','arm'),
 question('Q23','넥라인 경험','목을 덮는 옷과 열린 옷 중 더 편안한 것은 무엇인가요?',['목을 덮는 옷이에요','목선이 열린 옷이에요','차이 없거나 경험이 없어요'],'취향과 불편을 확인하는 질문이에요. 자주 입는 옷이 무엇인지로 체형을 확정하지 않아요.','extra','neck'),
 question('Q24','착용 문제','평소 옷에서 가장 자주 겪는 불편은 무엇인가요?',['어깨가 남아요','몸통이 조여요','허리가 남아요','기장이 애매해요','특별히 없어요'],'해당하는 문제를 모두 골라요. 구매 불편을 기록하는 항목이며 유형 점수로 사용하지 않아요.','extra','torso')
];
questions.find(q=>q.id==='Q24').multiple=true;
for (const item of questions) {
  item.observation = observationGuides[item.id];
  item.guide = item.observation.steps[0];
}
export const questionVersion = '2026-12-18-observation-v2';
export const preferenceGroups=[
 {key:'mood',title:'어떤 분위기를 좋아하나요?',options:['단정함','러블리','캐주얼','시크','아직 모르겠어요']},
 {key:'goal',title:'옷을 입을 때 가장 원하는 효과는?',options:['목선이 시원해 보이기','목선 노출을 줄이기','허리선 강조하기','상하체 균형 살리기','편안한 핏으로 입기','특별히 정하지 않았어요']},
 {key:'occasion',title:'주로 언제 입을 옷을 찾나요?',options:['출근','데이트','일상','모임','아직 정하지 않았어요']},
 {key:'category',title:'찾는 옷이 있나요?',options:['상의','하의','아우터','원피스','전체적으로 보고 싶어요']}
];
export function answered(record,q){return !!record&&q.choices.includes(record.choice);}
export function needsConfidence(record){return !!record&&!commonOptions.includes(record.choice)&&record.choice!=='관찰하지 않을게요';}
export function completeAnswers(answers){return questions.filter(q=>q.group!=='extra').every(q=>answered(answers[q.id],q)&&(!needsConfidence(answers[q.id])||['clear','uncertain'].includes(answers[q.id].confidence)));}
export function extraQuestions(answers,includeAll=false){
 return questions.filter(q=>q.group==='extra'&&(includeAll||q.id==='Q24'||(q.id==='Q22'&&['Q10','Q11'].some(id=>!answers[id]||answers[id].confidence==='uncertain'||commonOptions.includes(answers[id].choice)))||(q.id==='Q23'&&['Q01','Q02'].some(id=>!answers[id]||answers[id].confidence==='uncertain'||commonOptions.includes(answers[id].choice)))));
}
export function summarize(answers,prefs){
 const known=questions.filter(q=>q.group!=='extra'&&answered(answers[q.id],q)&&!commonOptions.includes(answers[q.id].choice));
 const clear=known.filter(q=>answers[q.id].confidence==='clear');
 const uncertain=known.filter(q=>answers[q.id].confidence!=='clear');
 const observations=clear.filter(q=>!['Q12','Q16','Q20'].includes(q.id)).map(q=>({id:q.id,area:q.area,choice:answers[q.id].choice}));
 // Do not assign S/W/N from an unvalidated tally, or infer an unobserved size.
 const results={type:'유형 판단 보류',observations,clearCount:clear.length,uncertainCount:uncertain.length,unknownCount:20-known.length,poseReminder:answers.Q20?.choice==='어깨나 허리에 힘을 줬어요',example:null};
 if(prefs.goal==='목선이 시원해 보이기')results.example={title:'목을 많이 덮는 디자인',reason:'목 주변을 시원하게 드러내고 싶다는 목표를 선택했어요. 목선을 덮는 디자인은 원하는 표현과 덜 맞을 수 있어요.',basis:'선택한 목표: 목선이 시원해 보이기'};
 if(prefs.goal==='목선 노출을 줄이기')results.example={title:'목 앞이나 어깨 쪽이 열린 디자인',reason:'목선 노출을 줄이고 싶다는 목표를 선택했어요. 목 앞이나 어깨 쪽이 열린 디자인은 그 목표와 덜 맞을 수 있어요.',basis:'선택한 목표: 목선 노출을 줄이기'};
 if(prefs.goal==='허리선 강조하기')results.example={title:'허리선이 가려지는 일자형 디자인',reason:'허리선을 강조하고 싶다는 목표를 선택했어요. 허리 위치가 드러나지 않는 일자형 디자인은 원하는 표현과 덜 맞을 수 있어요.',basis:'선택한 목표: 허리선 강조하기'};
 return results;
}
