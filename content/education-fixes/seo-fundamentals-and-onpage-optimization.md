## 검색엔진 최적화(SEO)란 무엇인가?

검색엔진 최적화(Search Engine Optimization, SEO)는 구글, 네이버, 빙 등의 검색엔진 검색 결과 상단에 내 웹페이지가 무료(Organic)로 노출되도록 웹사이트 구조와 콘텐츠를 최적화하는 전략입니다.

광고비를 지출하는 검색광고(SA)와 달리, SEO로 검색 결과에 노출된 웹페이지는 광고비 없이도 유기적 트래픽을 얻을 수 있습니다. 다만 순위와 유입은 검색엔진, 경쟁 상황, 콘텐츠 최신성에 따라 달라집니다.

---

## 필수 On-Page SEO 4대 요소

### 1. Title 태그 (제목 태그)
검색 결과 클릭률(CTR)에 직결되는 가장 중요한 요소입니다. 50~60자 이내로 핵심 키워드를 전면에 배치합니다.

```html
<title>디지털 마케팅 입문 &amp; SEO 최적화 완벽 가이드 | DAVHAVE</title>
```

### 2. Meta Description (메타 설명)
검색 결과 스니펫에 노출되는 요약문입니다. 130~150자 이내로 클릭을 유도하는 액션 문구를 작성합니다.

```html
<meta name="description" content="SEO의 기본 원리와 Title, Meta Description, H1 헤딩 태그 설정법을 초보자 눈높이에서 가장 정밀하게 설명합니다." />
```

### 3. H1, H2, H3 헤딩 구조
페이지당 오직 **하나의 `<h1>` 태그**만을 사용하고, 논리적인 계층 구조로 배치합니다.

```html
<!-- 헤딩 계층 구조 모범 사례: 페이지당 H1은 오직 1개 -->
[H1] SEO 최적화 마스터 가이드 (페이지 메인 주제)
 ├── [H2] 1. On-Page SEO의 개념
 │    └── [H3] 1-1. Title 태그 작성법
 └── [H2] 2. Off-Page SEO 전략
```

### 4. Canonical URL (대표 URL)
중복 콘텐츠 이슈를 방지하기 위해 검색엔진에 정본 URL을 명시합니다.

```html
<link rel="canonical" href="https://davhave.com/education/marketing/seo-fundamentals-and-onpage-optimization" />
```

---

## 💡 핵심 마케팅 & SEO 용어 사전 (Glossary)

- **SEO (Search Engine Optimization)**: 검색엔진 최적화. 검색 결과 상단에 사이트를 노출시키는 마케팅 기법.
- **On-Page SEO (온페이지 SEO)**: 내 웹사이트 내부의 HTML 코드, 메타 태그, 헤딩 구조, 콘텐츠 퀄리티를 최적화하는 작업.
- **Off-Page SEO (오프페이지 SEO)**: 외부 사이트에서의 백링크(Backlink) 획득, SNS 공유 등 사이트 외부 신뢰도를 높이는 작업.
- **Canonical Tag (대표 URL 태그)**: 동일하거나 유사한 여러 URL 중에서 검색엔진에게 '이것이 진짜 대표 문서'임을 알려주는 HTML 태그.
- **CTR (Click-Through Rate)**: 클릭률. 검색 결과에 노출된 횟수 대비 실제 클릭하여 접속한 비율.

---

## SEO 점검 체크리스트

- [ ] 페이지당 `<h1>` 태그가 오직 1개만 존재하는가?
- [ ] Title 태그에 메인 키워드가 포함되었는가?
- [ ] Meta Description이 150자 이내로 영감 있게 작성되었는가?
- [ ] Canonical URL 태그가 제대로 연결되었는가?

---

## 적용 과제

페이지 하나의 title, h1, 설명, 내부 링크를 점검하세요.

## 확인 문제

1. title과 h1의 역할은?

   <details><summary>정답 보기</summary>검색 결과 제목과 본문 대표 제목입니다.</details>
2. robots.txt 차단은 색인 제거를 보장하나요?

   <details><summary>정답 보기</summary>아니요. noindex가 필요할 수 있습니다.</details>
