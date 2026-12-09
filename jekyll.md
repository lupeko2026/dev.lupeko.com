---
layout: post
title: 개발 일지
permalink: /docs/devlog.html
date: 2026-12-09
categories: devlog
---

# 개발 일지

> 프로젝트: lupeko (lupeko.com) — 창고형 약국 일반의약품(OTC 상비약)·건강기능식품 탐색·성분 비교 서비스
> 핵심 기능: **Find · Match · Compare · Scan** — 찾고, 같은 성분 대안을 보여주고, 비교하고, 매대에서 위치를 표시한다
> 단계: MVP 준비 (배포는 MVP 확인 후)
> 팀: 김충식(PM·기획) · 박민호 · 진수택(풀스택 개발 — 백엔드·프론트엔드 구분 없음)

## 2026-12-09

저장소 초기화 첫날이다. 코드는 아직 없고, **규칙 문서 · 로컬 인프라 뼈대 · 포트**를 확정했다.
커밋은 `93d3174 Create CLAUDE.md` (20:20) 하나뿐이며, 이후 작업은 모두 미커밋 상태다.

### 1. 포트 할당 — 3500 / 8500 / 5442

이 서버에서 다른 프로젝트가 이미 많은 포트를 쓰고 있어, 실제 점유 상태를 `ss -tln`과 `docker inspect`로 확인한 뒤 빈 대역을 잡았다.

| 서비스 | 포트 | 비고 |
|---|---|---|
| frontend | 3500 | `next dev -p 3500` (로컬 개발 전용, 배포는 Vercel) |
| backend | 8500 | 컨테이너 안팎 모두 8500, `127.0.0.1` 바인딩 |
| postgres | 5442 | `127.0.0.1` 바인딩 전용 |

- 실행 중인 컨테이너뿐 아니라 **정지된 컨테이너의 포트 예약도 확인했다** — 지금 비어 있어도 재기동하면 충돌하기 때문이다.
- 처음에는 컨테이너 내부를 8000으로 두고 8500에 매핑했다가, 문서·로컬·터널 주소를 한 숫자로 맞추려고 내부도 8500으로 바꿨다.

### 2. 배포 방향 — 프론트 Vercel, 백엔드 Cloudflare Tunnel (MVP 이후)

| 대상 | 방식(예정) | 주소 |
|---|---|---|
| 프론트엔드 | Vercel (계정 foodopenlab) | lupeko.com |
| 백엔드 | 개인 서버 Docker → Cloudflare Tunnel | api.lupeko.com |
| DB | 개인 서버 Docker (pgvector) | 외부 비공개 |

- **배포는 MVP 확인 후에 한다.** 그 전에는 Vercel 프로젝트·터널·DNS를 만들지 않는다.
- api 서브도메인은 팀이 다른 서비스에서 써 온 `api.<도메인>` 관례를 따랐다.
- 배포는 팀 계정(foodopenlab)으로만 한다.

### 3. 컨테이너 구성 — 다른 프로젝트와 같은 네이밍으로 분리

운영 중인 다른 프로젝트들의 compose를 비교해 같은 규칙으로 `docker-compose.yml`(60줄)을 다시 썼다. compose 프로젝트 `lupeko`로 묶여 다른 프로젝트와 따로 관리된다.

| 항목 | 규칙 | lupeko |
|---|---|---|
| compose 프로젝트 | `name: <프로젝트>` | `lupeko` |
| DB | `<프로젝트>-db` + healthcheck | `lupeko-db` (`pgvector/pgvector:pg17`) |
| API | `<프로젝트>-api`, DB healthy 후 기동 | `lupeko-api` |
| 터널 | `<프로젝트>-cloudflared`, profile `tunnel` | `lupeko-cloudflared` |
| 볼륨 | `pgdata` | `lupeko_pgdata` |
| 브리지 | `br-<프로젝트>` (호스트 격리용) | `br-lupeko` |

- 처음 초안에는 frontend 서비스를 profile로 넣었지만 뺐다 — 프론트는 Vercel로 배포하므로 서버 compose에 둘 이유가 없다.
- 터널 토큰 변수는 `CLOUDFLARE_TUNNEL_TOKEN`으로 시작했다가 다른 프로젝트에 맞춰 `TUNNEL_TOKEN`으로 바꿨다.
- 루트 `.env`에 `POSTGRES_USER` · `POSTGRES_PASSWORD`(무작위 생성) · `POSTGRES_DB` · `TUNNEL_TOKEN`을 두고, 키 목록만 `.env.example`(4줄)로 커밋한다.
- DB는 기획의 "PostgreSQL + pgvector" 결정에 따라 pgvector 공식 이미지를 썼다.
- `docker compose config` 검증 통과. 컨테이너는 아직 띄우지 않았다.

### 4. 백엔드 Dockerfile · Python 3.12

| 파일 | 줄수 | 내용 |
|---|---|---|
| `backend/Dockerfile` | 23 | `python:3.12-slim`, 의존성 레이어 분리, 비 root 사용자, 8500 |
| `backend/.dockerignore` | 19 | `.env` · `.git` · 캐시 · `docs/` 제외 |
| `backend/requirements.txt` | 7 | fastapi 0.162.0 · uvicorn 0.54.0 · sqlalchemy 2.1.6 · psycopg[binary] 3.3.6 · pydantic-settings 2.16.1 · alembic 1.20.1 · pgvector 0.4.2 |

