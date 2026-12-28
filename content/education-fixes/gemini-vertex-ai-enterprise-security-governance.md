## Google AI Studio vs Vertex AI 차이점

개인 개발자나 프로토타이핑 단계에서는 Google AI Studio가 편리하지만, 대기업이나 엔터프라이즈 서비스 단계에서는 Google Cloud Platform(GCP) 기반의 **Vertex AI** 플랫폼을 사용하여 엄격한 데이터 거버넌스를 구축해야 합니다.

Vertex AI(현재 문서 명칭은 Gemini Enterprise Agent Platform)의 서비스 약관상 Google은 **고객의 사전 허락이나 지시 없이 고객 데이터를 모델 학습·미세조정에 사용하지 않습니다**. 이는 데이터를 저장하지 않는다는 뜻은 아닙니다.

---

## 엔터프라이즈 4대 보안 체계

1. **학습 제한과 데이터 보관 관리**: 학습 제한과 Zero Data Retention(ZDR)은 별개입니다. 암시적 캐싱(메모리에 최대 24시간 등), 악용 모니터링용 프롬프트 로그, Google 검색 그라운딩(3일) 등의 보관이 있을 수 있어, ZDR이 필요하면 공식 문서의 조건대로 설정하거나 예외를 확인해야 합니다.
2. **VPC Service Controls**: 서비스 경계를 설정해 데이터 반출 위험 감소
3. **IAM (Identity and Access Management)**: 직원 역할별 API 키 및 접근 권한 분리
4. **SLA (Service Level Agreement)**: 가동률 목표와 보상 조건은 해당 모델·기능의 SLA 문서로 확인

---

## 💡 핵심 Gemini AI 용어 사전 (Glossary)

- **Vertex AI**: Google Cloud가 제공하는 기업용 엔터프라이즈 AI 관리 및 MLOps 종합 머신러닝 플랫폼.
- **Data Governance (데이터 거버넌스)**: 기업 데이터의 보안, 프라이버시, 법적 준수(Compliance)를 총체적으로 관리하는 시스템 및 규정.
- **Quota (쿼터)**: API 호출 남용을 막기 위해 분당 요청 수(RPM)나 분당 토큰 수(TPM)에 설정하는 인프라 제한 한도.

---

## 엔터프라이즈 보안 체크리스트

- [ ] 사내 기밀 데이터 다룰 시 Vertex AI 보안 옵션이 적용되었는가?
- [ ] API Key 대신 GCP IAM Service Account 인증 방식을 썼는가?

---

## 적용 과제

데이터 위치, 접근 권한, 로그 보관 요구를 정리하세요.

## 확인 문제

1. 기업 환경의 인증 방식은?

   <details><summary>정답 보기</summary>서비스 계정 등 IAM 기반 인증을 씁니다.</details>
2. 서비스 계정 키는?

   <details><summary>정답 보기</summary>파일 배포를 피하고 최소 권한을 줍니다.</details>
