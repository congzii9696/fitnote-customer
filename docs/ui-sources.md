# UI 구성 출처

shadcn/ui는 설치한 단일 런타임 UI 패키지를 호출하는 방식이 아니라 프로젝트 안에 컴포넌트 소스를 두고 소유하는 방식으로 구성했다.

Button은 CVA variants, Radix Slot의 asChild, cn 유틸리티를 사용하는 shadcn/ui 패턴을 FITNOTE 토큰에 맞게 수동 구성했다. Card, Input, Badge도 같은 디렉터리·data-slot·cn 패턴으로 수동 구성했다. CLI를 실행했다거나 레지스트리 원본을 그대로 설치했다고 주장하지 않는다.

참고한 공식 문서:
- https://ui.shadcn.com/docs/installation/next
- https://ui.shadcn.com/docs/installation/manual
- https://ui.shadcn.com/docs/tailwind-v4
- https://ui.shadcn.com/r/styles/new-york-v4/button.json
- https://ui.shadcn.com/r/styles/new-york-v4/card.json
- https://nextjs.org/docs/app/getting-started/installation

Node.js >=22를 대상으로 구성했다. Next.js ^16.5.2, React ^19.2.0, Tailwind ^4.1.0 범위를 선언했다. 설치 가능한 환경에서 실제 해석된 버전과 package-lock.json을 확인·보존해야 한다. 현재는 다운로드 제한으로 의존성을 해석하지 못해 lockfile을 만들지 않았다.