- **Python은 3.12로 고정했다.** 참고 프로젝트와 이 서버는 3.14지만, 백엔드에서 OCR·이미지 임베딩 같은 비전/ML 라이브러리를 돌릴 가능성이 있어 호환성을 우선했다.
- `.dockerignore`를 비워 두면 `backend/.env`가 이미지에 그대로 들어가기 때문에 Dockerfile과 함께 채웠다.
- 로컬 `.venv`를 `uv`로 Python 3.12.13에 맞춰 만들고 7개 패키지 설치 · import 확인. `backend/.python-version` = 3.12.
- `docker compose build backend` 성공 — `lupeko-backend:latest` 395MB. `main.py`가 비어 있어 실행 검증은 아직이다.

### 5. 지침 문서 — 총 1,160줄

기존 프로젝트에서 쓰던 마스터/심볼릭 링크 구조를 그대로 가져왔다.

| 파일 | 줄수 | 역할 |
|---|---|---|
| `CLAUDE.md` | 558 | 마스터 — 개요 · 도메인 가드레일 · Part I~VII |
| `AGENTS.md` | 256 | Codex용 공통 지침, 백엔드·프론트 지침 파일로 안내 |
| `backend/docs/AGENTS.md` | 267 | 백엔드 실행 지침 + Part III·IV |
| `frontend/docs/AGENTS.md` | 79 | 프론트 실행 지침 + Part V |
| `backend/docs/CLAUDE.md` · `frontend/docs/CLAUDE.md` | — | `../../CLAUDE.md` 심볼릭 링크 |

- **도메인 가드레일을 새로 만들었다.** 기획 문서의 법적·안전성 원칙을 코드 규칙으로 옮긴 것으로, 다른 Part와 부딪히면 이 규칙이 우선한다.
  - 전문의약품 제외, '안전상비의약품'과 상비약 카테고리 용어 구분, 건강기능식품과 기능성 표시식품 구분
  - 성분 매칭은 LLM이 아니라 허가정보 필드 비교로만 한다
  - '대체 가능' · '효과가 같다' 문구 금지, 증상·질병명 기반 추천 금지, 건기식 기능성 문구는 식약처 인정 문구 그대로
  - 최종 제품 확인은 OCR 함량 판독 또는 바코드, '카메라에 안 보임' ≠ '재고 없음'
- 규칙 기반 매칭을 고집하는 근거도 문서에 적었다 — 기획 검토 때 GPT가 타이레놀정 500mg 대안으로 든 2개 제품이 실제로는 650mg 서방정 · 160mg 어린이용이었다.
- 기획 원문은 claude.ai 문서라 Codex가 읽을 수 없어, 팀 서버에 사본(380줄)을 두고 개요에서 그 위치를 가리키게 했다. 사업 내용이 있어 저장소에는 올리지 않는다.

### 6. `.gitignore` 3종 — 111줄

| 파일 | 줄수 | 주요 항목 |
|---|---|---|
| `.gitignore` | 28 | `.env*`(`.env.example` 제외), OS · 에디터 파일, `docker-compose.override.yml`, `.claude/settings.local.json` |
| `backend/.gitignore` | 42 | `__pycache__`, `.venv`, pytest · mypy · ruff 캐시, sqlite, `uploads/` |
| `frontend/.gitignore` | 41 | `node_modules`, `.next`, `.vercel`, `*.tsbuildinfo`, `next-env.d.ts` |

- `git status`로 `.env` · `backend/.env` · `frontend/.env.local`이 추적 대상에서 빠진 것을 확인했다.

### 7. 개발 일지 자동화

- `scripts/jekyll-devlog.sh` — 매일 23:50 crontab으로 당일 개발 내용을 이 문서에 기록하고, 블로그 저장소 `dev.lupeko.com/jekyll.md`로 복사한다. 다른 프로젝트에서 쓰던 스크립트와 같은 구조다.
- 블로그 저장소는 공개라서, 복사 전에 공개하면 안 되는 내용(다른 프로젝트·서버 구성·계정·내부 주소·비밀값)이 남아 있는지 검사한다. 걸리면 그 줄을 일반적인 말로 고쳐 쓰게 한 뒤 다시 검사하고, 그래도 남으면 복사하지 않는다.

### 8. 다음 작업

- [ ] `backend/main.py` 기본 틀 — FastAPI 앱, CORS, `DOCS_ENABLED` 처리, `core/matrix` Secret · DB 매니저
- [ ] Alembic 초기화 → Dockerfile CMD에 `alembic upgrade head` 추가
- [ ] `docker compose up -d db`로 `lupeko-db` 기동 · `vector` 확장 확인
- [ ] 첫 `br-lupeko` 생성 후 호스트 방화벽에 브리지 격리 규칙 추가
- [ ] 프론트엔드 Next.js 프로젝트 생성 (`next dev -p 3500`)
- [ ] 식약처 의약품 제품 허가정보 API 활용 신청, 식품안전나라 건기식 API 인증키 발급
- [ ] `backend/docs/backend_ver_log.md` · `frontend/docs/frontend_ver_log.md` · `backend/docs/erd.md` 개설
- [ ] 비전 인식 실행 형태(웹 · 네이티브) 결정

---

## 한눈에 보는 마일스톤

| 일자 | 내용 |
|---|---|
| 2026-12-09 | 저장소 초기화 — 포트(3500/8500/5442) · compose `lupeko`(db·api·cloudflared) · Python 3.12 · 지침 문서 1,160줄 + 도메인 가드레일 · 도메인 lupeko.com |
