## 구조화 데이터(Structured Output)의 의의

AI 모델을 백엔드 파이프라인이나 서비스 코드에 연동할 때 가장 곤란한 순간은 AI가 텍스트 주석이나 마크다운 문구를 섞어서 답할 때입니다.

Gemini API는 `response_mime_type="application/json"` 옵션과 `response_schema`로 지정한 형식의 JSON을 받을 수 있습니다. 응답이 잘리거나 차단될 수 있고 값의 정확성까지 보장하지는 않으므로 코드에서 검증합니다.

---

## Python JSON Schema 강제 지정 예시

```python
# pip install google-genai pydantic  (환경변수 GEMINI_API_KEY 필요)
from google import genai
from google.genai import types
from pydantic import BaseModel

# 1. 반환 타입 데이터 규격 정의
class MarketingResult(BaseModel):
    campaign_title: str
    target_audience: str
    estimated_roas: float
    keywords: list[str]

# 2. JSON Schema 지정 호출
client = genai.Client()
response = client.models.generate_content(
    model="gemini-helium",
    contents="신규 모바일 앱 런칭을 위한 마케팅 기획안 구조를 생성해줘.",
    config=types.GenerateContentConfig(
        response_mime_type="application/json",
        response_schema=MarketingResult,
    ),
)

result = MarketingResult.model_validate_json(response.text)  # 형식 검증
print(result)
```

---

## 💡 핵심 Gemini AI 용어 사전 (Glossary)

- **Structured Output (구조화 출력)**: LLM이 자유로운 텍스트 대신 지정된 JSON schema 규격에 맞춘, 프로그램이 읽을 수 있는 데이터로 반환하는 기능.
- **JSON Schema**: JSON 데이터의 구조, 필수 키, 데이터 타입(String, Number, Array)을 명시하는 가이드라인 표준.
- **Pydantic**: 파이썬 타입 힌트로 데이터 구조를 정의하고 값을 검증하는 라이브러리.

---

## Structured Output 체크리스트

- [ ] `GenerateContentConfig` 안에 `response_mime_type="application/json"`이 명시되었는가?
- [ ] 파이썬 또는 자바스크립트 측에서 타입 검증 예외 처리가 마련되었는가?

---

## 적용 과제

열거형 필드를 가진 스키마를 만들어 분류 결과를 받아 보세요.

## 확인 문제

1. enum의 효과는?

   <details><summary>정답 보기</summary>값을 정해진 후보로 제한합니다.</details>
2. 그래도 필요한 것은?

   <details><summary>정답 보기</summary>애플리케이션의 검증입니다.</details>
