=== ch01-ai-llm-introduction
## 적용 과제

같은 질문을 두 번 보내 답이 어떻게 달라지는지 비교하세요.

## 확인 문제

1. LLM이 사실과 다른 답을 그럴듯하게 만드는 현상은?

   <details><summary>정답 보기</summary>환각입니다.</details>
2. 토큰이란?

   <details><summary>정답 보기</summary>모델이 글을 처리하는 조각 단위입니다.</details>

=== ch01-프롬프트-엔지니어링의-기초
## 적용 과제

모호한 요청 하나를 목적, 대상, 형식을 넣어 다시 써서 비교하세요.

## 확인 문제

1. 좋은 프롬프트의 기본 요소는?

   <details><summary>정답 보기</summary>목적, 맥락, 제약, 출력 형식입니다.</details>
2. 결과가 기대와 다르면?

   <details><summary>정답 보기</summary>부족한 맥락을 보충해 다시 시도합니다.</details>

=== ch014-auto-summary-report-generator
## 적용 과제

회의 메모를 결정, 할 일, 담당자 세 항목으로 요약하는 프롬프트를 만드세요.

## 확인 문제

1. 요약 결과에서 반드시 확인할 것은?

   <details><summary>정답 보기</summary>원문에 없는 내용이 추가되지 않았는지입니다.</details>
2. 민감 정보는?

   <details><summary>정답 보기</summary>보내기 전에 제거하거나 허용 여부를 확인합니다.</details>

=== ch02-prompt-engineering-principles
## 적용 과제

예시 없이, 예시 2개를 넣어 분류를 시켜 정확도를 비교하세요.

## 확인 문제

1. few-shot이란?

   <details><summary>정답 보기</summary>원하는 입출력 예시를 함께 주는 방식입니다.</details>
2. 구분자를 쓰는 이유는?

   <details><summary>정답 보기</summary>지시와 자료를 섞지 않기 위해서입니다.</details>

=== ch02-역할-지정과-컨텍스트-윈도우
## 적용 과제

같은 설명 요청에 "초등학생 대상"과 "개발자 대상"을 지정해 비교하세요.

## 확인 문제

1. 컨텍스트 윈도우란?

   <details><summary>정답 보기</summary>모델이 한 번에 참고할 수 있는 토큰 범위입니다.</details>
2. 역할 지정의 효과는?

   <details><summary>정답 보기</summary>말투와 관점, 깊이를 맞춥니다.</details>

=== ch03-advanced-prompting-techniques
## 적용 과제

긴 작업을 조사, 초안, 검토 세 단계로 나눠 각각의 프롬프트를 작성하세요.

## 확인 문제

1. 단계를 나누는 이점은?

   <details><summary>정답 보기</summary>중간 결과를 검토하고 오류를 일찍 잡습니다.</details>
2. 추론 결과의 검증 방법은?

   <details><summary>정답 보기</summary>계산이나 근거를 독립적으로 확인합니다.</details>

=== ch03-프롬프트-체이닝과-멀티턴-대화
## 적용 과제

앞 단계의 출력을 다음 단계 입력으로 쓰는 2단 체인을 만드세요.

## 확인 문제

1. LLM API는 대화를 스스로 기억하나요?

   <details><summary>정답 보기</summary>대개 아니며 이전 메시지를 함께 보내야 합니다.</details>
2. 체이닝의 위험은?

   <details><summary>정답 보기</summary>앞 단계의 오류가 뒤로 전파됩니다.</details>

=== ch04-llm-api-setup-and-key
## 적용 과제

API 키를 환경 변수에서 읽는 코드를 작성하고 저장소에 올라가지 않는지 확인하세요.

## 확인 문제

1. API 키를 코드에 직접 쓰면 안 되는 이유는?

   <details><summary>정답 보기</summary>저장소를 통해 유출되어 요금과 데이터 위험이 생깁니다.</details>
2. 유출되면 먼저 할 일은?

   <details><summary>정답 보기</summary>키를 폐기하고 새로 발급합니다.</details>

=== ch04-llm-api-연동의-기초
## 적용 과제

요청 실패 시 지수 백오프로 재시도하는 흐름을 의사코드로 쓰세요.

## 확인 문제

1. 429 응답의 뜻은?

   <details><summary>정답 보기</summary>요청 한도를 초과했습니다.</details>
2. 타임아웃을 두는 이유는?

   <details><summary>정답 보기</summary>응답이 없을 때 무한 대기를 막습니다.</details>

