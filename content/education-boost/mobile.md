=== ch01-android-studio-and-development-environment
## 실습

```kotlin
// app/build.gradle.kts 에서 SDK 설정 확인
android {
    compileSdk = 35
    defaultConfig {
        minSdk = 24
        targetSdk = 35
    }
}
```

새 프로젝트를 만든 뒤 `minSdk`를 24에서 29로 바꿔 동기화하고, 실행 가능한 에뮬레이터 목록이 어떻게 달라지는지 확인하세요.

## 확인 문제

1. `minSdk`와 `targetSdk`의 차이는?

   <details><summary>정답 보기</summary>`minSdk`는 설치 가능한 최저 버전, `targetSdk`는 그 버전의 동작 방식을 전제로 테스트했다는 선언입니다.</details>
2. AVD란?

   <details><summary>정답 보기</summary>에뮬레이터가 사용하는 가상 기기 설정입니다.</details>

=== ch02-android-app-architecture-and-project-structure
## 실습

```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <uses-permission android:name="android.permission.INTERNET" />
    <application android:label="@string/app_name">
        <activity android:name=".MainActivity" android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
```

`intent-filter`를 지우고 실행하면 런처에 아이콘이 나타나지 않습니다. 확인한 뒤 되돌리세요.

## 확인 문제

1. 런처에서 시작할 액티비티는 어떻게 지정하나요?

   <details><summary>정답 보기</summary>`MAIN` 액션과 `LAUNCHER` 카테고리를 가진 intent-filter로 지정합니다.</details>
2. `exported="true"`의 의미는?

   <details><summary>정답 보기</summary>다른 앱이나 시스템이 그 컴포넌트를 실행할 수 있다는 뜻입니다.</details>

=== ch03-kotlin-fundamentals-syntax-and-control-flow
## 실습

```kotlin
fun grade(score: Int?): String = when {
    score == null -> "미응시"
    score >= 90 -> "A"
    score >= 80 -> "B"
    else -> "C"
}

fun main() {
    val scores = listOf(95, 83, null, 40)
    for ((i, s) in scores.withIndex()) println("${i + 1}번: ${grade(s)}")
}
```

`score >= 90` 분기를 아래로 옮기면 결과가 어떻게 달라지는지 예측한 뒤 실행하세요.

## 확인 문제

1. `val`과 `var`의 차이는?

   <details><summary>정답 보기</summary>`val`은 재할당할 수 없고 `var`는 할 수 있습니다.</details>
2. `Int`와 `Int?`의 차이는?

   <details><summary>정답 보기</summary>`Int?`는 null을 담을 수 있어 사용 전에 검사해야 합니다.</details>

=== ch04-kotlin-object-oriented-programming
## 실습

```kotlin
interface Shape { fun area(): Double }
data class Rect(val w: Double, val h: Double) : Shape { override fun area() = w * h }
class Circle(private val r: Double) : Shape { override fun area() = Math.PI * r * r }

fun main() {
    val shapes: List<Shape> = listOf(Rect(2.0, 3.0), Circle(1.0))
    shapes.forEach { println("%.2f".format(it.area())) }
    println(Rect(1.0, 1.0) == Rect(1.0, 1.0))
}
```

삼각형 클래스를 추가해 `shapes`에 넣어 보세요. 호출부는 고치지 않아도 됩니다.

## 확인 문제

1. `data class`가 자동으로 만드는 것은?

   <details><summary>정답 보기</summary>`equals`, `hashCode`, `toString`, `copy` 등입니다.</details>
2. 코틀린 클래스를 상속하려면?

   <details><summary>정답 보기</summary>부모 클래스에 `open`이 있어야 합니다. 기본은 `final`입니다.</details>

=== ch05-kotlin-advanced-features-lambdas-and-scope-functions
## 실습

