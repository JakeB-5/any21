# Any21

**AI 에이전트 관측성 & 비용 인텔리전스 플랫폼**

AI 에이전트의 실행을 추적하고, 비용을 모니터링하며, 폭주하는 에이전트를 자동으로 중단시키는 SaaS 플랫폼입니다.

> 실제로 AI 에이전트 무한루프로 인해 $47,000의 비용이 발생한 사고가 보고되었습니다. Any21은 이런 문제를 사전에 방지합니다.

## 왜 Any21인가?

AI 에이전트를 프로덕션에 배포하는 팀의 89%가 관측성 도구를 사용하지만, 실제로 비용을 제어하는 도구를 갖춘 팀은 거의 없습니다. 기존 도구들은 "보는" 것만 가능하지만, Any21은 **비용 절감 액션까지 실행**합니다.

## 핵심 기능

- **실행 추적 (Execution Tracing)** — 에이전트의 모든 LLM 호출, 도구 사용을 단계별로 시각화
- **비용 인텔리전스** — 실시간 토큰 비용 추적, 모델별 비용 분석, 예산 알림
- **서킷 브레이커** — 예산 초과 또는 무한루프 감지 시 에이전트 자동 중단
- **루프 감지** — AI 기반 무한루프 및 stuck 에이전트 자동 감지
- **모델 최적화** — 품질 손실 없이 저렴한 모델로의 스마트 라우팅 추천
- **3줄 SDK 연동** — LangGraph, CrewAI, AutoGen, OpenAI Agents SDK 등 모든 프레임워크 지원

## 기술 스택

| 레이어 | 기술 |
|--------|------|
| Frontend | Next.js 16.2 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui |
| Charts | Recharts |
| Database | Prisma 7 + better-sqlite3 어댑터 (MVP) → PostgreSQL (Production) |
| API | Next.js App Router API Routes (REST) |
| Icons | Lucide React |
| 날짜 처리 | date-fns |

## 시작하기

### 사전 요구사항

- Node.js 18+
- npm

### 설치 및 실행

```bash
# 클론
git clone https://github.com/anylabs/any21.git
cd any21

# 의존성 설치
npm install

# 환경변수 설정
cp .env.example .env
# .env 파일에서 DATABASE_URL 확인 (기본값: file:./dev.db)

# Prisma 클라이언트 생성 및 DB 초기화
npx prisma generate
npx prisma db push

# 개발 서버 실행
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

### SDK 연동 예시

```typescript
import { Any21 } from 'any21'

const any21 = new Any21({ apiKey: 'any21_...' })

// 에이전트 실행 추적
const run = await any21.runs.create({ name: 'My Agent' })

await any21.runs.addEvent(run.id, {
  type: 'llm',
  name: 'Planning Step',
  model: 'gpt-4o',
  tokens: 1500,
  cost: 0.0089
})

await any21.runs.end(run.id, { status: 'completed' })
```

## 프로젝트 구조

```
src/
├── app/
│   ├── page.tsx                    # 랜딩 페이지
│   ├── layout.tsx                  # 루트 레이아웃
│   ├── api/v1/                     # REST API
│   │   ├── runs/                   # 실행 CRUD
│   │   └── analytics/              # 비용 분석
│   └── dashboard/
│       ├── layout.tsx              # 사이드바 레이아웃
│       ├── page.tsx                # 대시보드 개요
│       ├── runs/                   # 실행 목록 & 상세
│       │   └── [id]/page.tsx       # 트레이스 뷰어
│       ├── analytics/page.tsx      # 비용 분석
│       └── settings/page.tsx       # API 키 & SDK 가이드
├── components/
│   ├── trace-event.tsx             # 트레이스 이벤트 컴포넌트
│   └── ui/                         # shadcn/ui 컴포넌트
└── lib/
    ├── prisma.ts                   # DB 클라이언트
    ├── mock-data.ts                # 데모 데이터
    └── utils.ts                    # 유틸리티 함수
```

## API 엔드포인트

| Method | Endpoint | 설명 |
|--------|----------|------|
| `GET` | `/api/v1/runs` | 실행 목록 (페이지네이션, 상태 필터) |
| `POST` | `/api/v1/runs` | 새 실행 생성 |
| `GET` | `/api/v1/runs/:id` | 실행 상세 (이벤트 포함) |
| `PATCH` | `/api/v1/runs/:id` | 실행 업데이트 |
| `GET` | `/api/v1/runs/:id/events` | 이벤트 목록 |
| `POST` | `/api/v1/runs/:id/events` | 이벤트 추가 |
| `GET` | `/api/v1/analytics` | 비용 분석 데이터 |

## 가격 정책

| 플랜 | 가격 | 실행 수 | 주요 기능 |
|------|------|---------|----------|
| Free | $0/월 | 10K/월 | 기본 추적, 1 프로젝트 |
| Pro | $49/월 | 100K/월 | 비용 알림, 서킷 브레이커, 무제한 프로젝트 |
| Enterprise | 문의 | 무제한 | SSO, SLA, 전담 지원 |

## 시장 배경

- AI 에이전트 SaaS 시장: 2025년 $7.55B → 2030년 $46.3B (CAGR 43.8%)
- 프로덕션 에이전트 팀의 62%가 관측성 개선을 최우선 과제로 선정
- 평가 도구 미도입 팀의 프로덕션 장애율이 도입 팀 대비 2.3배
- 90%+ CIO가 AI 배포 비용을 최대 제한 요인으로 지목

## 라이선스

MIT

---

Built by [AnyLabs](https://github.com/AnyLabs)
