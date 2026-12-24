=== ch01-systems-and-software-engineering
## 적용 과제

자주 쓰는 앱 하나를 골라 사람, 하드웨어, 소프트웨어, 절차로 나눠 시스템 경계를 그려 보세요.

## 확인 문제

1. 소프트웨어 공학의 목표는?

   <details><summary>정답 보기</summary>비용과 일정 안에서 품질 있는 소프트웨어를 체계적으로 만드는 것입니다.</details>
2. 소프트웨어가 하드웨어와 다른 점은?

   <details><summary>정답 보기</summary>마모되지 않지만 변경이 쌓이며 품질이 저하될 수 있습니다.</details>

=== ch02-myths-of-software-development
## 적용 과제

"인력을 더 넣으면 일정이 당겨진다"는 주장을 소통 경로 수 n(n-1)/2로 반박해 보세요(5명과 10명).

## 확인 문제

1. 브룩스의 법칙은?

   <details><summary>정답 보기</summary>늦어진 프로젝트에 인력을 더하면 더 늦어집니다.</details>
2. 팀 10명의 소통 경로 수는?

   <details><summary>정답 보기</summary>45개입니다.</details>

=== ch03-development-methodologies
## 적용 과제

요구가 자주 바뀌는 프로젝트와 안전 인증이 필요한 프로젝트에 맞는 개발 방법론을 각각 고르고 이유를 쓰세요.

## 확인 문제

1. 폭포수 모델의 약점은?

   <details><summary>정답 보기</summary>후반에 요구가 바뀌면 되돌리는 비용이 큽니다.</details>
2. 스크럼의 스프린트란?

   <details><summary>정답 보기</summary>고정된 짧은 주기의 개발 반복입니다.</details>

=== ch04-project-management
## 적용 과제

2주짜리 작은 프로젝트의 작업 분해 구조(WBS)를 3단계로 작성하세요.

## 확인 문제

1. 프로젝트의 삼중 제약은?

   <details><summary>정답 보기</summary>범위, 일정, 비용입니다.</details>
2. 임계 경로란?

   <details><summary>정답 보기</summary>지연되면 전체 일정이 늦어지는 가장 긴 작업 경로입니다.</details>

=== ch05-project-planning
## 적용 과제

낙관 4일, 보통 6일, 비관 14일인 작업의 PERT 기대값을 계산하세요.

## 확인 문제

1. PERT 기대값 식은?

   <details><summary>정답 보기</summary>(낙관 + 4×보통 + 비관) / 6이며 이 예는 7일입니다.</details>
2. 위험 노출도는?

   <details><summary>정답 보기</summary>발생 확률과 영향의 곱입니다.</details>

=== ch06-requirements-analysis-and-modeling
## 적용 과제

"검색이 빨라야 한다"를 측정 가능한 요구로 고쳐 쓰세요.

## 확인 문제

1. 기능 요구와 비기능 요구의 차이는?

   <details><summary>정답 보기</summary>무엇을 하는가와 얼마나 잘 하는가의 차이입니다.</details>
2. 좋은 요구의 조건은?

   <details><summary>정답 보기</summary>명확하고 검증 가능하며 일관되어야 합니다.</details>

=== ch07-functional-modeling
## 적용 과제

도서 대출 시스템의 0단계 자료 흐름도를 그려 보세요.

## 확인 문제

1. DFD의 구성 요소는?

   <details><summary>정답 보기</summary>프로세스, 자료 흐름, 자료 저장소, 외부 개체입니다.</details>
2. 균형(balancing)이란?

   <details><summary>정답 보기</summary>상위와 하위 도표의 입출력이 일치하는 것입니다.</details>

=== ch08-dynamic-modeling
## 적용 과제

주문의 상태(접수, 결제, 배송, 취소)를 상태 전이도로 그리고 허용되지 않는 전이를 표시하세요.

## 확인 문제

1. 상태 전이도의 구성은?

   <details><summary>정답 보기</summary>상태, 이벤트, 전이, 동작입니다.</details>
2. 시퀀스 다이어그램이 보여 주는 것은?

   <details><summary>정답 보기</summary>객체 사이 메시지의 시간 순서입니다.</details>

=== ch09-information-modeling
## 적용 과제

학생-강의 관계를 ERD로 그리고 다대다를 해소해 보세요.

## 확인 문제

1. 개체와 속성의 구분 기준은?

   <details><summary>정답 보기</summary>독립적으로 식별하고 관리할 대상이면 개체입니다.</details>
2. 카디널리티란?

   <details><summary>정답 보기</summary>관계에 참여하는 인스턴스 수의 제약입니다.</details>

=== ch10-object-oriented-analysis
## 적용 과제

카페 주문 시나리오에서 명사와 동사를 뽑아 클래스와 메서드 후보를 정하세요.

## 확인 문제

1. 객체지향의 핵심 개념은?

   <details><summary>정답 보기</summary>캡슐화, 상속, 다형성, 추상화입니다.</details>
2. 집합과 합성의 차이는?

   <details><summary>정답 보기</summary>합성은 부분의 수명이 전체에 종속됩니다.</details>

=== ch11-use-cases-and-uml
## 적용 과제

로그인 유스케이스의 기본 흐름과 예외 흐름 두 가지를 작성하세요.

## 확인 문제

1. 액터란?

   <details><summary>정답 보기</summary>시스템 밖에서 상호작용하는 사람이나 시스템의 역할입니다.</details>
2. include와 extend의 차이는?

   <details><summary>정답 보기</summary>include는 항상 수행, extend는 조건부 확장입니다.</details>