```kotlin
data class User(var name: String, var age: Int)
fun String.masked() = first() + "*".repeat(length - 1)

fun main() {
    val u = User("홍길동", 20).apply { age += 1 }
    val label = u.let { "${it.name.masked()} (${it.age})" }
    println(label)
    println(listOf(1, 2, 3, 4).filter { it % 2 == 0 }.map { it * it })
}
```

`apply`를 `let`으로 바꾸면 `u`의 타입이 무엇이 되는지 확인하세요.

## 확인 문제

1. `apply`와 `let`의 반환값 차이는?

   <details><summary>정답 보기</summary>`apply`는 객체 자신을, `let`은 람다의 마지막 값을 반환합니다.</details>
2. 확장 함수는 원래 클래스를 수정하나요?

   <details><summary>정답 보기</summary>아니요. 정적으로 해석되는 함수일 뿐입니다.</details>

=== ch06-view-components-and-ui-elements
## 실습

```xml
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="16dp">
    <EditText android:id="@+id/name" android:layout_width="match_parent"
        android:layout_height="wrap_content" android:hint="이름" android:inputType="textPersonName" />
    <Button android:id="@+id/greet" android:layout_width="wrap_content"
        android:layout_height="wrap_content" android:text="인사" />
    <TextView android:id="@+id/result" android:layout_width="wrap_content"
        android:layout_height="wrap_content" android:textSize="18sp" />
</LinearLayout>
```

`visibility`를 `invisible`과 `gone`으로 각각 바꿔 배치 차이를 비교하세요.

## 확인 문제

1. `dp`와 `sp`는 언제 쓰나요?

   <details><summary>정답 보기</summary>크기·여백은 `dp`, 글자 크기는 사용자 글꼴 설정을 따르는 `sp`를 씁니다.</details>
2. `invisible`과 `gone`의 차이는?

   <details><summary>정답 보기</summary>`invisible`은 자리를 차지하고 `gone`은 차지하지 않습니다.</details>

=== ch07-layout-managers-and-constraint-layout
## 실습

```xml
<androidx.constraintlayout.widget.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent" android:layout_height="match_parent">
    <Button android:id="@+id/ok" android:layout_width="0dp" android:layout_height="wrap_content"
        android:text="확인" app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintEnd_toEndOf="parent" app:layout_constraintBottom_toBottomOf="parent" />
</androidx.constraintlayout.widget.ConstraintLayout>
```

`layout_width`를 `wrap_content`로 바꾸면 버튼이 가운데 정렬되는 이유를 설명해 보세요.

## 확인 문제

1. ConstraintLayout에서 `0dp`의 의미는?

   <details><summary>정답 보기</summary>양쪽 제약 사이를 채웁니다(match constraint).</details>
2. 중첩 레이아웃을 줄이면 좋은 점은?

   <details><summary>정답 보기</summary>측정·배치 비용이 줄고 구조가 단순해집니다.</details>

=== ch08-user-event-handling-and-listeners
## 실습

```kotlin
class MainActivity : AppCompatActivity() {
    private var count = 0
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        val button = findViewById<Button>(R.id.greet)
        button.setOnClickListener { button.text = "${++count}번 클릭" }
        button.setOnLongClickListener { count = 0; button.text = "초기화"; true }
    }
}
```

롱클릭 리스너의 `true`를 `false`로 바꾸면 클릭 이벤트도 이어서 발생하는지 확인하세요.

## 확인 문제

1. 리스너의 Boolean 반환값 의미는?

   <details><summary>정답 보기</summary>`true`면 이벤트를 소비해 더 전달하지 않습니다.</details>
2. 화면을 회전하면 `count`가 0이 되는 이유는?

   <details><summary>정답 보기</summary>액티비티가 다시 생성되기 때문입니다. `ViewModel`이나 저장 상태로 보존합니다.</details>

=== ch09-android-resource-management
## 실습

```xml
<!-- res/values/strings.xml -->
<resources>
    <string name="welcome">%1$s님, 환영합니다</string>
</resources>

<!-- res/values-en/strings.xml -->
<resources>
    <string name="welcome">Welcome, %1$s</string>
</resources>
```

