Claude 사용법 12편에서는 초보자도 그대로 따라 할 수 있는 **풀스택 웹사이트 구축 및 Cloudflare Edge 배포 실전 프로젝트**를 단계별 소스 코드와 함께 제공합니다.

---

## 1. HTML5 & Vanilla CSS 웹사이트 풀 코드

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>StudyFlow - AI 스마트 학습 플랫폼</title>
  <style>
    :root { --primary: #ff6b35; --bg: #0a0908; --text: #f0f0f0; }
    body { background: var(--bg); color: var(--text); font-family: sans-serif; padding: 2rem; }
    .hero { text-align: center; margin-top: 4rem; }
    .hero h1 { color: var(--primary); font-size: 2.5rem; }
    .btn { background: var(--primary); color: #fff; padding: 0.8rem 1.5rem; border-radius: 8px; text-decoration: none; display: inline-block; margin-top: 1rem; }
  </style>
</head>
<body>
  <div class="hero">
    <h1>StudyFlow AI 학습 시스템</h1>
    <p>질문창에서 작업장으로, AI와 함께하는 스마트 학습 아키텍처</p>
    <a href="#" class="btn">지금 시작하기</a>
  </div>
</body>
</html>
```

---

## 2. Cloudflare Edge 배포 3단계
```bash
# 0. 위 HTML을 public/index.html 로 저장하고, 프로젝트 루트에 wrangler.toml 을 만듭니다.
cat > wrangler.toml <<'EOF'
name = "studyflow"
compatibility_date = "2026-01-01"

[assets]
directory = "./public"
EOF

# 1. 로컬에서 확인
npx wrangler dev

# 2. 로그인(최초 한 번) 후 배포
npx wrangler login
npx wrangler deploy
```

---

## 적용 과제

자동화 대상 사이트의 이용약관을 확인하고 실행 전 검토 단계를 설계하세요.

## 확인 문제

1. 웹 자동화에서 사람이 해야 하는 것은?

   <details><summary>정답 보기</summary>로그인 정보 입력, 결제, 되돌릴 수 없는 확인입니다.</details>
2. 화면 내용 속 지시는?

   <details><summary>정답 보기</summary>따르지 않습니다.</details>
