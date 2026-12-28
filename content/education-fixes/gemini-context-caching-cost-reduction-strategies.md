## Context Caching이란 무엇인가?

동일한 500,000 토큰 분량의 사내 매뉴얼이나 소스코드를 대상으로 반복 질문을 던질 때, 질문마다 50만 토큰의 프롬프트 비용을 내는 것은 비효율적입니다.

Gemini의 **Context Caching**을 사용하면 반복되는 입력 토큰을 캐시해 할인된 단가로 처리할 수 있습니다. 캐시된 토큰도 무료는 아니며, 직접 만드는 명시적 캐시에는 보관 시간만큼 저장 요금이 붙습니다.

캐싱에는 두 가지가 있습니다. **암시적 캐싱**은 앞부분이 같은 요청에 자동으로 적용됩니다. **명시적 캐싱**은 TTL을 정해 직접 만드는 방식(베타)으로, Gemini 4 모델은 지원하지 않습니다. 아래 예시는 `gemini-3.8-flash`를 씁니다.

---

## Python Context Caching 구현 예시

```python
# pip install google-genai  (환경변수 GEMINI_API_KEY 필요)
from google import genai
from google.genai import types

# 명시적 캐싱은 v1beta API로 호출합니다
client = genai.Client(http_options={"api_version": "v1beta"})
MODEL = "gemini-3.8-flash"

# 1. 텍스트 파일 업로드 (zip 대신, 필요한 소스를 하나의 텍스트로 합친 파일)
large_file = client.files.upload(file="codebase.txt")

# 2. 캐시 생성 (1시간 유효)
cache = client.caches.create(
    model=MODEL,
    config=types.CreateCachedContentConfig(
        display_name="codebase_cache",
        contents=[large_file],
        ttl="3600s",
    ),
)

# 3. 캐시를 지정해 질문
response = client.models.generate_content(
    model=MODEL,
    contents="이 코드베이스에서 인증 로직 흐름을 설명해줘.",
    config=types.GenerateContentConfig(cached_content=cache.name),
)
print(response.text)
print(response.usage_metadata.cached_content_token_count)  # 캐시된 토큰 수 확인

# 4. 다 쓴 캐시는 삭제
client.caches.delete(name=cache.name)
```

---

## 💡 핵심 Gemini AI 용어 사전 (Glossary)

- **Context Caching (문맥 캐싱)**: 자주 재사용되는 대용량 토큰 데이터(코드, PDF, 비디오)를 Gemini 메모리에 저장해두고 재활용하여 비용과 지연시간을 획기적으로 낮추는 기능.
- **TTL (Time To Live)**: 캐시된 데이터가 메모리에 유지되는 유효 수명 시간 (예: 1시간, 24시간).
- **Cached Input Tokens**: 일반 입력 토큰보다 할인된 단가로 과금되는 캐시 토큰. 할인율은 모델별 가격표에서 확인합니다.

---

## Context Caching 체크리스트

- [ ] 모델별 최소 캐싱 토큰 수를 충족하는가?
- [ ] 캐시의 TTL 유효시간이 작업 시간과 부합하게 설정되었는가?

---

## 적용 과제

반복해서 보내는 긴 자료를 식별하고 캐싱 대상으로 적으세요.

## 확인 문제

1. 캐싱이 유리한 경우는?

   <details><summary>정답 보기</summary>같은 긴 입력을 여러 번 쓸 때입니다.</details>
2. 함께 확인할 것은?

   <details><summary>정답 보기</summary>캐시 저장 비용과 만료 시간입니다.</details>
