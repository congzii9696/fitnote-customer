# 프로젝트 구조와 연결 방향

- app/layout.jsx: 공통 레이아웃, 한국어 메타데이터, 메모리 상태 Provider.
- app/page.jsx: 서비스 소개. Server Component.
- app/check/page.jsx: 고객 질문 화면 진입. 상세 이벤트는 components/self-check-flow.jsx.
- app/results/page.jsx: 무료 응답 요약 진입. components/free-result.jsx에서 응답 존재 검사.
- app/report/page.jsx: 유료 구성 안내. 결제 화면이 아님.
- components/ui: shadcn/ui 패턴을 수동 구성한 Button, Card, Input, Badge.
- components/fitnote-provider.jsx: 답변과 취향 메모리 상태. 새로고침 시 소실.
- lib/self-check.js: 기존 개발본의 24문항, 분기와 응답 요약 순수 로직.
- lib/utils.js: clsx와 tailwind-merge 기반 cn 유틸리티.
- components.json: shadcn CLI 설정. npm 기반 CLI가 접근 가능한 환경에서 컴포넌트 추가 가능.

## 기존 코스모먼츠 연결 서버
이 앱은 별도 폴더이며 기존 서버 파일을 덮어쓰는 패치가 아니다. 기존 관리자와 상품 수동 등록을 보존한다. 실제 상품은 공개용 서버 어댑터에 목표 코드 하나만 보내 조회한다. 관리 화면과 DB에 고객 앱이 직접 접속하지 않는다. 관리자 Basic 비밀번호, 카페24 토큰, Supabase 서비스키는 NEXT_PUBLIC_ 변수나 클라이언트 모듈에 넣지 않는다. 조회가 실패하거나 비추천 근거가 없으면 상품을 만들어내지 않는다.

## App Router 경계
상태/이벤트를 쓰는 파일에만 use client. 기존 정적 HTML을 iframe이나 dangerouslySetInnerHTML로 끼워넣지 않고 React로 옮겼다. 페이지 간 상태는 루트 Provider에 유지한다. 새로고침/직접 URL 방문 시 입력이 없으면 자가 체크 안내로 돌아간다.

## 스타일링
Tailwind v4 PostCSS 플러그인과 globals.css의 @import 및 @theme 토큰 사용. 외부 폰트 다운로드가 빌드를 막지 않도록 시스템 한글 폰트 사용. 기존 Vercel 정적 HTML용 CSP는 Next.js 스크립트를 막을 수 있어 복사하지 않았다. 이 앱 자체 next.config.mjs만 사용한다. 기존 서버의 인증/CSP를 수정하지 않는다.
