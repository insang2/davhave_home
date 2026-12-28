배운 모든 생성형 AI 기술, 바이브 코딩, 프론트엔드 UI 및 백엔드 데이터베이스를 결합하여 완벽한 **풀스택 AI 서비스를 제작하고 글로벌 클라우드에 라이브 배포**합니다.

---

## 1. 클라우드 배포 전문 용어 사전 (Glossary)

- **Cloudflare Workers / Pages**: 전 세계 300개 이상의 Edge 데이터센터 망에서 서버리스(Serverless)로 애플리케이션을 1초 만에 배포하는 글로벌 플랫폼입니다.
- **Streamlit**: 파이썬 코드 몇 줄만으로 AI 인터랙티브 웹 UI 화면을 자동으로 생성해주는 대표적 파이썬 전용 풀스택 프레임워크입니다.
- **Custom Domain & SSL**: `https://davhave.com` 처럼 나만의 커스텀 도메인을 연결하고 암호화 보안(HTTPS)을 적용하는 작업입니다.

---

## 2. Streamlit 파이썬 풀스택 AI 챗봇 완성 코드

```python
import streamlit as st
from openai import OpenAI

# 1. 페이지 타이틀 및 메타 레이아웃 설정
st.set_page_config(page_title="DAVHAVE AI 비서", page_icon="🤖", layout="centered")
st.title("🤖 DAVHAVE 스마트 풀스택 AI 비서")

# 2. 사이드바 API 키 입력
with st.sidebar:
    st.header("⚙️ 서비스 설정")
    user_api_key = st.text_input("OpenAI API Key", type="password")
    selected_model = st.selectbox("AI 모델 선택", ["gpt-6-luna", "gpt-6.1-terra"])

# 3. 대화 세션 이력 초기화
if "messages" not in st.session_state:
    st.session_state["messages"] = [
        {"role": "assistant", "content": "안녕하세요! DAVHAVE 풀스택 AI 비서입니다. 무엇을 도와드릴까요?"}
    ]

# 4. 이전 대화 화면 렌더링
for msg in st.session_state.messages:
    st.chat_message(msg["role"]).write(msg["content"])

# 5. 사용자 입력 수신 및 AI 응답 렌더링
if prompt := st.chat_input("질문을 입력하세요..."):
    if not user_api_key:
        st.error("사이드바에 API 키를 입력해 주세요!")
        st.stop()

    client = OpenAI(api_key=user_api_key)
    
    st.session_state.messages.append({"role": "user", "content": prompt})
    st.chat_message("user").write(prompt)

    # API 응답 생성
    response = client.chat.completions.create(
        model=selected_model,
        messages=st.session_state.messages
    )
    
    reply = response.choices[0].message.content
    st.session_state.messages.append({"role": "assistant", "content": reply})
    st.chat_message("assistant").write(reply)
```

---

## 3. 프로덕션 성공 배포 체크리스트 4단계

1. **보안 인프라**: API 키나 DB 비밀번호가 소스코드에 포함되지 않도록 `secrets.toml` 또는 환경변수로 감싸기
2. **반응 속도 (UX)**: 답변이 완성되는 동안 사용자에게 로딩 스피너(`st.spinner`)나 스트리밍(Streaming) 파이프라인 적용
3. **에러 핸들링**: API 연결 끊김이나 네트워크 장애 시 튕기지 않고 안내 팝업을 띄우는 예외 처리
4. **글로벌 배포**: Cloudflare / Streamlit Cloud / Vercel에 연결하여 SSL 보안이 적용된 서브도메인 발급

---

## 4. 자주 묻는 질문 (Q&A)

**Q. DAVHAVE 사이트처럼 Cloudflare Workers로 글로벌 배포할 때의 이점은?**
A. 사용자와 가장 가까운 글로벌 엣지 데이터센터에서 초저지연(Low Latency)으로 구동되며, 서버 관리 부담이나 콜드 스타트 지연 없이 안전하게 배포할 수 있습니다.

---

## 적용 과제

배포 전 점검표(시크릿, 한도, 로그, 롤백)를 만드세요.

## 확인 문제

1. 시크릿 저장 위치는?

   <details><summary>정답 보기</summary>배포 플랫폼의 비밀 저장소입니다.</details>
2. 롤백 계획의 목적은?

   <details><summary>정답 보기</summary>문제 시 이전 버전으로 빠르게 복구합니다.</details>
