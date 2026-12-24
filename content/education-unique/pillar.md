=== ch01-ai-llm-introduction
> **LLM(거대언어모델)**이란 대량의 글로 학습해 다음에 올 토큰을 예측하는 방식으로 문장을 만드는 AI 모델입니다. **생성형 AI**는 LLM처럼 새 콘텐츠를 만드는 AI를 통틀어 말합니다.
---table
| 구분 | 규칙 기반 프로그램 | 전통적 머신러닝 | LLM |
|---|---|---|---|
| 동작 근거 | 사람이 쓴 규칙 | 특정 과제 데이터로 학습 | 대규모 말뭉치로 사전 학습 |
| 새 과제 | 코드 수정 | 다시 학습 | 지시(프롬프트)로 대응 |
| 주의점 | 예외 누락 | 데이터 편향 | 환각, 비용 |
---src
- [Google 머신러닝 단기집중과정: LLM](https://developers.google.com/machine-learning/crash-course/llm)
- [Google Colab](https://colab.google/)
=== ch01-algorithm-complexity-time-space-big-o
> **Big-O 표기법**이란 입력 크기 n이 커질 때 알고리즘의 실행 시간이나 메모리가 늘어나는 속도의 상한을 나타내는 표기입니다.
---table
| 복잡도 | 예 | n이 10배가 되면 연산은 |
|---|---|---|
| O(1) | 배열 인덱스 접근 | 그대로 |
| O(log n) | 이진 탐색 | 약간 증가 |
| O(n) | 선형 탐색 | 약 10배 |
| O(n log n) | 병합 정렬 | 10배보다 조금 더 |
| O(n²) | 이중 반복문 비교 | 약 100배 |
---src
- [Big-O Cheat Sheet](https://www.bigocheatsheet.com/)
- [Python 자료형별 시간 복잡도](https://wiki.python.org/moin/TimeComplexity)
=== ch01-arduino-introduction
> **아두이노**란 마이크로컨트롤러 보드와 개발 도구(IDE)를 함께 제공하는 오픈소스 전자 플랫폼입니다.
---table
| 구분 | 아두이노 Uno(마이크로컨트롤러) | 라즈베리 파이(단일 보드 컴퓨터) |
|---|---|---|
| 운영체제 | 없음, 프로그램 하나를 반복 실행 | 리눅스 등 |
| 강점 | 센서·모터의 실시간 제어 | 네트워크, 영상, 여러 작업 |
| 언어 | C++ 계열 | Python 등 다양 |
---src
- [Arduino 공식 문서](https://docs.arduino.cc/)
=== ch01-c-intro
> **C 언어**란 메모리를 직접 다룰 수 있고 기계어로 컴파일되는 절차적 프로그래밍 언어입니다.
---table
| 구분 | C | Python |
|---|---|---|
| 실행 방식 | 컴파일 후 실행 | 인터프리터(바이트코드) |
| 타입 결정 | 컴파일 시점 | 실행 시점 |
| 메모리 관리 | 직접 할당·해제 | 자동 |
| 주 용도 | 시스템, 임베디드 | 자동화, 데이터, 웹 |
---src
- [cppreference: C](https://en.cppreference.com/w/c)
- [GCC 문서](https://gcc.gnu.org/onlinedocs/)
=== ch01-ds-introduction-and-time-complexity
> **자료구조**란 데이터를 저장하고 꺼내는 연산이 효율적이도록 조직하는 방법입니다.
---table
| 자료구조 | 탐색 | 삽입·삭제 | 쓰는 곳 |
|---|---|---|---|
| 배열 | 인덱스 O(1), 값 O(n) | 중간 O(n) | 순서 있는 목록 |
| 연결 리스트 | O(n) | 위치를 알면 O(1) | 잦은 삽입·삭제 |
| 해시 테이블 | 평균 O(1) | 평균 O(1) | 키로 찾기 |
| 균형 이진 탐색 트리 | O(log n) | O(log n) | 정렬 유지 |
---src
- [Python 자료구조 튜토리얼](https://docs.python.org/ko/3/tutorial/datastructures.html)
=== ch01-database-concepts-and-architecture
> **DBMS(데이터베이스 관리 시스템)**란 데이터의 저장, 검색, 동시 접근, 복구를 관리하는 소프트웨어입니다.
---table
| 구분 | 파일 처리 | DBMS |
|---|---|---|
| 중복 | 프로그램마다 중복되기 쉬움 | 통합 관리 |
| 동시 접근 | 직접 구현 | 트랜잭션과 잠금 |
| 장애 복구 | 직접 구현 | 로그 기반 복구 |
| 접근 방법 | 파일 형식에 의존 | SQL |
---src
- [SQLite 문서](https://www.sqlite.org/docs.html)
- [PostgreSQL 문서](https://www.postgresql.org/docs/current/)
=== ch01-web-history-and-html5
> **HTML**이란 웹 문서의 구조와 의미를 표시하는 마크업 언어입니다. 현재 표준은 WHATWG의 HTML Living Standard이며 HTML5라는 이름으로도 부릅니다.
---table
| 기술 | 맡는 일 |
|---|---|
| HTML | 문서의 구조와 의미 |
| CSS | 모양과 배치 |
| JavaScript | 동작과 상호작용 |
---src
- [HTML Living Standard](https://html.spec.whatwg.org/)
- [MDN HTML](https://developer.mozilla.org/ko/docs/Web/HTML)
=== ch01-java-introduction-and-jvm
> **JVM(자바 가상 머신)**이란 자바 바이트코드를 각 운영체제에서 실행해 주는 런타임입니다.
---table
| 구성 | 포함 내용 | 용도 |
|---|---|---|
| JVM | 바이트코드 실행 엔진 | 실행 |
| JRE | JVM과 표준 라이브러리 | 실행 환경 |
| JDK | 컴파일러(javac)와 도구, 실행 환경 | 개발 |
---src
- [Oracle Java 문서](https://docs.oracle.com/en/java/)
- [OpenJDK](https://openjdk.org/)
=== digital-marketing-fundamentals-and-audience-persona
> **디지털 마케팅**이란 검색, 소셜, 이메일 같은 디지털 채널에서 고객에게 도달하고 반응을 측정해 개선하는 활동입니다.
---table
| 매체 구분 | 뜻 | 예 |
|---|---|---|
| Owned | 직접 소유한 채널 | 웹사이트, 뉴스레터 |
| Paid | 비용을 내고 노출 | 검색 광고, 디스플레이 |
| Earned | 남이 자발적으로 언급 | 리뷰, 기사, 공유 |
---src
- [Google 검색 SEO 기본 가이드](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=ko)
=== ch01-android-studio-and-development-environment
> **Android Studio**란 구글이 제공하는 안드로이드 앱 공식 통합 개발 환경(IDE)입니다.
---table
| 설정값 | 의미 |
|---|---|
| minSdk | 설치할 수 있는 가장 낮은 안드로이드 버전 |
| targetSdk | 앱이 동작을 맞춘 버전 |
| compileSdk | 컴파일할 때 쓰는 API 버전 |
---src
- [Android Studio 다운로드와 문서](https://developer.android.com/studio)
=== ch01-python-introduction-and-interpreter
> **CPython**이란 C로 작성된 파이썬의 표준 구현체로, 소스 코드를 바이트코드로 바꾼 뒤 실행합니다.
---table
| 구현 | 특징 |
|---|---|
| CPython | 표준 구현, C 확장 호환 |
| PyPy | JIT 컴파일로 반복 연산이 빠른 경우가 많음 |
| MicroPython | 마이크로컨트롤러용 경량 구현 |
---src
- [Python 공식 문서](https://docs.python.org/ko/3/)
- [PyPy](https://pypy.org/)
=== ch01-systems-and-software-engineering
> **소프트웨어 공학**이란 요구 분석부터 설계, 구현, 시험, 유지보수까지를 체계적이고 측정 가능한 방법으로 수행하는 학문입니다.
---table
| 구분 | 폭포수 | 애자일 |
|---|---|---|
| 진행 | 단계를 순서대로 | 짧은 주기 반복 |
| 요구 변경 | 비용이 큼 | 주기마다 반영 |
| 맞는 상황 | 요구가 고정, 인증 문서 필요 | 요구가 자주 바뀜 |
---src
- [SWEBOK(IEEE Computer Society)](https://www.computer.org/education/bodies-of-knowledge/software-engineering)
- [애자일 선언](https://agilemanifesto.org/iso/ko/manifesto.html)