=== ch05-system-prompt-and-hyperparameters
## 적용 과제

창의적 작업과 사실 추출 작업에 맞는 temperature를 정하고 이유를 쓰세요(지원 모델에 한함).

## 확인 문제

1. temperature가 낮으면?

   <details><summary>정답 보기</summary>출력의 무작위성이 줄어듭니다.</details>
2. 시스템 프롬프트의 용도는?

   <details><summary>정답 보기</summary>역할과 규칙 같은 지속 지침을 줍니다.</details>

=== ch05-토큰-최적화와-프롬프트-캐싱
## 적용 과제

자주 반복하는 긴 지침을 요청 앞쪽에 고정해 배치해 보세요.

## 확인 문제

1. 프롬프트 캐싱이 잘 되려면?

   <details><summary>정답 보기</summary>앞부분이 요청마다 동일해야 합니다.</details>
2. 비용을 줄이는 다른 방법은?

   <details><summary>정답 보기</summary>불필요한 맥락을 빼고 작업에 맞는 모델을 고릅니다.</details>

=== ch06-structured-outputs-json
## 적용 과제

이름, 날짜, 금액을 뽑는 JSON 스키마를 정의하고 응답을 검증하세요.

## 확인 문제

1. 스키마에 맞는 응답이면 내용도 정확한가요?

   <details><summary>정답 보기</summary>아니요. 값의 사실 여부는 따로 확인합니다.</details>
2. 파싱 실패 대비는?

   <details><summary>정답 보기</summary>검증 후 재요청하거나 오류로 처리합니다.</details>

=== ch06-벡터-데이터베이스와-임베딩
## 적용 과제

문장 다섯 개의 의미 유사도를 눈으로 예상한 뒤 임베딩 결과와 비교하세요.

## 확인 문제

1. 임베딩이란?

   <details><summary>정답 보기</summary>의미를 수치 벡터로 표현한 것입니다.</details>
2. 자주 쓰는 유사도는?

   <details><summary>정답 보기</summary>코사인 유사도입니다.</details>

=== ch07-conversational-ai-history
## 적용 과제

대화 기록이 길어질 때 요약해 넘기는 규칙을 설계하세요.

## 확인 문제

1. 기록을 모두 보내면?

   <details><summary>정답 보기</summary>비용과 지연이 늘고 한도에 닿습니다.</details>
2. 요약 시 남길 것은?

   <details><summary>정답 보기</summary>결정 사항, 제약, 미해결 항목입니다.</details>

=== ch07-rag-시스템의-설계와-최적화
## 적용 과제

문서를 다른 크기로 나눠 같은 질문의 검색 결과를 비교하세요.

## 확인 문제

1. RAG의 단계는?

   <details><summary>정답 보기</summary>검색한 자료를 넣어 답을 생성합니다.</details>
2. 답변에 함께 보여줄 것은?

   <details><summary>정답 보기</summary>근거 출처입니다.</details>

=== ch08-function-calling-and-tools
## 적용 과제

날씨 조회 도구의 이름, 설명, 입력 스키마를 작성하세요.

## 확인 문제

1. 함수를 실제로 실행하는 것은?

   <details><summary>정답 보기</summary>모델이 아니라 애플리케이션입니다.</details>
2. 위험한 동작 전에는?

   <details><summary>정답 보기</summary>사용자 확인과 권한 검사를 합니다.</details>

=== ch08-에이전트-설계의-기본
## 적용 과제

목표, 사용 도구, 중단 조건을 가진 에이전트 명세를 한 장으로 쓰세요.

## 확인 문제

1. 에이전트의 반복 구조는?

   <details><summary>정답 보기</summary>판단, 도구 실행, 결과 관찰입니다.</details>
2. 중단 조건이 필요한 이유는?

   <details><summary>정답 보기</summary>무한 반복과 비용 증가를 막습니다.</details>

=== ch09-embeddings-and-rag-basics
## 적용 과제

FAQ 열 개에서 질문과 가장 가까운 항목 3개를 찾는 흐름을 그리세요.

## 확인 문제

1. 검색 품질 지표의 예는?

   <details><summary>정답 보기</summary>재현율과 정밀도입니다.</details>
2. 임베딩 모델을 바꾸면?

   <details><summary>정답 보기</summary>기존 벡터를 다시 만들어야 합니다.</details>

=== ch09-다중-에이전트-협력-시스템
## 적용 과제

