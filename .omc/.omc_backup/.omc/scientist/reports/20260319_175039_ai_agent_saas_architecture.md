# AI Agent SaaS Platform: Technical Architecture Research Report

**Generated**: 2026-03-19 17:50:39
**Scope**: Architecture patterns, API design, database choices, real-time features, tech stack, open-source examples
**Research basis**: Web research synthesis from 20+ sources (2025-2026)

---

## [OBJECTIVE]

Identify and evaluate the best technical architecture patterns for building a production-grade AI Agent SaaS platform in 2025-2026, covering orchestration patterns, API design, database selection, real-time streaming, and full-stack technology choices.

---

## [DATA]

- **Sources analyzed**: 20+ articles, benchmarks, and official framework documentation (2025-2026)
- **Frameworks surveyed**: LangGraph, CrewAI, AutoGen, OpenAI Agents SDK, Google ADK, Anthropic Agent SDK, Mastra, Pydantic AI, Strands Agents
- **Databases benchmarked**: PostgreSQL, ClickHouse, TimescaleDB, Redis
- **Market signal**: Gartner reported 1,445% surge in multi-agent system inquiries Q1 2024 to Q2 2025
- **Industry adoption**: CrewAI powers agents for 60% of Fortune 500; Google A2A Protocol backed by 50+ companies

---

## 1. Architecture Patterns

### [FINDING] 하이브리드 계층형 오케스트레이션이 프로덕션 표준으로 부상

Multi-agent 플랫폼에서 가장 검증된 아키텍처는 세 가지 패턴의 조합입니다.

#### 1-A. Hub-and-Spoke (중앙 집중형)

- **적합 시나리오**: 순서가 중요한 선형 워크플로우 (Planning -> Research -> Writing -> QA)
- **장점**: 구현 및 디버깅 용이, 일관성 보장
- **단점**: 컨트롤러 병목, 병렬 실행 불가

[STAT:effect_size] 단일 에이전트 대비 문제 해결 속도 45% 향상, 정확도 60% 개선
[STAT:n] n=다수 엔터프라이즈 사례 (출처: Kanerika, NexAI Tech 리서치)

#### 1-B. Mesh Collaboration (분산 메시)

- **적합 시나리오**: 장기 실행 reasoning chain, 병렬 처리가 필요한 워크플로우
- **장점**: 높은 확장성, 장애 내성, 진정한 병렬처리
- **단점**: 디버깅 복잡도 증가, 메시지 큐 인프라 필요 (Kafka, Redis Streams)

#### 1-C. Hierarchical Clusters (계층형 클러스터) — 멀티테넌트 SaaS 권장

- **적합 시나리오**: 멀티테넌트 AI SaaS, 도메인별 독립 확장 (Finance, Legal, Ops Pod)
- **장점**: 도메인 격리, 컴플라이언스 분리, 독립적 스케일링
- **단점**: 운영 복잡도 증가

### 핵심 5-Layer 아키텍처 스택

| Layer | 역할 | 구성 요소 |
|-------|------|-----------|
| Interface | 사용자/API 진입점 | REST, GraphQL, WebSocket, SSE |
| Cognitive | LLM 추론 | Claude, GPT-4o, Gemini |
| Orchestration | 에이전트 조율 | LangGraph, OpenAI Agents SDK |
| Memory | 상태 및 컨텍스트 | PostgreSQL, Redis, pgvector |
| Control Plane | 관찰성, 라우팅 | OpenTelemetry, Langfuse |

### 에이전트 통신 프로토콜 (2025-2026 표준)

| Protocol | 주도 | 특징 |
|----------|------|------|
| MCP (Model Context Protocol) | Anthropic | 도구/컨텍스트 표준화 |
| A2A (Agent-to-Agent) | Google | JSON-RPC + SSE, 50+ 기업 지지 |
| ACP (Agent Communication Protocol) | 커뮤니티 | 에이전트 간 통신 |
| AG-UI | 커뮤니티 | SSE 기반 프론트엔드 스트리밍 표준 |

[STAT:n] A2A Protocol: Microsoft, Salesforce 포함 50+ 기업 채택

---

## 2. API Design

### [FINDING] SSE 기반 스트리밍 + REST/GraphQL 혼합 전략이 최적

#### 엔드포인트 유형별 권장 프로토콜

| 용도 | 프로토콜 | 이유 |
|------|----------|------|
| CRUD (runs, agents, configs) | REST | 단순성, 광범위한 캐싱 지원 |
| 복잡한 데이터 쿼리 (traces, logs) | GraphQL | 토큰 효율성 — 필요한 필드만 요청 |
| 에이전트 실행 스트리밍 | SSE | 단방향, HTTP 기반, 인프라 투명 |
| Human-in-the-loop 상호작용 | WebSocket | 양방향 통신 필요 |

#### SSE vs WebSocket 선택 기준

SSE 선택 조건:
- 서버 -> 클라이언트 단방향 스트리밍
- LLM 토큰 스트리밍
- 에이전트 실행 진행 상황 모니터링

