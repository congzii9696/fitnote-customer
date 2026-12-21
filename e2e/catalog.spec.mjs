import {test,expect} from '@playwright/test';
const fixture=()=>({version:1,status:'matched',scope:'reviewed-sample',checkedAt:'2026-12-19T00:00:00Z',item:{number:'238',name:'연결 검증용 상품 238',image:'https://ecimg.cafe24img.com/qa-fixture.png',price:25500,priceUnit:'KRW',url:'https://cosmoments.co.kr/product/detail.html?product_no=238',neckline:'브이넥',fit:'루즈핏',materials:'검증용 소재',measurements:{length_cm:59,shoulder_cm:48,chest_flat_cm:49,sleeve_cm:51,armhole_cm:22,hem_flat_cm:34},reason:'목선 노출을 줄이고 싶다는 목표와 덜 맞을 수 있어요.',basis:'운영자가 확인한 넥라인: 브이넥'}});
async function completeCheck(page,goal='목선 노출을 줄이기',concrete=false,info){
 await page.goto('/');
 await page.getByRole('link',{name:'내 체형 알아보기',exact:true}).click();
 for(let i=0;i<20;i++){
  const choices=page.getByRole('group',{name:'답변 선택',exact:true});
  if(concrete)await choices.getByRole('radio').first().check();
  else await page.getByRole('radio',{name:'모르겠어요',exact:true}).check();
  await expect(page.getByRole('group',{name:'이 답변은 얼마나 확실한가요?',exact:true})).toHaveCount(0);
  const next=page.getByRole('button',{name:i===19?'다음 단계로':'다음',exact:true});
  await expect(next).toBeEnabled();
  if(concrete&&i===0&&info)await page.screenshot({path:info.outputPath('single-choice-question.png'),fullPage:true});
  await next.click();
 }
 await page.getByRole('button',{name:'보충 없이 취향 선택하기',exact:true}).click();
 for(const [name,choice] of [['어떤 분위기를 좋아하나요?','캐주얼'],['옷을 입을 때 가장 원하는 효과는?',goal],['주로 언제 입을 옷을 찾나요?','일상'],['찾는 옷이 있나요?','상의']]){
  await page.getByRole('group',{name,exact:true}).getByRole('radio',{name:choice,exact:true}).check();
 }
 await page.getByRole('button',{name:'사진 보완 단계로',exact:true}).click();
 await page.getByRole('button',{name:'사진 없이 답변 확인하기',exact:true}).click();
 if(concrete){
  await page.getByRole('button',{name:/수정.*목 길이/}).click();
  await expect(page.getByRole('radio',{name:/^짧게 보여요/})).toBeChecked();
  await page.getByRole('radio',{name:/^길게 보여요/}).check();
  await page.getByRole('button',{name:'답변 확인으로',exact:true}).click();
 }
 await page.getByRole('button',{name:'무료 결과 확인하기',exact:true}).click();
 await expect(page).toHaveURL(/\/results$/);
 await expect(page.getByRole('button',{name:'내 목표로 실제 상품 확인하기',exact:true})).toBeVisible();
}
test('required self-check to real-product card, with only a goal sent and paid recommendations locked',async({page},info)=>{
 const calls=[],errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.route('https://ecimg.cafe24img.com/qa-fixture.png',route=>route.fulfill({contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a3ioAAAAASUVORK5CYII=','base64')}));
 await page.route('**/api/catalog/free-result',async route=>{
  calls.push(route.request().postDataJSON());
  await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(fixture())});
 });
 await completeCheck(page,'목선 노출을 줄이기',true,info);
 expect(calls).toHaveLength(0);
 await expect(page.getByText('선택한 특징 17개',{exact:true})).toBeVisible();
 await expect(page.getByText('확실한 응답',{exact:true})).toHaveCount(0);
 await expect(page.getByText('헷갈린 응답',{exact:true})).toHaveCount(0);
 await page.getByRole('button',{name:'내 목표로 실제 상품 확인하기',exact:true}).click();
 await expect(page.getByRole('heading',{name:'연결 검증용 상품 238',exact:true})).toBeVisible();
 expect(calls).toEqual([{goal:'neck-covered'}]);
 const photo=page.getByRole('img',{name:'연결 검증용 상품 238',exact:true});
 await expect(photo).toBeVisible();
 await expect(photo).toHaveJSProperty('complete',true);
 expect(await photo.evaluate(image=>image.naturalWidth)).toBeGreaterThan(0);
 await expect(page.getByText('추천 상품 비공개',{exact:true})).toBeVisible();
 await expect(page.getByRole('link',{name:'상품 상세 보기',exact:true})).toHaveAttribute('href',fixture().item.url);
 await page.getByText('저장된 의류 실측 보기 · cm',{exact:true}).click();
 await expect(page.getByText('59cm',{exact:true})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);
 expect(errors).toEqual([]);
 await page.screenshot({path:info.outputPath('product-result.png'),fullPage:true});
 await page.getByRole('link',{name:/^내 리포트 미리보기/}).click();
 await expect(page).toHaveURL(/\/report$/);
 await expect(page.getByText('목선 노출을 줄이기',{exact:true})).toBeVisible();
 await page.screenshot({path:info.outputPath('report-personalized.png'),fullPage:true});
 await page.getByRole('link',{name:'← 내 무료 결과',exact:true}).click();
 await expect(page.getByText('선택한 특징 17개',{exact:true})).toBeVisible();
});
test('open-neck goal shows a real comparison card when no justified negative example exists',async({page},info)=>{
 await page.route('**/api/catalog/free-result',async route=>{
  expect(route.request().postDataJSON()).toEqual({goal:'neck-open'});
  await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({...fixture(),status:'comparison',item:{...fixture().item,reason:'개인화된 비추천 근거는 아직 확인하지 못했어요.',basis:'현재 진열·판매 상태를 확인한 비교 참고 상품입니다.',neckline:null,fit:null,materials:null,measurements:{}}})});
 });
 await completeCheck(page,'목선이 시원해 보이기');
 await page.getByRole('button',{name:'내 목표로 실제 상품 확인하기',exact:true}).click();
 await expect(page.getByText('비교 참고 상품 · 비추천 판단 전',{exact:true})).toBeVisible();
 await expect(page.getByRole('heading',{name:'연결 검증용 상품 238',exact:true})).toBeVisible();
 await expect(page.getByRole('link',{name:'상품 상세 보기',exact:true})).toHaveAttribute('href',fixture().item.url);
 await expect(page.getByText('추천 상품 비공개',{exact:true})).toBeVisible();
 await page.screenshot({path:info.outputPath('comparison-result.png'),fullPage:true});
});
test('lookup failure preserves answers and supports an explicit retry',async({page})=>{
 let count=0;
 await page.route('**/api/catalog/free-result',async route=>{
  count++;
  await route.fulfill({status:count===1?503:200,contentType:'application/json',body:JSON.stringify(count===1?{error:'catalog_unavailable'}:fixture())});
 });
 await completeCheck(page);
 await page.getByRole('button',{name:'내 목표로 실제 상품 확인하기',exact:true}).click();
 await expect(page.getByText('지금은 상품 정보를 가져오지 못했어요. 답변은 그대로 있어요.',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'상품 다시 확인하기',exact:true}).click();
 await expect(page.getByRole('heading',{name:'연결 검증용 상품 238',exact:true})).toBeVisible();
 expect(count).toBe(2);
});