코드에서 `getString(R.string.welcome, "하늘")`을 호출하고 기기 언어를 바꿔 결과를 비교하세요.

## 확인 문제

1. 문자열을 코드에 직접 쓰지 않는 이유는?

   <details><summary>정답 보기</summary>번역과 일괄 수정이 쉬워집니다.</details>
2. `values-night`는 언제 쓰이나요?

   <details><summary>정답 보기</summary>다크 모드일 때 선택됩니다.</details>

=== ch10-dialogs-toast-and-system-notifications
## 실습

```kotlin
AlertDialog.Builder(this)
    .setTitle("삭제할까요?")
    .setMessage("되돌릴 수 없습니다.")
    .setPositiveButton("삭제") { _, _ -> Toast.makeText(this, "삭제됨", Toast.LENGTH_SHORT).show() }
    .setNegativeButton("취소", null)
    .show()
```

위 코드를 버튼 클릭에 연결하세요. 알림을 추가한다면 Android 8.0부터 알림 채널, 13부터 `POST_NOTIFICATIONS` 권한이 필요합니다.

## 확인 문제

1. Toast와 Dialog는 언제 구분해 쓰나요?

   <details><summary>정답 보기</summary>확인이 필요 없으면 Toast, 사용자의 선택이 필요하면 Dialog입니다.</details>
2. 알림 채널이 없으면?

   <details><summary>정답 보기</summary>Android 8.0 이상에서는 알림이 표시되지 않습니다.</details>

=== ch11-android-jetpack-viewbinding-fragment-recyclerview
## 실습

```kotlin
class NameAdapter(private val names: List<String>) : RecyclerView.Adapter<NameAdapter.VH>() {
    class VH(val text: TextView) : RecyclerView.ViewHolder(text)
    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int) = VH(
        LayoutInflater.from(parent.context).inflate(android.R.layout.simple_list_item_1, parent, false) as TextView)
    override fun onBindViewHolder(holder: VH, position: Int) { holder.text.text = names[position] }
    override fun getItemCount() = names.size
}
```

1,000개 항목을 넣고 `onCreateViewHolder`에 로그를 남겨 호출 횟수를 확인하세요.

## 확인 문제

1. RecyclerView가 효율적인 이유는?

   <details><summary>정답 보기</summary>화면 밖으로 나간 ViewHolder를 재사용합니다.</details>
2. Fragment에서 바인딩을 `onDestroyView`에서 비우는 이유는?

   <details><summary>정답 보기</summary>뷰가 Fragment보다 먼저 사라져 누수가 생길 수 있기 때문입니다.</details>

=== ch12-material-design-3-components
## 실습

```xml
<com.google.android.material.textfield.TextInputLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent" android:layout_height="wrap_content"
    android:hint="이메일">
    <com.google.android.material.textfield.TextInputEditText
        android:layout_width="match_parent" android:layout_height="wrap_content"
        android:inputType="textEmailAddress" />
</com.google.android.material.textfield.TextInputLayout>
```

코드에서 `TextInputLayout.error`를 설정해 형식 오류 안내를 표시해 보세요.

## 확인 문제

1. Material 3 테마의 부모는 보통 무엇인가요?

   <details><summary>정답 보기</summary>`Theme.Material3` 계열입니다.</details>
2. 색을 직접 지정하지 않고 테마 속성을 쓰는 이유는?

   <details><summary>정답 보기</summary>다크 모드와 동적 색상에 자동으로 대응합니다.</details>

=== ch13-activity-component-and-intent-filters
## 실습

```kotlin
// 보내는 쪽
startActivity(Intent(this, DetailActivity::class.java).putExtra("id", 42))

// DetailActivity
val id = intent.getIntExtra("id", -1)
Log.d("Life", "onCreate id=$id")
```

`onStart`, `onResume`, `onPause`, `onStop`에도 로그를 넣고 화면 이동과 뒤로 가기 때의 순서를 적어 보세요.