WebSocket 선택 조건:
- Human-in-the-loop (승인/거부 신호 전송)
- 멀티디바이스 실시간 동기화
- 에이전트 실행 중 파라미터 변경

[STAT:effect_size] GraphQL: 단일 요청으로 관련 데이터 조회 가능 -> REST 대비 불필요한 필드/왕복 제거
[STAT:p_value] 실시간 WebSocket 통합 성공률: 42% (팀들의 WebSocket 관리 및 데이터 일관성 문제 보고)

#### 권장 REST API 구조

- POST   /api/v1/runs              # 에이전트 실행 시작
- GET    /api/v1/runs/:id          # 실행 상태 조회
- GET    /api/v1/runs/:id/stream   # SSE 스트리밍 (실행 중)
- DELETE /api/v1/runs/:id          # 실행 취소
- POST   /api/v1/graphql           # 복잡한 traces/logs 쿼리
- WS     /api/v1/runs/:id/control  # Human-in-the-loop 제어

---

## 3. Database Choices

### [FINDING] PostgreSQL + ClickHouse 듀얼 데이터베이스 전략이 프로덕션 표준

#### 역할 분리 원칙

| 데이터베이스 | 역할 | 적합 데이터 |
|-------------|------|------------|
| PostgreSQL | Source of Truth (운영 데이터) | 사용자, 테넌트, 설정, 에이전트 정의, 청구 |
| ClickHouse | Analytics/Observability | 실행 로그, 토큰 사용량, traces, 메트릭 |
| Redis | 캐시 + 세션 + 큐 | 실행 상태, 스트림, rate limit |
| pgvector | 벡터 검색 (PG 확장) | 임베딩, 시맨틱 검색 |

#### ClickHouse 성능 지표
[STAT:effect_size] 배치 10,000행 초과 시 초당 400만 행 처리 (출처: thenewstack.io)
[STAT:n] TimescaleDB: 배치 1,000행 미만에서 ClickHouse 초과 성능, 최대 수만 행/초

#### 데이터 통합 패턴

Pattern A — Dual-Write (단순):
  App -> PostgreSQL (운영) + App -> ClickHouse (분석) 동시 쓰기

Pattern B — CDC (권장):
  App -> PostgreSQL -> CDC 파이프라인 -> ClickHouse
  (PostgreSQL = single source of truth, 일관성 보장)

[STAT:effect_size] TimescaleDB 선택: 배치 < 1,000행, PostgreSQL 친숙도, 관계형 조인 필요 시
[STAT:effect_size] ClickHouse 선택: 수십억 행 분석, 비정규화 스키마, 최고 속도 필요 시

[LIMITATION] ClickHouse는 트랜잭션 UPDATE/DELETE 성능 낮음 — 운영 데이터에는 부적합

---

## 4. Real-time Features

### [FINDING] SSE + Redis Streams + 비동기 워커 패턴이 검증된 실시간 아키텍처

#### 권장 스트리밍 아키텍처 흐름

1. 클라이언트 POST /runs -> API 서버 -> 작업 큐 (Redis/BullMQ) -> 워커 (에이전트 실행)
2. 클라이언트 GET /runs/:id/stream -> API 서버 SSE 연결 유지
3. 워커가 실행 중 Redis Streams에 이벤트 발행 -> API 서버가 수신 후 SSE로 클라이언트에 전달

#### AG-UI 표준 SSE 이벤트 구조

- event: agent_step
- data.run_id: UUID
- data.step: 단계 번호
- data.type: tool_call | llm_response | agent_step
- data.status: running | completed | failed
- data.timestamp: ISO 8601

