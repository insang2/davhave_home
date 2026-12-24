=== ch01-web-history-and-html5
## 실습

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>첫 문서</title>
</head>
<body>
  <h1>안녕하세요</h1>
</body>
</html>
```

파일로 저장해 브라우저에서 연 뒤 개발자 도구의 Elements 탭을 확인하세요.

## 확인 문제

1. `<!DOCTYPE html>`의 역할은?

   <details><summary>정답 보기</summary>브라우저가 표준 모드로 렌더링하게 합니다.</details>
2. HTTP와 HTML의 차이는?

   <details><summary>정답 보기</summary>HTTP는 전송 규약, HTML은 문서 마크업 언어입니다.</details>

=== ch01-웹-개발의-기초
## 실습

```javascript
const url = new URL("https://davhave.com:443/education?cat=web#top");
console.log(url.protocol, url.hostname, url.pathname);
console.log(url.searchParams.get("cat"), url.hash);
```

브라우저 콘솔에서 실행하고 Network 탭의 상태 코드를 함께 확인하세요.

## 확인 문제

1. DNS의 역할은?

   <details><summary>정답 보기</summary>도메인 이름을 IP 주소로 바꿉니다.</details>
2. 404와 500의 차이는?

   <details><summary>정답 보기</summary>404는 자원 없음, 500은 서버 내부 오류입니다.</details>

=== ch02-html5-basics
## 실습

```html
<article>
  <h2>제목</h2>
  <p><strong>중요</strong>한 내용과 <em>강조</em></p>
  <ul>
    <li>항목</li>
  </ul>
</article>
```

제목 단계를 h2→h3 순서로 추가해 문서 개요를 만드세요.

## 확인 문제

1. 블록 요소와 인라인 요소의 차이는?

   <details><summary>정답 보기</summary>블록은 새 줄을 차지하고 인라인은 글 흐름 안에 놓입니다.</details>
2. `<strong>`과 `<b>`의 차이는?

   <details><summary>정답 보기</summary>strong은 중요하다는 의미가 있습니다.</details>

=== ch02-html5-구조와-의미
## 실습

```html
<header><nav><a href="/">홈</a></nav></header>
<main>
  <article>
    <h1>글 제목</h1>
    <section><h2>첫 절</h2><p>본문</p></section>
  </article>
  <aside>관련 글</aside>
</main>
<footer>© 2026</footer>
```

`div`만 쓴 페이지를 시맨틱 태그로 바꿔 보세요.

## 확인 문제

1. `main`은 페이지에 몇 개 보이게 두나요?

   <details><summary>정답 보기</summary>하나입니다.</details>
2. 시맨틱 태그의 이점은?

   <details><summary>정답 보기</summary>접근성 도구와 검색엔진이 구조를 이해합니다.</details>

=== ch03-links-and-multimedia
## 실습

```html
<a href="https://example.com" target="_blank" rel="noopener">새 탭</a>
<img src="cat.jpg" alt="창가에 앉은 고양이" width="640" height="480" loading="lazy">
<video controls width="640">
  <source src="intro.mp4" type="video/mp4">
</video>
```

`src`를 잘못 적고 `alt`가 어떻게 보이는지 확인하세요.

## 확인 문제

1. `width`/`height`를 적는 이유는?

   <details><summary>정답 보기</summary>로딩 중 레이아웃 밀림을 줄입니다.</details>
2. 장식용 이미지의 alt는?

   <details><summary>정답 보기</summary>빈 문자열 `alt=""`입니다.</details>

=== ch03-폼과-입력-요소
## 실습

```html
<form action="/signup" method="post">
  <label for="email">이메일</label>
  <input id="email" name="email" type="email" required>
  <label for="age">나이</label>
  <input id="age" name="age" type="number" min="14">
  <button type="submit">가입</button>
</form>
```

빈 값과 잘못된 이메일로 제출해 브라우저 검증 메시지를 확인하세요.

## 확인 문제

1. `name` 속성이 없으면?

   <details><summary>정답 보기</summary>그 값은 서버로 전송되지 않습니다.</details>
2. 클라이언트 검증만으로 충분한가요?

   <details><summary>정답 보기</summary>아니요. 서버에서도 검증해야 합니다.</details>

=== ch04-css3-basics
## 실습

```html
<style>
  p { color: black; }
  .note { color: blue; }
  #main .note { color: green; }
