import {completeAnswers,preferenceGroups} from './self-check.js';

const goals={
 '목선이 시원해 보이기':{headline:'목선은 시원하게,\n옷 선택은 더 분명하게.',focus:'목선이 드러나는 정도',question:'같은 니트인데, 왜 인상이 다를까요?',point:'목을 감싸는 높이와 앞쪽이 열리는 모양을 함께 비교해보세요.'},
 '목선 노출을 줄이기':{headline:'노출은 편안하게,\n분위기는 나답게.',focus:'목선의 편안한 노출',question:'마음에 드는 옷, 노출까지 편안할까요?',point:'목 앞과 어깨가 어디까지 열리는지 보면 선택이 더 쉬워져요.'},
 '허리선 강조하기':{headline:'살리고 싶은 허리선,\n고르는 기준부터 다르게.',focus:'허리선이 보이는 위치',question:'허리선 하나로 어떻게 달라질까요?',point:'허리를 잡아주는 위치와 밑단의 흐름을 나란히 살펴보세요.'},
 '상하체 균형 살리기':{headline:'전체적인 균형,\n옷의 선에서 찾아봐요.',focus:'상의와 하의가 만나는 선',question:'시선이 머무는 곳을 바꿔볼까요?',point:'넥라인과 허리선처럼 옷이 만드는 선을 비교하는 것부터 시작해요.'},
 '편안한 핏으로 입기':{headline:'편안하게 입고 싶은 날도,\n취향은 분명하게.',focus:'편안함과 원하는 분위기',question:'편안함에도 나만의 기준이 있나요?',point:'디자인을 먼저 살펴보고, 실제 여유는 상품 실측으로 확인해요.'},
};
const general={headline:'다음 옷은,\n이유를 알고 골라요.',focus:'나에게 필요한 옷 선택 기준',question:'비슷한 옷 사이에서 늘 망설였다면.',point:'눈에 보이는 디자인 차이를 이해하면 나만의 선택 기준을 만들 수 있어요.'};
export function reportProfile(answers={},preferences={}){
 const personalized=completeAnswers(answers)&&preferenceGroups.every(group=>group.options.includes(preferences[group.key]));
 const goal=personalized?preferences.goal:null;
 return {personalized,goal,mood:personalized?preferences.mood:null,occasion:personalized?preferences.occasion:null,...(goals[goal]||general)};
}
export function comparisonCopy(topic,goal){
 if(topic==='waist')return {title:'옷이 만드는 허리선의 차이',description:'어느 쪽이 정답이라기보다, 원하는 실루엣에 따라 선택이 달라져요.',left:{variant:'straight',label:'곧게 떨어지는 실루엣',text:'허리 굴곡을 드러내지 않고 자연스럽게 이어져요.'},right:{variant:'waist',label:'허리선을 잡아주는 실루엣',text:'허리를 잡는 선이 디자인의 포인트가 돼요.'},takeaway:'허리선을 살리고 싶다면 조임 위치와 기장을 함께 비교해보세요.'};
 const covered=goal==='목선 노출을 줄이기';
 return {title:'넥라인이 만드는 인상의 차이',description:'같은 색의 상의도 목 주변이 열리는 모양이 달라요.',left:{variant:covered?'open':'covered',label:covered?'앞쪽이 열리는 넥라인':'목을 감싸는 넥라인',text:covered?'목 앞쪽이 드러나는 범위를 확인해요.':'목 주변까지 이어지는 옷의 높이를 확인해요.'},right:{variant:covered?'covered':'open',label:covered?'목을 감싸는 넥라인':'앞쪽이 열리는 넥라인',text:covered?'원하는 노출 범위와 비교해볼 수 있어요.':'목선이 드러나는 디자인을 비교해볼 수 있어요.'},takeaway:covered?'노출을 줄이고 싶다면 목 앞뿐 아니라 어깨가 열리는 정도도 살펴보세요.':'목선을 드러내고 싶다면 넥라인의 모양과 깊이를 함께 살펴보세요.'};
}
