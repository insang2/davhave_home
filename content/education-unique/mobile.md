=== ch01
- Android Studio, SDK, JDK, Gradle의 버전 조합이 맞아야 빌드됩니다. 최신 권장 버전은 공식 호환표에서 확인합니다.
- `compileSdk`는 컴파일 기준, `targetSdk`는 동작 정책 기준, `minSdk`는 설치 가능한 최저 버전입니다.
- 에뮬레이터는 하드웨어 가속을 켜고, 배포 전에는 실제 기기에서도 확인합니다.
=== ch02
- `AndroidManifest.xml`은 컴포넌트와 권한을 선언합니다. 선언하지 않은 액티비티는 실행할 수 없습니다.
- 빌드 스크립트는 프로젝트 수준과 모듈 수준으로 나뉘며 의존성은 모듈에 선언합니다.
- 코드(`java`/`kotlin`)와 리소스(`res`)를 분리하고, 서명 키와 비밀값은 저장소에 올리지 않습니다.
=== ch03
- `val`은 재할당 불가, `var`는 가능합니다. `val` 리스트도 내부 객체는 바뀔 수 있습니다.
- `String?`만 null을 담습니다. `?.`는 안전 호출, `?:`는 기본값, `!!`는 NPE 위험이 있어 피합니다.
- `when`은 값을 반환하는 식으로도 쓰며, 식일 때는 모든 경우를 다뤄야 합니다.
=== ch04
- 클래스는 기본이 `final`이라 상속하려면 `open`이 필요합니다.
- `data class`는 주 생성자 속성으로 `equals`·`hashCode`·`copy`를 만듭니다. 본문에 선언한 속성은 비교에서 빠집니다.
- 인터페이스는 여러 개 구현할 수 있고 기본 구현을 가질 수 있습니다. `object`는 싱글턴입니다.
=== ch05
- 마지막 인자가 함수면 괄호 밖 람다로 씁니다. 확장 함수는 클래스를 고치지 않고 호출 문법만 더하며 정적으로 결정됩니다.
- 수신 객체가 `this`인 것은 `run`·`with`·`apply`, `it`인 것은 `let`·`also`입니다.
- 반환값이 객체 자신인 것은 `apply`·`also`, 람다 결과인 것은 `let`·`run`·`with`입니다.
=== ch06
- View는 화면 요소, ViewGroup은 View를 담는 컨테이너입니다.
- `dp`는 화면 밀도에 독립적인 길이, `sp`는 글꼴 크기 설정까지 반영하는 단위입니다.
- 이미지 버튼에는 `contentDescription`을, 입력창에는 알맞은 `inputType`을 지정합니다.
=== ch07
- LinearLayout은 한 방향 배치와 `layout_weight`, FrameLayout은 겹침, RelativeLayout은 상대 위치에 씁니다.
- ConstraintLayout은 각 View에 가로·세로 제약이 필요합니다. `0dp`는 제약에 맞춰 늘어납니다.
- 중첩이 깊으면 측정 비용이 커지므로 평평한 구조를 선호합니다.
=== ch08
- 리스너는 인터페이스이며 메서드가 하나면 람다로 씁니다.
- 터치 콜백의 반환값 `true`는 이벤트를 소비했다는 뜻이라 이후 클릭 처리에 영향을 줍니다.
- 메인 스레드에서 오래 걸리는 일을 하면 ANR이 납니다. 무거운 작업은 코루틴의 적절한 디스패처로 옮깁니다.
=== ch09
- `values-ko`, `drawable-night`처럼 **한정자** 폴더를 두면 기기 설정에 맞는 리소스가 선택됩니다.
- 문자열은 코드에 직접 쓰지 말고 `strings.xml`에 두어 번역과 접근성에 대비합니다.
- 서식 인자는 `%1$s`처럼 위치를 지정하면 언어별 어순 변경에 대응합니다.
=== ch10
- Toast는 짧은 안내, AlertDialog는 결정이 필요한 확인에 씁니다.
- Android 8.0부터 알림에는 **채널**이 필요하고, Android 13부터는 `POST_NOTIFICATIONS` 런타임 권한이 필요합니다.
- 화면 회전에도 유지할 대화상자는 `DialogFragment`를 씁니다.
=== ch11
- ViewBinding은 `findViewById` 없이 타입 안전하게 View에 접근합니다. Fragment에서는 `onDestroyView`에서 참조를 비웁니다.
- Fragment의 View 수명은 Fragment보다 짧으므로 관찰에는 `viewLifecycleOwner`를 씁니다.
- RecyclerView는 ViewHolder를 재사용하며, 변경 반영은 `ListAdapter`와 `DiffUtil`이 효율적입니다.
=== ch12
- 테마의 색 역할(`colorPrimary`, `colorSurface` 등)을 쓰면 다크 모드 전환이 일관됩니다.
- DrawerLayout은 측면 메뉴, Toolbar는 앱 바, FloatingActionButton은 화면의 주요 동작에 씁니다.
- 터치 영역은 최소 48dp를 권장합니다.
=== ch13
- 일반적 순서는 `onCreate → onStart → onResume → onPause → onStop → onDestroy`입니다. `onDestroy` 호출은 보장되지 않습니다.
- 명시적 인텐트는 대상 클래스를, 암시적 인텐트는 동작과 데이터를 지정합니다.
- Android 12부터 인텐트 필터가 있는 컴포넌트는 `android:exported`를 명시해야 합니다.
=== ch14
- 정적 리시버는 매니페스트에, 동적 리시버는 코드에서 등록하고 해제합니다.
- Android 8.0 이상은 대부분의 암시적 브로드캐스트를 정적 리시버로 받을 수 없습니다.
- `onReceive`는 메인 스레드에서 짧게 끝내고, 긴 작업은 WorkManager 등에 맡깁니다.
=== ch15
- Foreground Service는 알림을 표시해야 하며 최신 버전에서는 서비스 유형 선언이 필요합니다.
- 나중에 실행돼도 반드시 처리해야 하는 작업은 WorkManager가 적합합니다.
- Bound Service는 `onBind`로 연결하며 클라이언트가 모두 해제하면 종료될 수 있습니다.
=== ch16
- 콘텐츠 프로바이더는 `content://` URI로 앱 사이에 데이터를 제공합니다.
- `ContentResolver.query`의 Cursor는 `use`로 닫고, 큰 조회는 메인 스레드 밖에서 합니다.
- 사진 선택만 필요하면 Photo Picker를 쓰면 저장소 권한을 요청하지 않아도 됩니다.
=== ch17
- 작은 설정값은 DataStore, 구조화된 데이터는 Room에 저장합니다.
- Room은 컴파일 때 SQL을 검사합니다. 스키마를 바꾸면 버전을 올리고 마이그레이션을 제공합니다.
- 토큰 같은 민감값은 평문 저장을 피하고 Android Keystore 기반 암호화를 검토합니다.
=== ch18
- Retrofit은 인터페이스 선언으로 HTTP 호출을 만들고 OkHttp가 연결과 타임아웃을 담당합니다.
- `suspend` 함수로 선언하면 코루틴에서 호출합니다. HTTP 오류 코드와 네트워크 예외를 각각 처리합니다.
- `INTERNET` 권한이 필요하며 평문 HTTP는 기본적으로 차단됩니다.
=== ch19
- 대략 위치와 정밀 위치 권한이 나뉘며 사용자는 대략만 허용할 수 있습니다.
- 백그라운드 위치는 별도 권한과 정책 심사 대상입니다.
- 지도 API 키는 패키지 이름과 서명 지문으로 사용을 제한하고, 위치 갱신은 화면을 벗어나면 중지합니다.
=== ch20
- `google-services.json`은 앱 식별 설정이며, 데이터 보호는 보안 규칙과 인증으로 합니다.
- Firebase Auth는 이메일, Google 등 여러 로그인 방식을 제공하고 로그인 상태를 유지합니다.
- 서버에서는 클라이언트가 보낸 UID를 믿지 말고 ID 토큰을 검증합니다.
=== ch21
- Firestore는 컬렉션-문서 구조이며 질의 조합에 따라 색인이 필요합니다.
- Storage 파일 접근도 보안 규칙으로 제한합니다. 테스트 모드 규칙을 운영에 남기지 않습니다.
- FCM 토큰은 바뀔 수 있어 `onNewToken`에서 서버에 갱신합니다.
