Claude 사용법 11편에서는 사내 AI 도입을 위한 **엔터프라이즈 보안**, **SOC2 컴플라이언스**, **샌드박싱 Egress 통제**를 해설합니다.

---

## 1. 엔터프라이즈 보안 3대 가드레일

1. **Data Privacy**: 입력 데이터의 **학습 사용 여부**와 **보관 기간**을 따로 확인합니다. 학습에 쓰지 않는다는 조건이 저장하지 않는다는 뜻은 아닙니다. 무보존이 필요하면 Zero Data Retention(ZDR)을 별도로 확인하세요. Claude Code의 ZDR은 자격을 갖춘 Claude for Enterprise 조직에 별도로 활성화됩니다.
2. **Egress Control**: 미승인 외부 IP/도메인으로의 데이터 유출 차단
3. **Credential Isolation**: 코드나 프롬프트에 평문 API 키 노출 금지 (환경변수 인젝션 사용)

---

## 적용 과제

조직에서 금지할 입력 데이터 목록을 만드세요.

## 확인 문제

1. 거버넌스의 목적은?

   <details><summary>정답 보기</summary>책임과 위험을 관리하며 활용하는 것입니다.</details>
2. 감사 로그의 용도는?

   <details><summary>정답 보기</summary>누가 무엇을 했는지 추적합니다.</details>
