# 하루잇 소개 사이트

잠 · 공부 · 카페인을 연결해서 보는 청소년 자기관리 서비스 [하루잇](https://haruit.kr)의 소개 겸 발표용 페이지입니다.

React · TypeScript · Vite

## 실행 (PowerShell)

```powershell
npm ci
npm run dev
```

## 조작

휠 · 방향키 · 아래 메뉴, `1`~`9` 장면 이동, `F` 전체화면

## 구조

```
src/
  scenes/      장면 하나당 컴포넌트와 CSS (순서는 scenes/index.ts)
  components/  배경 방울, 마우스 포인터, 메뉴 등 공통 조각
  hooks/       장면 이동, 화면 크기 대응
  styles/      전역 스타일과 등장 모션
```

## 배포

```powershell
npx.cmd --yes vercel@latest deploy --prod
```

## 일본어판

주소 뒤에 `/ja`를 붙이면 일본어로 보입니다. 문구는 `src/i18n/ko.tsx`, `src/i18n/ja.tsx`에 있습니다.
