# FITNOTE · 핏노트

온라인에서 옷을 고를 때 내 특징과 원하는 스타일을 함께 살펴보는 패션 서비스의 랜딩 페이지·고객 흐름 개발 프로젝트입니다. 주요 대상은 온라인 의류 구매에서 핏·기장·스타일 선택에 어려움을 느끼는 여성 고객입니다.

고객은 소개 화면의 **내 체형 알아보기**를 눌러 자가 체크, 취향·착용 상황 선택, 선택 사진 안내, 무료 결과까지 진행합니다. 사진은 생략할 수 있습니다. 현재 결과는 관찰 응답 요약과 선택 목표에 따른 디자인 비교이며, 검증된 체형 자동 판정이나 사이즈 보장 서비스는 아닙니다.

## 제출 링크

- GitHub: https://github.com/congzii9696/fitnote-customer
- 고객용 Vercel URL: https://fitnote-customer.vercel.app/

이 공개 저장소에는 고객 앱만 포함합니다. 운영자 서버는 별도 비공개 저장소에서 관리합니다.

## 기술 스택

- Next.js App Router, React, JavaScript JSX
- Tailwind CSS v4
- shadcn/ui 방식의 Button·Card·Input·Badge 소스 컴포넌트
- Node.js 서버 함수, 기존 Cafe24 조회·Supabase 검토 정보 연동
- Node 내장 테스트, ESLint, Playwright, GitHub Actions

## 실행 방법

Node.js 22 이상(자동 검사는 Node.js 24)을 사용합니다. 저장소를 내려받아 실행합니다:

```bash
git clone https://github.com/congzii9696/fitnote-customer.git
cd fitnote-customer
npm install
npm run dev
```

터미널에 나온 Local 주소로 접속합니다. 보통 http://localhost:3000 입니다. 고객 앱 실행에 관리자 비밀번호나 API 키가 필요하지 않습니다.

```bash
npm run check
```

브라우저 검사:

```bash
npx playwright install chromium
npm run build
npm run test:e2e
```

## 구현한 인터랙션

- 핵심 CTA로 소개 페이지에서 자가 체크로 이동
- 라디오·체크박스 응답 선택, 답변 하나 선택과 필수 입력에 따른 다음 단계 제어
- 이전 이동과 제출 전 답변 수정
- 선택 보충 질문·사진 단계 생략
- 무료 결과에서 실제 상품 1개 조회, 비추천·비교 참고 구분, 로딩·조회 실패·재시도 처리
- 의류 실측과 디자인 참고 설명 펼치기·접기

## 페이지 구성

| 경로 | 내용 |
| --- | --- |
| / | 서비스 소개, 가치 제안, 이용 흐름, 시작 CTA |
| /check | 자가 체크·취향·선택 사진 안내·응답 확인 |
| /results | 응답 요약·실제 상품 1개: 근거가 있는 비추천 또는 비교 참고 |
| /report | 유료 리포트 예정 구성 안내 |

## 검수 결과와 한계

분리 이전 통합 저장소의 GitHub Actions에서 고객 앱 로직 테스트 13개, lint·프로덕션 build, Playwright 6개(390px·1280px)를 통과했습니다. 공개 고객 앱 저장소의 자동 검사도 통과했습니다. 브라우저 검사는 개인정보·실제 결제 없이 모의 상품 응답으로 진행했으며 출력된 모바일·데스크톱 화면을 확인하고 상태 라벨과 카드 배치를 보완했습니다.

실제 운영 상품 조회의 최종 확인은 별도입니다. 공개용 조회는 검토 완료한 정보와 명시적인 스타일 목표만 비교합니다. 추천 전체 목록, 체형 자동 판정, 사진 분석, 가상 피팅, 결제는 완성된 기능으로 제공하지 않습니다. 사진 AI는 기본 비활성이고 이 작업에서 유료 AI를 호출하지 않았습니다.

## 폴더와 AI 작업 맥락

- app, components, lib: 고객 화면·응답 처리·공개 상품 조회
- CLAUDE.md, AGENTS.md, .claude/rules, .cursor/rules: AI 작업 기준
- .github/workflows/fitnote-checks.yml: 테스트·빌드·브라우저 검사

관리자 비밀번호·토큰·DB 키를 고객 앱이나 GitHub에 넣지 않습니다. 고객 자가 체크 답변은 브라우저 메모리에서만 유지하고, 상품 확인 버튼을 눌렀을 때 스타일 목표 코드 하나만 서버 조회에 사용합니다.

## 실제 상품 최소 1개 표시

정상 조회 시 현재 진열·판매 중인 상품 1개를 표시합니다. 확인된 정보로 비추천할 근거가 있으면 이유를 제공하고, 근거가 부족하면 실제 비교 참고 상품으로 구분합니다. 공급자 장애나 판매 상품이 없는 경우에는 재시도를 제공하며, 존재하지 않는 상품이나 부적합 판단을 만들지 않습니다.
