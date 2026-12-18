import test from 'node:test';
import assert from 'node:assert/strict';
import {questions,completeAnswers,extraQuestions,summarize} from '../lib/self-check.js';
const unknown=()=>Object.fromEntries(questions.filter(q=>q.group!=='extra').map(q=>[q.id,{choice:'모르겠어요',confidence:null}]));
test('unknown is valid but missing core answers or confidence are not',()=>{const answers=unknown();assert.equal(completeAnswers({}),false);assert.equal(completeAnswers(answers),true);answers.Q01={choice:'짧게 보여요',confidence:null};assert.equal(completeAnswers(answers),false);answers.Q01.confidence='uncertain';assert.equal(completeAnswers(answers),true);});
test('supplement branch never forces hand-pinching and can show all four',()=>{assert.deepEqual(extraQuestions(unknown()).map(q=>q.id),['Q22','Q23','Q24']);assert.deepEqual(extraQuestions(unknown(),true).map(q=>q.id),['Q21','Q22','Q23','Q24']);});
test('clear facts alone enter observations; exploratory answers cannot determine a type',()=>{const answers=unknown();answers.Q01={choice:'길게 보여요',confidence:'clear'};const original=summarize(answers,{});answers.Q21={choice:'도톰하게 느껴져요',confidence:'clear'};assert.deepEqual(summarize(answers,{}),original);assert.equal(original.type,'유형 판단 보류');assert.equal(original.observations.length,1);});
test('goal example does not invent an actual product and is omitted without grounds',()=>{assert.equal(summarize(unknown(),{}).example,null);const example=summarize(unknown(),{goal:'목선이 시원해 보이기'}).example;assert.equal(example.title,'목을 많이 덮는 디자인');assert.equal(example.product,undefined);});
test('stale answers from the first question version cannot silently complete the revised flow',()=>{
 const answers=unknown();
 answers.Q10={choice:'입체감이 있어요',confidence:'clear'};
 assert.equal(completeAnswers(answers),false);
 answers.Q10={choice:'앞쪽으로 둥근 선이 보여요',confidence:'clear'};
 assert.equal(completeAnswers(answers),true);
});
test('location checks, clothing experience and posture cannot masquerade as observed body features',()=>{
 const answers=unknown();
 for(const id of ['Q12','Q16','Q20']) answers[id]={choice:questions.find(q=>q.id===id).choices[0],confidence:'clear'};
 const result=summarize(answers,{});
 assert.equal(result.clearCount,3);
 assert.deepEqual(result.observations,[]);
 assert.equal(result.type,'유형 판단 보류');
});