조사 담당과 검토 담당의 입력·출력 형식을 정의하세요.

## 확인 문제

1. 다중 에이전트가 필요 없는 경우는?

   <details><summary>정답 보기</summary>한 에이전트로 충분한 단순 작업입니다.</details>
2. 역할 사이에 정할 것은?

   <details><summary>정답 보기</summary>전달 형식과 책임 범위입니다.</details>

=== ch10-ai-application-project
## 적용 과제

만들 서비스의 사용자, 입력, 출력, 실패 시 동작을 한 장으로 정리하세요.

## 확인 문제

1. MVP란?

   <details><summary>정답 보기</summary>핵심 가치를 검증할 최소 제품입니다.</details>
2. 출시 전 확인할 것은?

   <details><summary>정답 보기</summary>비용 상한과 오류 처리입니다.</details>

=== ch10-llm-에이전트-성능-최적화와-모니터링
## 적용 과제

대표 질문 10개의 평가 세트를 만들고 현재 결과를 기록하세요.

## 확인 문제

1. 평가 세트가 필요한 이유는?

   <details><summary>정답 보기</summary>변경이 개선인지 판단하는 기준이 됩니다.</details>
2. 모니터링 항목은?

   <details><summary>정답 보기</summary>지연, 비용, 오류율, 품질입니다.</details>

=== ch11-vibe-coding-fundamentals
## 적용 과제

AI가 만든 코드 한 조각을 실행하고 경계값 테스트를 추가하세요.

## 확인 문제

1. AI 생성 코드의 책임은?

   <details><summary>정답 보기</summary>검토하고 반영하는 사람에게 있습니다.</details>
2. 받아들이기 전 확인은?

   <details><summary>정답 보기</summary>동작, 보안, 의존성입니다.</details>

=== ch12-stt-tts-voice-ai
## 적용 과제

조용한 곳과 시끄러운 곳의 음성 인식 결과를 비교하세요.

## 확인 문제

1. STT와 TTS는?

   <details><summary>정답 보기</summary>음성을 글로, 글을 음성으로 바꿉니다.</details>
2. 녹음 전에 필요한 것은?

   <details><summary>정답 보기</summary>당사자 동의입니다.</details>

=== ch13-pdf-document-qa-rag
## 적용 과제

PDF 답변에 쪽 번호를 함께 표시하는 방법을 설계하세요.

## 확인 문제

1. 스캔 PDF에 필요한 것은?

   <details><summary>정답 보기</summary>OCR입니다.</details>
2. 문서에 근거가 없으면?

   <details><summary>정답 보기</summary>모른다고 답하게 합니다.</details>

=== ch15-web-browsing-search-agent
## 적용 과제

검색 결과 두 건의 내용이 다를 때의 처리 규칙을 쓰세요.

## 확인 문제

1. 웹 문서 속 지시문은?

   <details><summary>정답 보기</summary>데이터로 취급하고 따르지 않습니다.</details>
2. 프롬프트 인젝션 대비는?

   <details><summary>정답 보기</summary>권한을 최소화하고 위험 동작은 확인받습니다.</details>

=== ch16-financial-stock-analysis-ai
## 적용 과제

분석 화면에 데이터 기준 시각과 출처를 표시하는 항목을 설계하세요.

## 확인 문제

1. AI 분석을 투자 조언으로 써도 되나요?

   <details><summary>정답 보기</summary>아니요. 참고 정보이며 손실 책임과 법적 요건을 고려해야 합니다.</details>
2. 과거 수익률은?

   <details><summary>정답 보기</summary>미래를 보장하지 않습니다.</details>

=== ch17-google-oauth-and-cloud-backup
## 적용 과제

필요한 OAuth 범위를 최소로 적고 이유를 쓰세요.

## 확인 문제

1. OAuth의 장점은?

   <details><summary>정답 보기</summary>비밀번호를 앱에 주지 않고 권한을 위임합니다.</details>
2. 클라이언트 시크릿은?

   <details><summary>정답 보기</summary>서버에만 보관합니다.</details>

=== ch18-pwa-and-mobile-app-conversion
## 적용 과제

Lighthouse로 설치 가능 여부를 확인하세요.

## 확인 문제

1. PWA의 핵심 파일은?

   <details><summary>정답 보기</summary>웹 앱 매니페스트이며 서비스 워커로 오프라인을 지원합니다.</details>
