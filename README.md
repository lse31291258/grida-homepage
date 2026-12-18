# 그리다 홈페이지 (grida-homepage)

홈페이지 제작 회사 **그리다**의 회사 홈페이지입니다. Next.js(App Router)로 만들었습니다.

## 실행

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다.

## 자주 바꾸는 곳

- 회사 정보, 서비스, 작업물, 제작 과정, 자주 묻는 질문: `lib/site.ts`
- 화면 구성: `app/page.tsx`
- 디자인(색, 글꼴 크기 등): `app/globals.css`
- 견적 신청 양식: `components/QuoteForm.tsx`

## 카카오톡 상담 연결

환경 변수 `NEXT_PUBLIC_KAKAO_URL` 에 카카오톡 채널 주소(예: `https://pf.kakao.com/_abcde/chat`)를 넣으면
모든 카카오톡 버튼이 상담창으로 연결됩니다. 비어 있으면 "아직 연결되지 않았어요" 안내가 뜹니다.
Vercel에서는 프로젝트 설정의 Environment Variables 에 넣은 뒤 다시 배포하세요.

## 견적 신청

양식을 제출하면 `praha1258@naver.com` 으로 보내는 메일 앱이 열리고, 내용 복사 버튼도 함께 나옵니다.