## 확인 문제

1. A에서 B를 열 때 먼저 호출되는 것은?

   <details><summary>정답 보기</summary>A의 `onPause`가 B의 `onCreate`보다 먼저입니다.</details>
2. 암시적 인텐트란?

   <details><summary>정답 보기</summary>대상 클래스 대신 액션과 데이터로 처리할 앱을 찾는 인텐트입니다.</details>

=== ch14-broadcast-receiver-component
## 실습

```kotlin
private val power = object : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) { Log.d("Rx", intent.action.orEmpty()) }
}

override fun onStart() {
    super.onStart()
    registerReceiver(power, IntentFilter(Intent.ACTION_POWER_CONNECTED))
}
override fun onStop() {
    unregisterReceiver(power)
    super.onStop()
}
```

에뮬레이터의 배터리 설정에서 충전기를 연결해 로그를 확인하세요.

## 확인 문제

1. 동적 리시버를 해제하지 않으면?

   <details><summary>정답 보기</summary>액티비티 참조가 남아 누수가 됩니다.</details>
2. `onReceive`에서 오래 걸리는 작업을 하면 안 되는 이유는?

   <details><summary>정답 보기</summary>메인 스레드에서 실행되어 ANR이 날 수 있습니다. WorkManager로 넘깁니다.</details>

=== ch15-service-component-and-background-processing
## 실습

```kotlin
class SyncWorker(ctx: Context, params: WorkerParameters) : CoroutineWorker(ctx, params) {
    override suspend fun doWork(): Result {
        Log.d("Sync", "동기화 실행")
        return Result.success()
    }
}

WorkManager.getInstance(context).enqueue(OneTimeWorkRequestBuilder<SyncWorker>().build())
```

`Constraints`로 네트워크 연결을 요구하게 한 뒤 비행기 모드에서 실행 시점을 확인하세요.

## 확인 문제

1. 포그라운드 서비스에 꼭 필요한 것은?

   <details><summary>정답 보기</summary>사용자에게 보이는 알림입니다.</details>
2. 지연 가능한 백그라운드 작업에 권장되는 것은?

   <details><summary>정답 보기</summary>WorkManager입니다.</details>

=== ch16-content-provider-component
## 실습

```kotlin
val projection = arrayOf(MediaStore.Images.Media.DISPLAY_NAME)
contentResolver.query(
    MediaStore.Images.Media.EXTERNAL_CONTENT_URI, projection, null, null,
    "${MediaStore.Images.Media.DATE_ADDED} DESC"
)?.use { c ->
    while (c.moveToNext()) Log.d("Photo", c.getString(0))
}
```

실행 전에 사진 읽기 권한(Android 13 이상은 `READ_MEDIA_IMAGES`)을 요청하세요.

## 확인 문제

1. 콘텐츠 URI의 형식은?

   <details><summary>정답 보기</summary>`content://authority/path` 입니다.</details>
2. `use`를 쓰는 이유는?

   <details><summary>정답 보기</summary>블록이 끝나면 Cursor를 자동으로 닫습니다.</details>

=== ch17-data-storage-sharedpreferences-datastore-room-orm
## 실습

```kotlin
@Entity data class Memo(@PrimaryKey(autoGenerate = true) val id: Long = 0, val text: String)

@Dao interface MemoDao {
    @Query("SELECT * FROM Memo ORDER BY id DESC") fun all(): Flow<List<Memo>>
    @Insert suspend fun add(memo: Memo)
}

@Database(entities = [Memo::class], version = 1)
abstract class AppDb : RoomDatabase() { abstract fun memos(): MemoDao }
```

메모를 추가하면 `Flow`를 수집하는 목록이 저절로 갱신되는지 확인하세요.

## 확인 문제

1. DataStore와 Room은 어떻게 나눠 쓰나요?

   <details><summary>정답 보기</summary>간단한 키-값 설정은 DataStore, 구조화된 데이터와 질의는 Room입니다.</details>