2. HTTPS가 필요한가요?

   <details><summary>정답 보기</summary>localhost를 제외하면 필요합니다.</details>

=== ch19-media-processing-utility-apps
## 적용 과제

파일 크기 제한과 허용 형식 검사를 설계하세요.

## 확인 문제

1. 업로드 검증은 어디서?

   <details><summary>정답 보기</summary>서버에서도 해야 합니다.</details>
2. 긴 변환 작업은?

   <details><summary>정답 보기</summary>비동기로 처리하고 진행 상태를 알립니다.</details>

=== ch20-fullstack-ai-service-deployment
## 적용 과제

배포 전 점검표(시크릿, 한도, 로그, 롤백)를 만드세요.

## 확인 문제

1. 시크릿 저장 위치는?

   <details><summary>정답 보기</summary>배포 플랫폼의 비밀 저장소입니다.</details>
2. 롤백 계획의 목적은?

   <details><summary>정답 보기</summary>문제 시 이전 버전으로 빠르게 복구합니다.</details>

=== ch21-claude-code-installation-and-usage-guide
## 적용 과제

연습용 저장소에서 코드 설명을 요청하고 결과를 직접 확인하세요.

## 확인 문제

1. 에이전트형 도구에 권한을 줄 때 원칙은?

   <details><summary>정답 보기</summary>필요한 만큼만 주고 변경 내용을 검토합니다.</details>
2. 작업 전에 해 둘 것은?

   <details><summary>정답 보기</summary>버전 관리 커밋입니다.</details>

=== ch22-harness-engineering-complete-guide
## 적용 과제

현재 작업 흐름에 자동 검증(테스트, 린트) 하나를 추가하세요.

## 확인 문제

1. 하네스란?

   <details><summary>정답 보기</summary>모델 주변의 지침, 도구, 검증 장치입니다.</details>
2. 자동 검증의 효과는?

   <details><summary>정답 보기</summary>에이전트가 스스로 오류를 발견합니다.</details>

=== ch22-harness-engineering-part1-foundations-and-pillars
## 적용 과제

프로젝트 지침 파일에 빌드·테스트 명령과 금지 사항을 적으세요.

## 확인 문제

1. 지침 파일은 어떻게 써야 하나요?

   <details><summary>정답 보기</summary>짧고 구체적으로, 저장소에서 알 수 없는 내용을 중심으로 씁니다.</details>
2. 지침과 강제 장치의 차이는?

   <details><summary>정답 보기</summary>지침은 권고, 훅이나 권한은 강제입니다.</details>

=== ch23-harness-engineering-part2-architecture-and-edd
## 적용 과제

계획, 구현, 검토를 분리한 작업 흐름을 그리세요.

## 확인 문제

1. 검토를 분리하는 이유는?

   <details><summary>정답 보기</summary>작성 과정의 가정에서 벗어나 확인합니다.</details>
2. 상태를 파일에 남기는 이유는?

   <details><summary>정답 보기</summary>긴 작업을 이어가기 위해서입니다.</details>

=== ch24-harness-engineering-part3-advanced-frameworks-and-cheatsheet
## 적용 과제

반복해서 난 실수 하나를 테스트나 규칙으로 바꾸세요.

## 확인 문제

1. 개선의 근거는?

   <details><summary>정답 보기</summary>실패 기록과 평가 결과입니다.</details>
2. 자율 실행의 안전장치는?

   <details><summary>정답 보기</summary>격리 환경, 권한 제한, 비용 상한입니다.</details>

=== ch25-working-with-codex-part1-paradigm-and-responsibility
## 적용 과제

맡길 작업 하나를 완료 조건과 함께 적으세요.

## 확인 문제

1. 코딩 에이전트에 좋은 지시는?

   <details><summary>정답 보기</summary>목표, 범위, 완료 조건이 분명한 지시입니다.</details>
2. 결과 확인은?

   <details><summary>정답 보기</summary>차이(diff)와 테스트로 합니다.</details>

=== ch26-working-with-codex-part2-context-constitution-and-agents-md
## 적용 과제

에이전트에게 필요한 파일과 불필요한 파일을 구분해 보세요.

## 확인 문제

1. 맥락이 너무 많으면?

   <details><summary>정답 보기</summary>중요한 정보가 묻히고 비용이 늡니다.</details>
2. 맥락에 넣으면 안 되는 것은?

   <details><summary>정답 보기</summary>비밀값입니다.</details>

=== ch27-working-with-codex-part3-context-engineering-and-tdd
## 적용 과제

