Codex 실전 가이드 7편에서는 **자동화 AI 코드 리뷰**, **Git Diff & 롤백 안전성**, **GitHub Actions `codex exec` 고정**, **자동화 PR Description**, 그리고 **배포 후 검증 루프**를 다룹니다.

---

## 1. AI 코드 리뷰를 팀 흐름에 붙이는 법 (Automated PR Review)

GitHub Actions 또는 CI 파이프라인에서 PR(Pull Request)이 생성될 때 Codex가 변경사항을 자동으로 스캔하고 리뷰 댓글을 다는 체계입니다.

### GitHub Actions CI `codex exec` 리뷰 워크플로우 예시
```yaml
name: AI Code Review Pipeline
on:
  pull_request:
    types: [opened, synchronize]

jobs:
  review:
    # 포크에서 온 PR에는 시크릿이 전달되지 않으므로 같은 저장소의 PR만 실행
    if: github.event.pull_request.head.repo.full_name == github.repository
    runs-on: ubuntu-latest
    permissions:
      contents: read
    outputs:
      message: ${{ steps.codex.outputs.final-message }}
    steps:
      - uses: actions/checkout@v5
        with:
          fetch-depth: 0
          persist-credentials: false
      - name: Run Codex Review
        id: codex
        uses: openai/codex-action@v1
        with:
          openai-api-key: ${{ secrets.OPENAI_API_KEY }}
          sandbox: read-only
          prompt: |
            Review the changes in `git diff ${{ github.event.pull_request.base.sha }}...HEAD`
            for security vulnerabilities and style violations.
            Reply with review comments in Markdown.

  comment:
    needs: review
    if: needs.review.outputs.message != ''
    runs-on: ubuntu-latest
    permissions:
      pull-requests: write
    steps:
      - name: Post PR Comment
        env:
          GH_TOKEN: ${{ github.token }}
          BODY: ${{ needs.review.outputs.message }}
          PR: ${{ github.event.pull_request.number }}
        run: printf '%s' "$BODY" | gh pr comment "$PR" --repo "$GITHUB_REPOSITORY" --body-file -
```

로컬에서 같은 검토를 해 볼 때는 `codex exec "지시문"`처럼 프롬프트를 인자로 넘깁니다. `codex exec`의 `-p`는 프롬프트가 아니라 `--profile`(설정 프로필 선택) 옵션입니다.

---

## 2. 코드 차이를 읽고 되돌릴 길까지 남기는 법 (Git Diff & Rollback Safety)

AI가 코드를 생성하고 커밋하기 전 **`git diff` 샌드박싱**을 거치고, 항상 비상 상황에 되돌릴 수 있는 **Safety Checkout Point**를 남깁니다.

- **Safe Branching**: `feature/codex-refactor` 전용 브랜치에서만 작업 수행
- **Atomic Commits**: 한 커밋당 하나의 논리적 단위만 커밋하여 개별 롤백 용이성 확보
- **Safety Tagging**: 대규모 작업 전 `git tag pre-codex-backup` 태그 지정

---

## 3. PR 설명부터 릴리즈 준비까지 놓치지 않는 법

PR 작성 시 변경사항 요약, 테스트 통과 결과, 영향받는 엔드포인트를 Codex가 자동으로 요약하여 작성하도록 스크립팅합니다.

---

## 4. 배포 뒤에 반드시 닫아야 할 확인 루프 (Post-Deployment Verification)

배포(Deployment) 완료 후 시스템이 정상 작동하는지 런타임 헬스 체크를 수행하는 **Post-Deploy Verification Loop**입니다.

- **HTTP 200 OK Check**: 핵심 엔드포인트 헬스 체크
- **Error Log Monitoring**: Cloudflare Tail Logs 또는 Datadog 에러율 감시
- **Sanity E2E Test**: 핵심 유저 플로우(로그인, 조회) 자동 구동

---

## 적용 과제

최근 변경분을 AI에게 리뷰시키고 지적을 직접 재현해 판정하세요.

## 확인 문제

1. AI 리뷰 결과는?

   <details><summary>정답 보기</summary>후보이며 확인이 필요합니다.</details>
2. 리뷰에서 우선순위는?

   <details><summary>정답 보기</summary>정확성과 보안 문제입니다.</details>
