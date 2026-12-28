## 1. 시스템 최적화와 자동화 (Part 7~9)

### 팁 18: Headless 모드로 CI/CD 통합 (Ado #30)
상호작용 터미널 없이 GitHub Actions나 CI/CD 파이프라인 내에서 `claude -p "코드 자동 검수 및 문서화"` 명령어를 무인 자동 실행(Headless Mode)시킵니다.

### 팁 19: Docker 컨테이너로 위험 작업 샌드박스 격리 (ykdojo #21)
네트워크 통신이나 시스템 파일 수정이 수반되는 파괴적인 실험은 Docker 컨테이너 내부로 작업 공간을 격리해 영향 범위를 줄입니다. 마운트한 폴더의 파일은 실제로 바뀌고 네트워크도 기본적으로 열려 있으므로, 작업 전에 커밋하고 홈 디렉터리나 Docker 소켓은 마운트하지 않습니다.

```bash
# Claude Code가 들어 있는 이미지를 먼저 만듭니다 (node 기본 이미지에는 claude가 없습니다)
docker build -t claude-box - <<'EOF'
FROM node:22-slim
RUN apt-get update && apt-get install -y git ca-certificates && rm -rf /var/lib/apt/lists/*
RUN npm install -g @anthropic-ai/claude-code
USER node
WORKDIR /app
EOF

# 현재 프로젝트 폴더만 마운트해 실행 (ANTHROPIC_API_KEY 는 셸에 미리 설정)
docker run -it --rm -v "$PWD":/app -e ANTHROPIC_API_KEY claude-box claude
```

### 팁 20: Playwright MCP 기반 브라우저 웹 자동화 (Ado #22)
Playwright MCP를 연동하면 Claude Code가 실제 크롬 브라우저를 열고 클릭, 폼 입력, 스크린샷 캡처를 수행하며 E2E 웹 테스트를 자동으로 진행합니다.

---

## 2. 해커톤 우승자의 70가지 파워 팁 완벽 치트시트 (Part 11)

| 팁 번호 | 카테고리 | 핵심 팁 명칭 | 실행 스크립트 및 핵심 사용법 |
| :---: | :--- | :--- | :--- |
| **01** | 사고방식 | 큰 문제 정복 | 3~5개 소기능 단위 분해 후 단계별 집행 |
| **02** | 환경설정 | CLAUDE.md 배치 | 프로젝트 루트에 빌드/테스트 규칙 기술 |
| **03** | 명령어 | `/compact` 가동 | 작업 단락마다 대화록 요약 압축 수행 |
| **04** | 컨텍스트 | `/context` X-Ray | 메모리 탑재 파일 및 토큰 양 실시간 검사 |
| **05** | Git | Git Worktree | 병렬 브랜치 작업을 독립 디렉토리에 분리 |
| **06** | 확장 | MCP 서버 연동 | DB, GitHub, Figma 외부 툴 직접 조작 |
| **07** | 안전성 | Docker 샌드박스 | 파괴적 명령의 영향 범위를 컨테이너로 제한 |
| **08** | 자동화 | Headless CI/CD | `claude -p` 무인 배치 자동화 파이프라인 |

---

## 💡 핵심 Claude Code 용어 사전 (Glossary)

- **Headless Mode (무인 모드)**: 대화형 터미널 입력 없이 프롬프트를 인자로 전달해 CI/CD 파이프라인에서 무인으로 자동 실행하는 방식.
- **Sandbox (샌드박스)**: 외부 시스템에 영향을 주지 않도록 안전하게 격리된 실행 환경 (예: Docker 컨테이너).
- **Playwright**: 웹 브라우저 조작 및 E2E UI 테스트를 자동화해 주는 프레임워크.

---

## 70가지 팁 최종 마스터 체크리스트

- [ ] CI/CD 환경에 Headless 모드 무인 코드 검수가 도입되었는가?
- [ ] 위험 작업 시 Docker 샌드박스 격리가 이루어지고 있는가?
- [ ] 70가지 파워 팁을 바탕으로 나만의 개발 워크플로우가 완성되었는가?

---

## 적용 과제

저장 후 자동 포맷처럼 안전한 자동화 하나를 설정하세요.

## 확인 문제

1. 자동화의 첫 대상은?

   <details><summary>정답 보기</summary>반복되고 되돌릴 수 있는 작업입니다.</details>
2. 권한 확인을 모두 끄면?

   <details><summary>정답 보기</summary>의도치 않은 삭제나 유출 위험이 커집니다.</details>