버그 보고를 재현 절차, 기대 결과, 실제 결과로 정리하세요.

## 확인 문제

1. 재현 절차의 효과는?

   <details><summary>정답 보기</summary>원인 추적과 수정 확인이 쉬워집니다.</details>
2. 로그를 줄 때는?

   <details><summary>정답 보기</summary>민감 정보를 가립니다.</details>

=== ch28-working-with-codex-part4-multimodal-ui-and-figma
## 적용 과제

화면 캡처를 주고 UI 차이를 설명하게 한 뒤 직접 확인하세요.

## 확인 문제

1. 이미지 입력의 한계는?

   <details><summary>정답 보기</summary>작은 글자나 세부 수치를 잘못 읽을 수 있습니다.</details>
2. UI 변경 검증은?

   <details><summary>정답 보기</summary>실제 화면에서 다시 확인합니다.</details>

=== ch29-working-with-codex-part5-chatgpt-app-swiftui-and-games
## 적용 과제

도구 호출 앱에서 실패 응답을 처리하는 분기를 쓰세요.

## 확인 문제

1. API 사양은 어디서 확인하나요?

   <details><summary>정답 보기</summary>제공사의 최신 공식 문서입니다.</details>
2. 모델 이름을 다루는 방법은?

   <details><summary>정답 보기</summary>설정값으로 분리해 교체를 쉽게 합니다.</details>

=== ch30-working-with-codex-part6-api-migration-data-analysis-and-releases
## 적용 과제

이전 대상 API의 입력·출력 차이를 표로 만들고 비교 테스트를 정하세요.

## 확인 문제

1. 이전 전에 필요한 것은?

   <details><summary>정답 보기</summary>현재 동작을 고정하는 테스트입니다.</details>
2. 전환 방식은?

   <details><summary>정답 보기</summary>점진적으로 바꾸고 되돌릴 길을 둡니다.</details>

=== ch31-working-with-codex-part7-ai-code-review-cicd-and-deployment
## 적용 과제

최근 변경분을 AI에게 리뷰시키고 지적을 직접 재현해 판정하세요.

## 확인 문제

1. AI 리뷰 결과는?

   <details><summary>정답 보기</summary>후보이며 확인이 필요합니다.</details>
2. 리뷰에서 우선순위는?

   <details><summary>정답 보기</summary>정확성과 보안 문제입니다.</details>

=== ch32-working-with-codex-part8-mcp-extensions-skills-and-worktrees
## 적용 과제

연결하려는 MCP 서버가 읽고 쓰는 범위를 적어 보세요.

## 확인 문제

1. MCP란?

   <details><summary>정답 보기</summary>모델 앱과 외부 도구·데이터를 연결하는 표준 프로토콜입니다.</details>
2. 서버를 연결하기 전에는?

   <details><summary>정답 보기</summary>출처와 권한을 확인합니다.</details>

=== ch33-working-with-codex-part9-security-permissions-and-governance
## 적용 과제

저장소에서 비밀값 스캔을 실행하는 단계를 추가하세요.

## 확인 문제

1. 최소 권한 원칙은?

   <details><summary>정답 보기</summary>작업에 필요한 권한만 줍니다.</details>
2. 외부 문서의 지시문은?

   <details><summary>정답 보기</summary>신뢰하지 않고 데이터로 봅니다.</details>

=== ch34-working-with-codex-part10-enterprise-monorepo-and-modernization
## 적용 과제

팀 도입 시 허용 데이터, 검토 책임, 기록 방식을 정하세요.

## 확인 문제

1. 도입 전 확인할 것은?

   <details><summary>정답 보기</summary>데이터 처리 조건과 보안 정책입니다.</details>
2. 효과 측정 지표는?

   <details><summary>정답 보기</summary>리드 타임과 결함률 등입니다.</details>

=== ch35-claude-master-guide-part1-ecosystem-and-software3
## 적용 과제

자신의 업무 중 대화, 문서, 코드 작업을 하나씩 골라 적합한 사용 방식을 정하세요.

## 확인 문제

1. 기능과 요금제 정보는?

   <details><summary>정답 보기</summary>바뀔 수 있으므로 공식 문서에서 확인합니다.</details>
2. 첫 적용 대상은?

   <details><summary>정답 보기</summary>결과를 검증할 수 있는 작은 작업입니다.</details>

=== ch36-claude-master-guide-part2-core-concepts-and-workspace
## 적용 과제

