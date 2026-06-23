# ⚽ FIFA 월드컵 2026 — 인터랙티브 팬 사이트

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?style=flat-square&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer-Motion-ff69b4?style=flat-square&logo=framer)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-000?style=flat-square&logo=vercel)

> 2026 FIFA 월드컵(미국·캐나다·멕시코 공동 개최)을 소개하는 한국어 인터랙티브 팬 브랜드 사이트

🔗 **라이브 데모:** [https://tbchello3.vercel.app](https://tbchello3.vercel.app)

---

## 📸 주요 화면

### Hero 섹션
![Hero](https://og-image.vercel.app/**FIFA%20%EC%9B%94%EB%93%9C%EC%BB%B5%202026**.png?theme=dark&md=1&fontSize=75px&images=https%3A%2F%2Fassets.vercel.com%2Fimage%2Fupload%2Ffront%2Fassets%2Fdesign%2Fvercel-triangle-white.svg)

---

## ✨ 기능

| 섹션 | 인터랙션 |
|------|---------|
| **Hero** | 떠다니는 ⚽ 캔버스 애니메이션 · D+카운터 배지 · 개최국 호버 효과 |
| **핵심 숫자** | 스크롤 진입 시 0부터 카운트업 (48 / 104 / 16 / 3) |
| **16개 개최 도시** | 나라별 필터 탭 · 호버 시 경기장 정보 슬라이드다운 |
| **마스코트** | 클릭하면 3D flip 카드 (Maple · Zayu · Clutch) |
| **대회 방식** | 스크롤 진입 슬라이드인 · 경기 수 프로그레스 바 |
| **골 세레모니** | 폭죽 파티클 · 컬러풀 관중 웨이브 · 환호 사운드 |
| **AI 채팅** | GPT-4o 플로팅 채팅 위젯 · 스트리밍 응답 |

---

## 🛠 기술 스택

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation:** [Framer Motion](https://www.framer.com/motion/)
- **AI:** [OpenAI API](https://platform.openai.com/) (gpt-4o, streaming)
- **Deployment:** [Vercel](https://vercel.com/)

---

## 🚀 로컬 실행

### 1. 클론

```bash
git clone https://github.com/marusis09-lab/tbc_hello3.git
cd tbc_hello3
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 환경변수 설정

```bash
cp .env.example .env.local
```

`.env.local`을 열어 OpenAI API 키를 입력하세요:

```env
OPENAI_API_KEY=sk-...your-key-here...
```

### 4. 개발 서버 실행

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) 에서 확인하세요.

---

## 📁 프로젝트 구조

```
tbc_hello3/
├── app/
│   ├── api/chat/route.ts     # OpenAI 스트리밍 API 라우트
│   ├── layout.tsx            # 한글 폰트 · 메타데이터
│   ├── page.tsx              # 섹션 조립
│   └── globals.css           # Tailwind + 글로벌 스타일
├── components/
│   ├── Hero.tsx              # 히어로 섹션
│   ├── StatsCounter.tsx      # 카운트업 숫자
│   ├── HostCities.tsx        # 개최 도시 카드
│   ├── Mascots.tsx           # 마스코트 flip 카드
│   ├── Bracket.tsx           # 대회 방식
│   ├── GoalCelebration.tsx   # 골 세레모니
│   ├── FloatingChat.tsx      # AI 채팅 위젯
│   └── Footer.tsx
└── lib/
    ├── data.ts               # 월드컵 데이터
    └── useWindowSize.ts
```

---

## 🌍 배포 (Vercel)

```bash
# Vercel CLI 설치
npm i -g vercel

# 로그인 및 배포
vercel login
vercel --prod
```

Vercel 대시보드 → **Settings → Environment Variables** 에서 `OPENAI_API_KEY`를 추가해야 AI 채팅이 작동합니다.

---

## 📄 라이선스

이 사이트는 공식 FIFA 사이트가 아닌 팬이 제작한 브랜딩 프로젝트입니다.  
모든 FIFA 관련 상표 및 로고의 권리는 FIFA에 귀속됩니다.