</style>
<div id="main"><p class="note">어떤 색일까요?</p></div>
```

색을 예측한 뒤 개발자 도구에서 취소선 처리된 규칙을 확인하세요.

## 확인 문제

1. 우선순위가 가장 높은 선택자는?

   <details><summary>정답 보기</summary>ID가 포함된 `#main .note`입니다.</details>
2. 박스 모델의 구성은?

   <details><summary>정답 보기</summary>content, padding, border, margin입니다.</details>

=== ch04-css3-스타일링
## 실습

```html
<style>
  *, *::before, *::after { box-sizing: border-box; }
  .card { width: 300px; padding: 24px; border: 1px solid #ddd; border-radius: 12px; transition: transform .2s; }
  .card:hover { transform: translateY(-4px); }
</style>
<div class="card">카드</div>
```

`box-sizing`을 지우고 실제 너비를 비교하세요.

## 확인 문제

1. `border-box`의 width에 포함되는 것은?

   <details><summary>정답 보기</summary>content, padding, border입니다.</details>
2. `rem`의 기준은?

   <details><summary>정답 보기</summary>루트 요소의 글꼴 크기입니다.</details>

=== ch05-css3-layout-and-advanced
## 실습

```html
<style>
  .row { display: flex; gap: 12px; }
  .row > * { flex: 1; min-width: 0; background: #eee; padding: 12px; }
  @media (max-width: 600px) { .row { flex-direction: column; } }
</style>
<div class="row"><div>A</div><div>B</div><div>C</div></div>
```

창 너비를 줄여 배치가 바뀌는 지점을 확인하세요.

## 확인 문제

1. `flex: 1`의 뜻은?

   <details><summary>정답 보기</summary>남는 공간을 같은 비율로 나눠 가집니다.</details>
2. `position: sticky`는?

   <details><summary>정답 보기</summary>지정 위치에 닿으면 고정되는 배치입니다.</details>

=== ch05-flexbox-레이아웃
## 실습

```html
<style>
  nav { display: flex; align-items: center; justify-content: space-between; height: 56px; }
  nav ul { display: flex; gap: 16px; list-style: none; }
</style>
<nav><strong>로고</strong><ul><li>소개</li><li>문의</li></ul></nav>
```

`justify-content` 값을 `center`, `space-around`로 바꿔 비교하세요.

## 확인 문제

1. 주축을 바꾸는 속성은?

   <details><summary>정답 보기</summary>`flex-direction`입니다.</details>
2. `align-items`는 어느 축을 정렬하나요?

   <details><summary>정답 보기</summary>교차축입니다.</details>

=== ch06-css-grid
## 실습

```html
<style>
  .grid { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }
  .grid div { background: #eee; padding: 24px; }
</style>
<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>
```

`auto-fit`을 `auto-fill`로 바꾸고 항목이 1개일 때를 비교하세요.

## 확인 문제

1. `1fr`의 의미는?

   <details><summary>정답 보기</summary>남는 공간의 한 몫입니다.</details>
2. Grid와 Flexbox의 구분은?

   <details><summary>정답 보기</summary>Grid는 2차원, Flexbox는 1차원 배치에 적합합니다.</details>

=== ch06-forms-and-inputs
## 실습

```html
<fieldset>
  <legend>알림 방식</legend>
  <label><input type="radio" name="noti" value="mail" checked> 메일</label>
  <label><input type="radio" name="noti" value="sms"> 문자</label>
</fieldset>
<input list="langs" aria-label="언어">
<datalist id="langs"><option value="Python"><option value="Java"></datalist>
```

라디오의 `name`을 서로 다르게 바꾸면 어떻게 되는지 확인하세요.

## 확인 문제

1. radio와 checkbox의 차이는?

   <details><summary>정답 보기</summary>radio는 그룹에서 하나, checkbox는 여러 개를 고릅니다.</details>
2. `label`을 쓰는 이유는?

   <details><summary>정답 보기</summary>클릭 영역이 넓어지고 화면 낭독기가 이름을 읽습니다.</details>

=== ch07-javascript-기초
## 실습