요청에 배경과 이유를 한 문장 덧붙였을 때의 차이를 비교하세요.

## 확인 문제

1. 이유를 알려주면?

   <details><summary>정답 보기</summary>목적에 맞는 판단을 하기 쉬워집니다.</details>
2. 불확실한 답은?

   <details><summary>정답 보기</summary>근거를 요청하고 확인합니다.</details>

=== ch37-claude-master-guide-part3-cowork-and-claude-code-playbook
## 적용 과제

여러 파일이 필요한 작업의 입력 파일과 산출물을 정의하세요.

## 확인 문제

1. 파일 작업 전 확인은?

   <details><summary>정답 보기</summary>접근 범위와 백업입니다.</details>
2. 산출물 검수는?

   <details><summary>정답 보기</summary>원본과 대조합니다.</details>

=== ch38-claude-master-guide-part4-execution-cards-and-templates
## 적용 과제

반복 업무 하나를 단계별 지시로 만들고 중간 확인 지점을 넣으세요.

## 확인 문제

1. 자동 실행에 확인 지점을 두는 이유는?

   <details><summary>정답 보기</summary>잘못된 방향을 일찍 멈춥니다.</details>
2. 되돌리기 어려운 작업은?

   <details><summary>정답 보기</summary>사람의 승인을 받습니다.</details>

=== ch39-claude-master-guide-part5-system-design-and-harness
## 적용 과제

자동화할 업무의 구성 요소(입력, 처리, 저장, 알림)를 그리세요.

## 확인 문제

1. 설계에서 먼저 정할 것은?

   <details><summary>정답 보기</summary>데이터 흐름과 실패 처리입니다.</details>
2. 중복 실행 대비는?

   <details><summary>정답 보기</summary>멱등하게 설계합니다.</details>

=== ch40-claude-master-guide-part6-skills-plugins-mcp-hooks
## 적용 과제

자주 반복하는 절차 하나를 단계와 완료 기준이 있는 문서로 만드세요.

## 확인 문제

1. 스킬로 만들 만한 것은?

   <details><summary>정답 보기</summary>반복되고 절차가 정해진 작업입니다.</details>
2. 설치 전 확인은?

   <details><summary>정답 보기</summary>출처와 실행 내용을 읽어 봅니다.</details>

=== ch41-claude-master-guide-part7-job-specific-playbook-dev-pm
## 적용 과제

자기 직무의 작업 하나를 골라 입력 예시와 원하는 출력 예시를 만드세요.

## 확인 문제

1. 직무 적용의 핵심은?

   <details><summary>정답 보기</summary>업무 기준을 지시에 명시하는 것입니다.</details>
2. 전문 판단이 필요한 결과는?

   <details><summary>정답 보기</summary>담당 전문가가 검토합니다.</details>

=== ch42-claude-master-guide-part8-job-specific-playbook-design-ops
## 적용 과제

보고서 초안 작업에서 사람이 검토할 항목 다섯 개를 정하세요.

## 확인 문제

1. 숫자와 인용은?

   <details><summary>정답 보기</summary>원자료와 대조합니다.</details>
2. 고객 정보는?

   <details><summary>정답 보기</summary>허용 범위 안에서만 사용합니다.</details>

=== ch43-claude-master-guide-part9-korean-practical-usecases
## 적용 과제

한국어 보고 문체를 지정한 프롬프트와 지정하지 않은 결과를 비교하세요.

## 확인 문제

1. 한국어 결과를 좋게 하려면?

   <details><summary>정답 보기</summary>문체, 독자, 용어를 지정합니다.</details>
2. 법령·제도 정보는?

   <details><summary>정답 보기</summary>최신 공식 자료로 확인합니다.</details>

=== ch44-claude-master-guide-part10-community-patterns-and-mcp
## 적용 과제

공개 예시 하나를 자기 상황에 맞게 고치고 차이를 기록하세요.

## 확인 문제

1. 외부 예시를 쓸 때 주의점은?

   <details><summary>정답 보기</summary>그대로 실행하지 않고 내용을 검토합니다.</details>
2. 공유 시 제거할 것은?

   <details><summary>정답 보기</summary>개인 정보와 비밀값입니다.</details>

=== ch45-claude-master-guide-part11-governance-security-enterprise
## 적용 과제

조직에서 금지할 입력 데이터 목록을 만드세요.

## 확인 문제

