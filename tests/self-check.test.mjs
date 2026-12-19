import test from 'node:test';
import assert from 'node:assert/strict';
import {questions,completeAnswers,extraQuestions,summarize} from '../lib/self-check.js';
const unknown=()=>Object.fromEntries(questions.filter(q=>q.group!=='extra').map(q=>[q.id,{choice:'모르겠어요'}]));
test('one valid choice per required question is enough, without confidence input',()=>{
 const answers=unknown();assert.equal(completeAnswers({}),false);assert.equal(completeAnswers(answers),true);
 for(const q of questions.filter(q=>q.group!=='extra'))answers[q.id]={choice:q.choices[0]};
 assert.equal(completeAnswers(answers),true);
 delete answers.Q01;assert.equal(completeAnswers(answers),false);
 answers.Q01={choice:'invalid'};assert.equal(completeAnswers(answers),false);
});
test('supplement branch never forces hand-pinching and can show all four',()=>{assert.deepEqual(extraQuestions(unknown()).map(q=>q.id),['Q22','Q23','Q24']);assert.deepEqual(extraQuestions(unknown(),true).map(q=>q.id),['Q21','Q22','Q23','Q24']);});
test('selected features enter the self-report summary without inventing certainty or a body type',()=>{const answers=unknown();answers.Q01={choice:'길게 보여요'};const original=summarize(answers,{});answers.Q21={choice:'도톰하게 느껴져요'};assert.deepEqual(summarize(answers,{}),original);assert.equal(original.type,'유형 판단 보류');assert.equal(original.observations.length,1);});
test('goal example does not invent an actual product and is omitted without grounds',()=>{assert.equal(summarize(unknown(),{}).example,null);const example=summarize(unknown(),{goal:'목선이 시원해 보이기'}).example;assert.equal(example.title,'목을 많이 덮는 디자인');assert.equal(example.product,undefined);});
test('stale answers from the first question version cannot silently complete the revised flow',()=>{
 const answers=unknown();
 answers.Q10={choice:'입체감이 있어요'};
 assert.equal(completeAnswers(answers),false);
 answers.Q10={choice:'앞쪽으로 둥근 선이 보여요'};
 assert.equal(completeAnswers(answers),true);
});
test('location checks, clothing experience and posture cannot masquerade as observed body features',()=>{
 const answers=unknown();
 for(const id of ['Q12','Q16','Q20']) answers[id]={choice:questions.find(q=>q.id===id).choices[0]};
 const result=summarize(answers,{});
 assert.equal(result.selectedCount,3);
 assert.deepEqual(result.observations,[]);
 assert.equal(result.type,'유형 판단 보류');
});

test('legacy confidence fields neither block completion nor change summary or supplement routing',()=>{
 const answers=unknown();answers.Q01={choice:'길게 보여요'};answers.Q02={choice:'가늘게 보여요'};
 answers.Q10={choice:'앞쪽으로 둥근 선이 보여요'};answers.Q11={choice:'윤곽이 드러나요'};
 const old=Object.fromEntries(Object.entries(answers).map(([id,value])=>[id,{...value,confidence:'uncertain'}]));
 assert.equal(completeAnswers(old),true);assert.deepEqual(summarize(old,{}),summarize(answers,{}));
 assert.deepEqual(extraQuestions(old),extraQuestions(answers));assert.deepEqual(extraQuestions(answers).map(q=>q.id),['Q24']);
 assert.ok(!('clearCount' in summarize(answers,{})));assert.ok(!('uncertainCount' in summarize(answers,{})));
});