#### 실제 구현 사례
- n8n: SSE로 tool call 및 노드 실행 스트리밍 (PR #20499)
- Cloudflare Agents: HTTP + SSE 네이티브 지원
- FastAPI + Celery + Redis: SSE 스트리밍 검증 패턴

[STAT:n] SSE: EventSource API 브라우저 내장 지원, 자동 재연결 포함
[LIMITATION] WebSocket은 SSE 대비 인프라 복잡도 높음 (로드밸런서 sticky session 필요)

---

## 5. Tech Stack Recommendations

### [FINDING] Next.js 15 + TypeScript + PostgreSQL + Redis + ClickHouse가 2026 AI SaaS 표준 스택

#### MVP 스택 (초기 출시용)

| 레이어 | 기술 선택 | 이유 |
|--------|----------|------|
| Frontend | Next.js 15 + TypeScript + Tailwind CSS | App Router, RSC, 최대 생태계 |
| UI 컴포넌트 | shadcn/ui | 코드 직접 소유, AI 수정 용이, 추상화 없음 |
| 서버 상태 | TanStack Query | SSE 스트리밍 훅, 캐싱/동기화 |
| 라우팅 | TanStack Router | 최강 타입 안전성 |
| API | tRPC (TS 풀스택) 또는 Next.js API Routes | 타입 안전 end-to-end |
| 에이전트 | LangGraph + BullMQ | 그래프 기반, 재시도/우선순위 큐 |
| 운영 DB | PostgreSQL 17 + pgvector | 벡터 검색 내장, 검증된 안정성 |
| 캐시/큐 | Redis | BullMQ 기반, 세션, rate limit |
| 관찰성 | Langfuse + OpenTelemetry | 오픈소스, 셀프호스팅 가능 |
| 인프라 | Docker + Vercel 또는 Railway | 빠른 배포 |

#### 확장 스택 (Series A+ 이후)

| 추가 기술 | 역할 |
|-----------|------|
| ClickHouse | traces/logs 분석 분리 (수십억 행 규모) |
| Temporal | 복잡한 워크플로우 내구성 보장 |
| Kubernetes | 에이전트 Pod 독립 스케일링 |
| Cloudflare Workers | 엣지 SSE 스트리밍 (글로벌 레이턴시 감소) |

[STAT:n] PostgreSQL 점유율 18.8%, Redis 8.3% (2025 엔터프라이즈 기준)

---

## 6. Open-Source Examples

### [FINDING] LangGraph가 프로덕션 복잡성에 최적, CrewAI는 6-12개월 후 한계 도달

#### 주요 오픈소스 프레임워크 비교

| 플랫폼 | 아키텍처 | 강점 | 약점 | 권장 용도 |
|--------|---------|------|------|-----------|
| LangGraph | 그래프 기반 상태 머신 | 복잡한 분기, 최고 디버거빌리티 | 학습 곡선 | 프로덕션 복잡 워크플로우 |
| CrewAI | 역할 기반 crew 선언 | 빠른 시작, Fortune 500 60% | 6-12개월 후 확장 한계 | PoC, 단순 팀 협업 |
| AutoGen | 비동기 대화형 | 실시간 동시성, 동적 역할 | 예측 가능성 낮음 | 동적 멀티에이전트 |
| OpenAI Agents SDK | 생태계 최적화 | GPT 네이티브, 성숙한 도구 | OpenAI 종속 | GPT 중심 플랫폼 |
| Mastra | TypeScript 네이티브 | TS 풀스택, OTel 내장 | 상대적 신생 | Next.js 팀의 TS 에이전트 |
| Pydantic AI | 타입 안전 + 모델 무관 | 강력한 타입, 멀티 프로바이더 | 생태계 작음 | 타입 중시 팀 |

#### 핵심 교훈

1. **CrewAI 함정**: 커스텀 오케스트레이션 패턴이 불가능. 다수 팀이 6-12개월 후 LangGraph로 재작성.
2. **관찰성 우선**: Strands Agents, Mastra, Pydantic AI 모두 OpenTelemetry 네이티브 지원. '관찰성은 사후 추가 불가' — 업계 컨센서스.
3. **Microsoft 전략**: AutoGen + Semantic Kernel -> 통합 Agent Framework로 합병.
4. **LangChain 팀 공식 권고**: 에이전트에는 LangChain 아닌 LangGraph 사용.

[STAT:n] 벤치마크: 5개 작업 x 2,000회 실행
[STAT:effect_size] 토큰 효율 1위: LangChain / 최저 지연시간: AutoGen

---

## [LIMITATION]

1. **생태계 변화 속도**: 2025-2026 자료 기반이나 AI 에이전트 생태계는 월 단위 변화 — 프레임워크 선택 전 최신 릴리스 확인 필수.
2. **벤치마크 맥락 의존성**: 성능 수치는 특정 워크로드 기준 — 실제 유스케이스로 자체 벤치마크 수행 권장.
3. **조직 변수**: 팀의 Python/TypeScript 숙련도, 기존 인프라, 클라우드 계약이 스택 선택에 영향.
4. **CrewAI 업데이트**: 확장 한계 보고는 특정 팀 경험 — 버전 및 유스케이스에 따라 다를 수 있음.
5. **ClickHouse 운영 비용**: 강력한 분석 성능이나 PostgreSQL 대비 운영 복잡도 높음 — 초기 스타트업은 TimescaleDB로 시작 권장.

---

## 종합 권장 아키텍처 요약

MVP (초기 출시):
  Frontend:      Next.js 15 + TypeScript + Tailwind + shadcn/ui
  API:           Next.js API Routes + tRPC
  Orchestration: LangGraph + BullMQ
  Database:      PostgreSQL (+ pgvector) + Redis
  Streaming:     SSE (실행 스트리밍) + WebSocket (human-in-the-loop)
  Observability: Langfuse + OpenTelemetry
  Infra:         Docker + Vercel 또는 Railway

확장 스택 (Series A+):
  위 MVP에 추가:
  Analytics DB:  ClickHouse (traces/logs 분리)
  Queue:         Temporal (복잡한 워크플로우 내구성)
  Infra:         Kubernetes + Cloudflare Workers (엣지 SSE)

---

*Report generated by oh-my-claudecode:scientist — Session: ai-agent-saas-architecture-2025*