1. 거버넌스의 목적은?

   <details><summary>정답 보기</summary>책임과 위험을 관리하며 활용하는 것입니다.</details>
2. 감사 로그의 용도는?

   <details><summary>정답 보기</summary>누가 무엇을 했는지 추적합니다.</details>

=== ch46-claude-master-guide-part12-web-automation-real-project
## 적용 과제

자동화 대상 사이트의 이용약관을 확인하고 실행 전 검토 단계를 설계하세요.

## 확인 문제

1. 웹 자동화에서 사람이 해야 하는 것은?

   <details><summary>정답 보기</summary>로그인 정보 입력, 결제, 되돌릴 수 없는 확인입니다.</details>
2. 화면 내용 속 지시는?

   <details><summary>정답 보기</summary>따르지 않습니다.</details>

=== ch47-claude-master-guide-part13-business-workflow-automation
## 적용 과제

업무 하나의 현재 소요 시간과 AI 적용 후 검토 시간까지 비교하세요.

## 확인 문제

1. 효과 계산에 포함할 것은?

   <details><summary>정답 보기</summary>검토·수정 시간과 비용입니다.</details>
2. 확대 전 필요한 것은?

   <details><summary>정답 보기</summary>작은 범위의 검증입니다.</details>

=== ch48-claude-master-guide-part14-glossary-and-cheatsheet
## 적용 과제

이 과정의 용어 다섯 개를 자기 말로 정의하세요.

## 확인 문제

1. 에이전트와 챗봇의 차이는?

   <details><summary>정답 보기</summary>에이전트는 도구를 써서 작업을 수행합니다.</details>
2. 그라운딩이란?

   <details><summary>정답 보기</summary>답을 제공된 근거에 기반하게 하는 것입니다.</details>

=== ch49-claude-master-guide-part15-epilogue-from-prompt-to-workspace
## 적용 과제

배운 것 중 이번 주에 적용할 한 가지와 확인 방법을 적으세요.

## 확인 문제

1. 도구가 바뀌어도 남는 역량은?

   <details><summary>정답 보기</summary>문제 정의와 검증 능력입니다.</details>
2. 다음 학습의 출발점은?

   <details><summary>정답 보기</summary>실제 업무의 작은 문제입니다.</details>

=== claude-code-70-tips-part1-agentic-mindset-and-basics
## 적용 과제

작업 전 계획을 먼저 요청하고 검토한 뒤 실행시켜 보세요.

## 확인 문제

1. 계획 검토의 이점은?

   <details><summary>정답 보기</summary>잘못된 접근을 코드 작성 전에 바로잡습니다.</details>
2. 한 세션의 범위는?

   <details><summary>정답 보기</summary>하나의 목표로 좁히는 것이 좋습니다.</details>

=== claude-code-70-tips-part2-productivity-and-context-mastery
## 적용 과제

자주 입력하는 지시를 재사용 가능한 명령이나 문서로 정리하세요.

## 확인 문제

1. 맥락이 길어지면?

   <details><summary>정답 보기</summary>요약하거나 새 세션으로 시작합니다.</details>
2. 완료 주장 확인은?

   <details><summary>정답 보기</summary>테스트를 실제로 실행합니다.</details>

=== claude-code-70-tips-part3-git-workflow-mcp-hooks-agents
## 적용 과제

기능 브랜치에서 작은 커밋 두 개로 작업해 보세요.

## 확인 문제

1. 작은 커밋의 장점은?

   <details><summary>정답 보기</summary>검토와 되돌리기가 쉽습니다.</details>
2. 푸시 전 확인은?

   <details><summary>정답 보기</summary>비밀값과 의도하지 않은 파일입니다.</details>

=== claude-code-70-tips-part4-automation-container-and-70-tips-cheatsheet
## 적용 과제

저장 후 자동 포맷처럼 안전한 자동화 하나를 설정하세요.

## 확인 문제

1. 자동화의 첫 대상은?

   <details><summary>정답 보기</summary>반복되고 되돌릴 수 있는 작업입니다.</details>
2. 권한 확인을 모두 끄면?

   <details><summary>정답 보기</summary>의도치 않은 삭제나 유출 위험이 커집니다.</details>

=== firebase-ai-logic-gemini-web-integration
## 적용 과제

클라이언트에서 AI를 호출할 때의 남용 방지책 두 가지를 적으세요.

## 확인 문제

1. 클라이언트 앱의 보호 수단은?

   <details><summary>정답 보기</summary>App Check와 사용량 제한 등입니다.</details>