=== ch12-software-design
## 적용 과제

가장 최근에 만든 코드에서 결합도가 높은 부분을 찾아 인터페이스로 분리해 보세요.

## 확인 문제

1. 좋은 모듈의 조건은?

   <details><summary>정답 보기</summary>높은 응집도와 낮은 결합도입니다.</details>
2. 정보 은닉이란?

   <details><summary>정답 보기</summary>변할 수 있는 설계 결정을 모듈 안에 감추는 것입니다.</details>

=== ch13-data-flow-and-database-design
## 적용 과제

DFD의 저장소 하나를 테이블로 바꾸고 3정규형까지 적용하세요.

## 확인 문제

1. 논리 설계와 물리 설계의 차이는?

   <details><summary>정답 보기</summary>데이터 구조 정의와 특정 DBMS의 저장 구현의 차이입니다.</details>
2. 변환 분석이란?

   <details><summary>정답 보기</summary>입력-처리-출력 흐름을 모듈 구조로 바꾸는 기법입니다.</details>

=== ch14-design-patterns
## 적용 과제

if 분기로 늘어나는 결제 수단 코드를 전략 패턴으로 바꾸는 클래스 그림을 그리세요.

## 확인 문제

1. GoF 패턴의 세 분류는?

   <details><summary>정답 보기</summary>생성, 구조, 행위 패턴입니다.</details>
2. 옵서버 패턴의 용도는?

   <details><summary>정답 보기</summary>상태 변화를 구독자에게 알립니다.</details>

=== ch15-ui-and-detailed-design
## 적용 과제

회원가입 화면에서 오류 메시지 세 가지를 원인과 해결 방법이 드러나게 다시 쓰세요.

## 확인 문제

1. 사용성 휴리스틱의 예는?

   <details><summary>정답 보기</summary>시스템 상태를 보여 주고 오류를 예방하는 것입니다.</details>
2. 의사코드의 목적은?

   <details><summary>정답 보기</summary>구현 언어에 앞서 논리를 검토합니다.</details>

=== ch16-programming-and-code-inspection
## 적용 과제

최근 작성한 함수 하나를 골라 이름, 예외 처리, 경계값 관점에서 셀프 리뷰하세요.

## 확인 문제

1. 인스펙션의 특징은?

   <details><summary>정답 보기</summary>정해진 역할과 체크리스트로 진행하는 공식 검토입니다.</details>
2. 리뷰의 대상은?

   <details><summary>정답 보기</summary>사람이 아니라 코드입니다.</details>

=== ch17-software-testing
## 적용 과제

1 이상 100 이하만 허용하는 입력의 경계값 테스트 케이스를 적으세요.

## 확인 문제

1. 화이트박스와 블랙박스 테스트의 차이는?

   <details><summary>정답 보기</summary>내부 구조를 보는가 명세만 보는가의 차이입니다.</details>
2. 이 입력의 경계값은?

   <details><summary>정답 보기</summary>0, 1, 100, 101입니다.</details>

=== ch18-maintenance
## 적용 과제

최근 수정한 버그를 수정·적응·완전·예방 유지보수 중 하나로 분류하고 회귀 테스트를 적으세요.

## 확인 문제

1. 적응 유지보수란?

   <details><summary>정답 보기</summary>환경 변화에 맞추는 변경입니다.</details>
2. 리팩터링이란?

   <details><summary>정답 보기</summary>동작을 바꾸지 않고 내부 구조를 개선하는 것입니다.</details>

=== ch19-quality-management-and-process-improvement
## 적용 과제

팀의 결함률이나 리드 타임 중 하나를 정해 PDCA 개선 계획을 쓰세요.

## 확인 문제

1. 품질 보증과 품질 관리의 차이는?

   <details><summary>정답 보기</summary>과정 중심의 예방과 산출물 중심의 검출입니다.</details>
2. PDCA는?

   <details><summary>정답 보기</summary>계획, 실행, 점검, 조치의 순환입니다.</details>

=== ch20-software-configuration-management
## 적용 과제

git에서 태그를 만들고 그 시점을 다시 체크아웃해 기준선 개념을 확인하세요.

## 확인 문제

1. 기준선(baseline)이란?

   <details><summary>정답 보기</summary>검토·승인되어 변경 통제를 받는 산출물 시점입니다.</details>
2. CCB의 역할은?

   <details><summary>정답 보기</summary>변경 요청을 심사하고 승인합니다.</details>

=== ch21-verification-and-validation
## 적용 과제

요구 세 개와 테스트 케이스를 잇는 추적 표를 만드세요.

## 확인 문제

1. 검증과 확인의 차이는?

   <details><summary>정답 보기</summary>제대로 만들었는가(Verification)와 올바른 것을 만들었는가(Validation)입니다.</details>
2. 추적성의 효과는?

   <details><summary>정답 보기</summary>누락과 변경 영향을 파악합니다.</details>

=== ch22-scope-cost-schedule-management
## 적용 과제

계획 가치 100, 획득 가치 80, 실제 비용 90일 때 SPI와 CPI를 계산하고 상태를 판단하세요.

## 확인 문제

1. SPI와 CPI 식은?

   <details><summary>정답 보기</summary>EV/PV=0.80, EV/AC≈0.89로 일정 지연과 비용 초과입니다.</details>
2. 범위 확장(scope creep)이란?

   <details><summary>정답 보기</summary>통제 없이 요구가 늘어나는 현상입니다.</details>