2. DB 작업을 메인 스레드에서 하지 않는 이유는?

   <details><summary>정답 보기</summary>화면이 멈추기 때문입니다.</details>

=== ch18-network-programming-retrofit2-and-coroutines
## 실습

```kotlin
data class Todo(val id: Int, val title: String, val completed: Boolean)
interface Api { @GET("todos/{id}") suspend fun todo(@Path("id") id: Int): Todo }

lifecycleScope.launch {
    runCatching { api.todo(1) }
        .onSuccess { Log.d("Net", it.title) }
        .onFailure { Log.e("Net", "요청 실패", it) }
}
```

존재하지 않는 id를 요청해 실패 분기를 확인하세요. `runCatching`은 코루틴 취소 예외도 잡으므로 실제 앱에서는 다시 던져야 합니다.

## 확인 문제

1. `suspend` 함수의 특징은?

   <details><summary>정답 보기</summary>스레드를 막지 않고 중단했다가 재개할 수 있습니다.</details>
2. HTTP 평문 통신이 기본 차단되는 버전부터의 대책은?

   <details><summary>정답 보기</summary>HTTPS를 씁니다(Android 9부터 기본 차단).</details>

=== ch19-location-based-services-and-google-maps
## 실습

```kotlin
val client = LocationServices.getFusedLocationProviderClient(this)
if (checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED) {
    client.lastLocation.addOnSuccessListener { loc ->
        Log.d("Loc", loc?.let { "${it.latitude}, ${it.longitude}" } ?: "위치 없음")
    }
}
```

에뮬레이터의 위치를 바꿔 보고, `lastLocation`이 null인 경우를 처리하세요.

## 확인 문제

1. 정확한 위치와 대략적 위치 권한의 이름은?

   <details><summary>정답 보기</summary>`ACCESS_FINE_LOCATION`과 `ACCESS_COARSE_LOCATION`입니다.</details>
2. `lastLocation`이 null일 수 있는 이유는?

   <details><summary>정답 보기</summary>아직 확정된 위치가 없을 수 있기 때문입니다.</details>

=== ch20-firebase-integration-and-authentication
## 실습

```kotlin
val auth = Firebase.auth
auth.signInWithEmailAndPassword(email, password)
    .addOnSuccessListener { Log.d("Auth", "로그인: ${it.user?.uid}") }
    .addOnFailureListener { Log.w("Auth", "실패", it) }
```

테스트 계정은 Firebase 콘솔에서 만들고, 비밀번호를 코드나 저장소에 적지 마세요.

## 확인 문제

1. `google-services.json`의 역할은?

   <details><summary>정답 보기</summary>앱을 Firebase 프로젝트에 연결하는 설정 파일입니다.</details>
2. 로그인 상태 유지는 무엇으로 확인하나요?

   <details><summary>정답 보기</summary>`Firebase.auth.currentUser`입니다.</details>

=== ch21-cloud-firestore-firebase-storage-and-fcm
## 실습

```kotlin
val db = Firebase.firestore
db.collection("memos").add(mapOf("owner" to Firebase.auth.uid, "text" to "첫 메모"))
db.collection("memos").whereEqualTo("owner", Firebase.auth.uid)
    .addSnapshotListener { snap, e ->
        if (e == null) snap?.forEach { Log.d("Memo", it.getString("text").orEmpty()) }
    }
```

보안 규칙에서 `request.auth.uid == resource.data.owner`를 검사하고, 다른 계정으로 읽기가 거부되는지 확인하세요.

## 확인 문제

1. Firestore의 데이터 단위는?

   <details><summary>정답 보기</summary>컬렉션 안의 문서입니다.</details>
2. 클라이언트 코드의 조건만으로 데이터가 보호되나요?

   <details><summary>정답 보기</summary>아니요. 서버의 보안 규칙이 있어야 합니다.</details>