2. 제공자 비밀 키를 앱에 넣으면?

   <details><summary>정답 보기</summary>추출되어 악용될 수 있습니다.</details>

=== gemini-15-pro-flash-api-overview-and-architecture
## 적용 과제

긴 문서 작업에서 전체 입력과 검색 후 입력의 장단점을 비교하세요. 최신 모델 목록은 공식 문서에서 확인합니다.

## 확인 문제

1. 긴 컨텍스트의 비용은?

   <details><summary>정답 보기</summary>토큰이 늘어 비용과 지연이 커집니다.</details>
2. 모델 선택 기준은?

   <details><summary>정답 보기</summary>품질, 속도, 비용입니다.</details>

=== gemini-context-caching-cost-reduction-strategies
## 적용 과제

반복해서 보내는 긴 자료를 식별하고 캐싱 대상으로 적으세요.

## 확인 문제

1. 캐싱이 유리한 경우는?

   <details><summary>정답 보기</summary>같은 긴 입력을 여러 번 쓸 때입니다.</details>
2. 함께 확인할 것은?

   <details><summary>정답 보기</summary>캐시 저장 비용과 만료 시간입니다.</details>

=== gemini-developer-cheatsheet-and-master-roadmap
## 적용 과제

자주 쓰는 호출 설정을 표로 정리하고 공식 문서와 대조하세요.

## 확인 문제

1. 치트시트의 주의점은?

   <details><summary>정답 보기</summary>버전에 따라 달라질 수 있습니다.</details>
2. 오류가 나면 먼저?

   <details><summary>정답 보기</summary>오류 메시지와 요청 값을 확인합니다.</details>

=== gemini-function-calling-and-tool-use-guide
## 적용 과제

환율 조회 함수 선언과 잘못된 인자 처리 규칙을 작성하세요.

## 확인 문제

1. 모델이 반환하는 것은?

   <details><summary>정답 보기</summary>호출할 함수 이름과 인자입니다.</details>
2. 인자 검증은?

   <details><summary>정답 보기</summary>실행 전에 애플리케이션이 합니다.</details>

=== gemini-multimodal-pdf-image-audio-parsing
## 적용 과제

같은 표를 이미지와 텍스트로 각각 넣어 추출 결과를 비교하세요.

## 확인 문제

1. 멀티모달이란?

   <details><summary>정답 보기</summary>글 외에 이미지, 음성 등도 처리하는 것입니다.</details>
2. 추출값 확인은?

   <details><summary>정답 보기</summary>원본과 대조합니다.</details>

=== gemini-python-sdk-realtime-streaming-agent
## 적용 과제

스트리밍 응답을 조각 단위로 출력하는 흐름을 의사코드로 쓰세요.

## 확인 문제

1. 스트리밍의 장점은?

   <details><summary>정답 보기</summary>첫 응답을 빨리 보여 줍니다.</details>
2. 중간에 끊기면?

   <details><summary>정답 보기</summary>부분 결과를 표시하고 재시도를 처리합니다.</details>

=== gemini-structured-output-json-schema
## 적용 과제

열거형 필드를 가진 스키마를 만들어 분류 결과를 받아 보세요.

## 확인 문제

1. enum의 효과는?

   <details><summary>정답 보기</summary>값을 정해진 후보로 제한합니다.</details>
2. 그래도 필요한 것은?

   <details><summary>정답 보기</summary>애플리케이션의 검증입니다.</details>

=== gemini-vertex-ai-enterprise-security-governance
## 적용 과제

데이터 위치, 접근 권한, 로그 보관 요구를 정리하세요.

## 확인 문제

1. 기업 환경의 인증 방식은?

   <details><summary>정답 보기</summary>서비스 계정 등 IAM 기반 인증을 씁니다.</details>
2. 서비스 계정 키는?

   <details><summary>정답 보기</summary>파일 배포를 피하고 최소 권한을 줍니다.</details>

=== google-ai-studio-system-instructions-and-prompt-tuning
## 적용 과제

시스템 지침을 바꿔 같은 질문 세 개의 결과를 비교하세요.

## 확인 문제

1. 시스템 지침의 용도는?

   <details><summary>정답 보기</summary>전체 대화에 적용할 규칙을 정합니다.</details>
2. 실험 결과를 코드로 옮길 때는?

   <details><summary>정답 보기</summary>키를 분리하고 설정값을 함께 기록합니다.</details>
