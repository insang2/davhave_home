## 스트리밍(Streaming) 답변의 필연성

대용량 추론이나 장문의 코드를 응답받을 때, 전체 답변 생성이 완료될 때까지 10초 이상 기다리게 하면 유저는 답답함을 느끼고 이탈합니다.

`generate_content_stream(...)` 메서드를 사용하면 AI가 첫 조각을 생성하는 즉시 타자기(Typewriter) 효과처럼 실시간으로 결과를 화면에 출력할 수 있습니다.

---

## Python 실시간 스트리밍 구현 코드

```python
# pip install google-genai  (환경변수 GEMINI_API_KEY 필요)
from google import genai

client = genai.Client()
prompt = "파이썬으로 구현하는 비동기 웹 크롤러 작성법을 단계별로 상술해줘."

# 스트리밍 호출
response = client.models.generate_content_stream(
    model="gemini-helium",
    contents=prompt,
)

# 텍스트 덩어리(Chunk)가 생성되는 즉시 화면 출력
for chunk in response:
    if chunk.text:
        print(chunk.text, end="", flush=True)
```

---

## 💡 핵심 Gemini AI 용어 사전 (Glossary)

- **Streaming (스트리밍)**: AI 모델의 전체 생성이 끝나기를 기다리지 않고, 부분 결과 조각(Chunk)이 나오는 즉시 실시간으로 클라이언트에 전달하는 렌더링 기법.
- **Chunk (데이터 조각)**: 스트리밍 과정에서 끊김 없이 연쇄적으로 전송되는 텍스트 및 데이터 토큰 덩어리.
- **Typewriter Effect**: 텍스트가 마치 타자기를 치듯 한 글자씩 실시간으로 화면에 찍히는 시각적 반응형 UX 효과.

---

## 스트리밍 체크리스트

- [ ] 백엔드 응답 API에 `Server-Sent Events(SSE)` 또는 스트리밍 메서드가 적용되었는가?
- [ ] 네트워크 스트리밍 도중 커넥션 끊김 예외처리가 수립되었는가?

---

## 적용 과제

스트리밍 응답을 조각 단위로 출력하는 흐름을 의사코드로 쓰세요.

## 확인 문제

1. 스트리밍의 장점은?

   <details><summary>정답 보기</summary>첫 응답을 빨리 보여 줍니다.</details>
2. 중간에 끊기면?

   <details><summary>정답 보기</summary>부분 결과를 표시하고 재시도를 처리합니다.</details>
