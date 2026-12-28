## Gemini Pro·Flash 계열과 현행 모델

Gemini 1.5 Pro·Flash는 대용량 컨텍스트를 알린 이전 세대 모델입니다. 새 프로젝트에서는 현행 모델을 사용합니다. 아래는 2026년 12월 공식 문서 기준이며, 모델 목록은 자주 바뀝니다.

비디오, 오디오, PDF, 소스코드를 한 번의 요청에 함께 넣고 질문할 수 있습니다. 넣을 수 있는 분량은 모델의 토큰 한도에 따라 정해집니다.

---

## 현행 모델 비교

| 모델 ID | 컨텍스트 | 추천 유즈케이스 |
| :--- | :--- | :--- |
| `gemini-4-carbon` | 1M 토큰 | 깊은 추론, 복잡한 코딩, 시스템 설계 |
| `gemini-4-neon` | 1M 토큰 | 복잡한 작업을 더 빠르게 처리 |
| `gemini-helium` | 1M 토큰 | 대량 처리, 챗봇, 요약 |

```python
# pip install google-genai  (환경변수 GEMINI_API_KEY 필요)
from google import genai

client = genai.Client()
response = client.models.generate_content(
    model="gemini-helium",
    contents="컨텍스트 윈도우를 두 문장으로 설명해 줘.",
)
print(response.text)
```

---

## 💡 핵심 Gemini AI 용어 사전 (Glossary)

- **Gemini (제미나이)**: Google DeepMind 팀이 개발한 멀티모달 텍스트, 코드, 이미지, 오디오 융합 거대 언어 모델 family.
- **Context Window (문맥 윈도우)**: AI 모델이 단일 요청(Prompt)에서 한 번에 기억하고 처리할 수 있는 최대 토큰 입력량.
- **Multimodal (멀티모달)**: 텍스트뿐만 아니라 이미지, 비디오, 음성, PDF 파일 등 다양한 형태의 입력을 동시에 파싱하고 추론하는 인공지능 능력.

---

## Gemini 체크리스트

- [ ] 입력 분량과 품질·속도·비용에 맞는 현행 모델을 선택했는가?
- [ ] Google AI Studio API Key 발급 및 보안 환경 변수가 수립되었는가?

---

## 적용 과제

긴 문서 작업에서 전체 입력과 검색 후 입력의 장단점을 비교하세요. 최신 모델 목록은 공식 문서에서 확인합니다.

## 확인 문제

1. 긴 컨텍스트의 비용은?

   <details><summary>정답 보기</summary>토큰이 늘어 비용과 지연이 커집니다.</details>
2. 모델 선택 기준은?

   <details><summary>정답 보기</summary>품질, 속도, 비용입니다.</details>
