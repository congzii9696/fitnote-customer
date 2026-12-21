import test from 'node:test';
import assert from 'node:assert/strict';
import {questions} from '../lib/self-check.js';
import {reportProfile,comparisonCopy} from '../lib/report-copy.js';
const answers=()=>Object.fromEntries(questions.filter(q=>q.group!=='extra').map(q=>[q.id,{choice:'모르겠어요'}]));
const preferences={mood:'캐주얼',goal:'목선 노출을 줄이기',occasion:'일상',category:'상의'};
test('report copy only reflects a completed profile and never invents body characteristics',()=>{
 const incomplete=reportProfile({},preferences);assert.equal(incomplete.personalized,false);assert.equal(incomplete.goal,null);
 const profile=reportProfile(answers(),preferences);assert.equal(profile.personalized,true);assert.equal(profile.goal,preferences.goal);
 assert.equal(profile.mood,'캐주얼');assert.equal(profile.occasion,'일상');assert.ok(!('type' in profile));assert.ok(!('confidence' in profile));
 assert.equal(reportProfile(answers(),{...preferences,goal:'<script>invalid</script>'}).personalized,false);
});
test('comparison examples follow an explicit goal and do not invent actual recommended products',()=>{
 const open=comparisonCopy('neckline','목선이 시원해 보이기');
 const covered=comparisonCopy('neckline','목선 노출을 줄이기');
 assert.equal(open.right.variant,'open');assert.equal(covered.right.variant,'covered');
 const waist=comparisonCopy('waist',null);assert.equal(waist.right.variant,'waist');
 assert.ok(!('product' in waist));assert.ok(!('accuracy' in covered));
});