```javascript
const scores = [90, 72, 85];
const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
const passed = scores.filter(s => s >= 80);
console.log(avg.toFixed(1), passed, 0.1 + 0.2 === 0.3, "1" == 1, "1" === 1);
```

출력을 먼저 예측한 뒤 실행하세요.

## 확인 문제

1. `let`과 `const`의 차이는?

   <details><summary>정답 보기</summary>const는 재할당할 수 없습니다.</details>
2. `==`와 `===`의 차이는?

   <details><summary>정답 보기</summary>===는 형 변환 없이 비교합니다.</details>

=== ch07-website-layout-practice
## 실습

```html
<style>
  body { margin: 0; display: grid; min-height: 100dvh; grid-template-rows: auto 1fr auto; }
  main { display: grid; grid-template-columns: 220px 1fr; gap: 16px; }
  @media (max-width: 640px) { main { grid-template-columns: 1fr; } }
</style>
<header>머리말</header>
<main><aside>메뉴</aside><section>본문</section></main>
<footer>바닥글</footer>
```

본문이 짧아도 바닥글이 화면 아래에 있는지 확인하세요.

## 확인 문제

1. `1fr` 행의 역할은?

   <details><summary>정답 보기</summary>남는 높이를 본문이 차지합니다.</details>
2. 모바일 우선 방식이란?

   <details><summary>정답 보기</summary>작은 화면을 기본으로 두고 `min-width`로 확장합니다.</details>

=== ch08-dom-조작
## 실습

```html
<ul id="list"></ul>
<button id="add">추가</button>
<script>
  const list = document.querySelector("#list");
  let n = 0;
  document.querySelector("#add").addEventListener("click", () => {
    const li = document.createElement("li");
    li.textContent = `항목 ${++n}`;
    list.append(li);
  });
  list.addEventListener("click", e => e.target.closest("li")?.remove());
</script>
```

추가한 항목을 클릭해 삭제되는지 확인하세요(이벤트 위임).

## 확인 문제

1. `textContent`가 `innerHTML`보다 안전한 이유는?

   <details><summary>정답 보기</summary>문자열이 HTML로 해석되지 않습니다.</details>
2. 이벤트 위임의 장점은?

   <details><summary>정답 보기</summary>리스너 하나로 나중에 추가된 요소까지 처리합니다.</details>

=== ch08-javascript-fundamentals
## 실습

```javascript
const user = { name: "하늘", tags: ["js", "css"] };
const { name, tags } = user;
console.log(`${name}: ${tags.join(", ")}`);
console.log(typeof null, typeof [], Array.isArray([]));
```

객체에 속성을 추가하고 `Object.entries`로 순회하세요.

## 확인 문제

1. `typeof null`의 결과는?

   <details><summary>정답 보기</summary>"object"입니다(언어의 오래된 결함).</details>
2. falsy 값의 예는?

   <details><summary>정답 보기</summary>false, 0, "", null, undefined, NaN입니다.</details>

=== ch09-html5-api
## 실습

```javascript
localStorage.setItem("prefs", JSON.stringify({ theme: "light" }));
const prefs = JSON.parse(localStorage.getItem("prefs") ?? "{}");
console.log(prefs.theme);
```

새로고침 후에도 값이 남는지 확인하고 `sessionStorage`와 비교하세요.

## 확인 문제

1. localStorage에 토큰을 두면 위험한 이유는?

   <details><summary>정답 보기</summary>XSS가 발생하면 스크립트가 읽을 수 있습니다.</details>
2. 저장 가능한 값의 형식은?

   <details><summary>정답 보기</summary>문자열입니다.</details>

=== ch09-javascript-functions-and-objects
## 실습

```javascript
function makeCounter() {
  let n = 0;
  return () => ++n;
}
const next = makeCounter();
console.log(next(), next());
const obj = { v: 1, get() { return this.v; } };
console.log(obj.get());
```

`const g = obj.get; g()`가 실패하는 이유를 설명하세요.

## 확인 문제

1. 클로저란?

   <details><summary>정답 보기</summary>함수가 선언된 환경의 변수를 계속 참조하는 것입니다.</details>
2. 화살표 함수의 this는?

   <details><summary>정답 보기</summary>바깥 스코프의 this를 그대로 씁니다.</details>

=== ch10-dom-and-html-document
## 실습

