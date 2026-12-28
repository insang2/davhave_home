## Firebase AI Logic (구 Vertex AI in Firebase) 소개

클라이언트 사이드 웹이나 모바일 앱에서 Gemini API를 호출할 때 가장 큰 문제는 **API Key 유출 위험**입니다.

Firebase AI Logic은 Firebase App Check 및 IAM 인증을 기반으로, API Key를 클라이언트에 노출하지 않고 안전하게 Gemini 모델을 모바일/웹 앱에 직접 연동하도록 지원합니다.

---

## JavaScript / Web SDK 연동 코드 예시

```javascript
import { initializeApp } from "firebase/app";
import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";

const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "your-app.firebaseapp.com",
  projectId: "your-app-id",
  appId: "your-web-app-id"
};

// 1. Firebase 앱 및 AI Logic 서비스 초기화 (Gemini Developer API 백엔드)
const app = initializeApp(firebaseConfig);
const ai = getAI(app, { backend: new GoogleAIBackend() });

// 2. 모델 인스턴스 생성 (모델 ID는 공식 지원 목록에서 확인)
const model = getGenerativeModel(ai, { model: "gemini-3.8-flash" });

// 3. 텍스트 생성
async function askAI(prompt) {
  const result = await model.generateContent(prompt);
  console.log(result.response.text());
}
```

---

## 💡 핵심 Gemini AI 용어 사전 (Glossary)

- **Firebase AI Logic**: Firebase 플랫폼 환경에서 Gemini 모델을 보안 인증을 거쳐 안전하게 사용할 수 있도록 지원하는 라이브러리.
- **App Check**: 악성 클라이언트나 매크로 봇이 내 API 자원을 무단 도용하는 것을 사전 방지하는 Firebase의 앱 보안 검증 서비스.
- **Client SDK**: 웹 브라우저나 iOS/Android 앱 환경에서 직접 서버 서비스에 연결할 수 있도록 제공하는 라이브러리.

---

## Firebase AI 연동 체크리스트

- [ ] Firebase App Check가 활성화되어 유효한 요청만 처리하고 있는가?
- [ ] 사용량 과금을 방지하기 위한 Daily Quota 제한이 설정되었는가?

---

## 적용 과제

클라이언트에서 AI를 호출할 때의 남용 방지책 두 가지를 적으세요.

## 확인 문제

1. 클라이언트 앱의 보호 수단은?

   <details><summary>정답 보기</summary>App Check와 사용량 제한 등입니다.</details>
2. 제공자 비밀 키를 앱에 넣으면?

   <details><summary>정답 보기</summary>추출되어 악용될 수 있습니다.</details>