```html
<p class="msg">처음</p>
<script>
  const p = document.querySelector(".msg");
  p.textContent = "바뀜";
  p.classList.add("active");
  p.dataset.count = "1";
  console.log(p.outerHTML, p.parentElement.tagName);
</script>
```

`querySelectorAll`로 여러 요소를 한 번에 바꿔 보세요.

## 확인 문제

1. DOM이란?

   <details><summary>정답 보기</summary>문서를 객체 트리로 표현한 인터페이스입니다.</details>
2. `defer` 스크립트의 실행 시점은?

   <details><summary>정답 보기</summary>HTML 파싱이 끝난 뒤입니다.</details>

=== ch10-웹-성능과-seo
## 실습

```html
<head>
  <title>페이지 고유 제목</title>
  <meta name="description" content="이 페이지를 한두 문장으로 설명">
  <link rel="canonical" href="https://example.com/page">
  <script src="app.js" defer></script>
</head>
```

Lighthouse를 실행해 LCP·CLS·INP 관련 항목을 확인하세요.

## 확인 문제

1. Core Web Vitals 세 지표는?

   <details><summary>정답 보기</summary>LCP, INP, CLS입니다.</details>
2. 해시 주소(`/#about`)가 SEO에 불리한 이유는?

   <details><summary>정답 보기</summary>검색엔진이 별도 페이지로 보지 않습니다.</details>

=== ch11-events-and-dynamic-web
## 실습

```html
<form id="f"><input name="q" aria-label="검색어"><button>검색</button></form>
<output id="o"></output>
<script>
  f.addEventListener("submit", e => {
    e.preventDefault();
    o.textContent = new FormData(f).get("q");
  });
</script>
```

입력할 때마다 반응하도록 `input` 이벤트와 디바운스를 적용하세요.

## 확인 문제

1. `preventDefault`의 역할은?

   <details><summary>정답 보기</summary>기본 동작(여기서는 페이지 이동)을 막습니다.</details>
2. 버블링이란?

   <details><summary>정답 보기</summary>이벤트가 대상에서 부모 방향으로 전달되는 것입니다.</details>

=== ch12-html5-apis-geolocation-drag
## 실습

```javascript
navigator.geolocation.getCurrentPosition(
  p => console.log(p.coords.latitude, p.coords.longitude),
  e => console.log("실패:", e.message),
  { timeout: 5000 }
);
```

권한을 거부했을 때 사용자에게 보여줄 안내를 작성하세요.

## 확인 문제

1. 위치 API를 쓰려면?

   <details><summary>정답 보기</summary>HTTPS(또는 localhost)와 사용자 허용이 필요합니다.</details>
2. 드롭을 허용하려면?

   <details><summary>정답 보기</summary>`dragover`에서 `preventDefault`를 호출합니다.</details>

=== ch13-web-storage-media-apis
## 실습

```html
<video id="v" src="intro.mp4" width="480"></video>
<button id="b">재생/정지</button>
<script>
  b.onclick = () => v.paused ? v.play() : v.pause();
  v.ontimeupdate = () => localStorage.setItem("pos", v.currentTime);
  v.onloadedmetadata = () => v.currentTime = Number(localStorage.getItem("pos") || 0);
</script>
```

새로고침 후 이어서 재생되는지 확인하세요.

## 확인 문제

1. 자동 재생이 막히는 경우는?

   <details><summary>정답 보기</summary>대부분 소리가 있는 자동 재생이 제한됩니다.</details>
2. 대용량 데이터에 맞는 저장소는?

   <details><summary>정답 보기</summary>IndexedDB입니다.</details>

=== ch14-responsive-mobile-web
## 실습

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  h1 { font-size: clamp(24px, 5vw, 48px); }
  img { max-width: 100%; height: auto; }
  button { min-height: 44px; }
</style>
<h1>반응형 제목</h1>
```

개발자 도구의 기기 모드에서 360px 폭으로 확인하세요.

## 확인 문제

1. viewport 메타가 없으면?

   <details><summary>정답 보기</summary>모바일에서 데스크톱 폭으로 축소해 보여줍니다.</details>
2. `clamp`의 세 값은?

   <details><summary>정답 보기</summary>최소, 선호, 최대입니다.</details>
