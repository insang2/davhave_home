=== ch01-java-introduction-and-jvm
## 실습

```java
public class Main {
    public static void main(String[] args) throws Exception {
        System.out.println("Hello, Java " + System.getProperty("java.version"));
    }
}
```

`javac Main.java && java Main`으로 실행하고 생성된 `.class` 파일을 확인하세요.

## 확인 문제

1. 바이트코드를 실행하는 것은?

   <details><summary>정답 보기</summary>JVM입니다.</details>
2. JDK와 JRE의 차이는?

   <details><summary>정답 보기</summary>JDK에는 컴파일러 등 개발 도구가 포함됩니다.</details>

=== ch01-jvm과-자바의-특징
## 실습

```java
public class Main {
    public static void main(String[] args) throws Exception {
        Runtime rt = Runtime.getRuntime();
        System.out.println("코어 " + rt.availableProcessors());
        System.out.println("최대 힙 MB " + rt.maxMemory() / 1024 / 1024);
    }
}
```

`java -Xmx64m Main`으로 실행해 최대 힙이 달라지는지 확인하세요.

## 확인 문제

1. 가비지 컬렉션이 회수하는 것은?

   <details><summary>정답 보기</summary>더 이상 도달할 수 없는 객체입니다.</details>
2. JIT 컴파일러의 역할은?

   <details><summary>정답 보기</summary>자주 실행되는 바이트코드를 기계어로 바꿉니다.</details>

=== ch02-java-basics-data-types-operators
## 실습

```java
public class Main {
    public static void main(String[] args) throws Exception {
        int big = Integer.MAX_VALUE;
        System.out.println(big + 1);
        System.out.println(7 / 2 + " " + 7 / 2.0);
        System.out.println(0.1 + 0.2 == 0.3);
    }
}
```

`long`으로 바꿔 오버플로가 사라지는지 확인하세요.

## 확인 문제

1. int 오버플로의 결과는?

   <details><summary>정답 보기</summary>예외 없이 값이 순환합니다.</details>
2. 금액 계산에 권장되는 타입은?

   <details><summary>정답 보기</summary>BigDecimal 또는 정수 단위입니다.</details>

=== ch02-변수와-자료형-완벽-이해
## 실습

```java
public class Main {
    public static void main(String[] args) throws Exception {
        Integer a = 127, b = 127, c = 128, d = 128;
        System.out.println((a == b) + " " + (c == d) + " " + c.equals(d));
        var name = "자바";
        System.out.println(name.length());
    }
}
```

기본 설정에서 결과가 왜 `true false true`인지 설명하세요.

## 확인 문제

1. 객체의 값 비교에 쓰는 것은?

   <details><summary>정답 보기</summary>equals입니다.</details>
2. `var`는 동적 타입인가요?

   <details><summary>정답 보기</summary>아니요. 컴파일 시 타입이 정해집니다.</details>

=== ch03-control-flow-arrays-exceptions
## 실습

```java
public class Main {
    public static void main(String[] args) throws Exception {
        int[] arr = {1, 2, 3};
        try {
            System.out.println(arr[3]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("범위 초과");
        } finally {
            System.out.println("끝");
        }
    }
}
```

`for-each`로 합계를 구하는 코드를 추가하세요.

## 확인 문제

1. finally의 실행 조건은?

   <details><summary>정답 보기</summary>예외 발생 여부와 관계없이 실행됩니다.</details>
2. checked 예외란?

   <details><summary>정답 보기</summary>처리하거나 선언하도록 컴파일러가 강제하는 예외입니다.</details>

=== ch03-제어문과-반복문
## 실습

```java
public class Main {
    public static void main(String[] args) throws Exception {
        for (int i = 1; i <= 15; i++) {
            String s = i % 15 == 0 ? "FizzBuzz" : i % 3 == 0 ? "Fizz" : i % 5 == 0 ? "Buzz" : String.valueOf(i);
            System.out.print(s + " ");
        }
        String day = "SAT";
        System.out.println(switch (day) { case "SAT", "SUN" -> "주말"; default -> "평일"; });
    }
}
```

화살표 `switch`를 전통적인 형태로 바꿔 보세요(JDK 14 이상 필요).

## 확인 문제

1. 화살표 case의 장점은?

   <details><summary>정답 보기</summary>fall-through가 없습니다.</details>
2. `break`와 `continue`의 차이는?

   <details><summary>정답 보기</summary>반복 종료와 다음 반복입니다.</details>

=== ch04-object-oriented-programming-classes
## 실습

```java
class Account {
    private int balance;
    void deposit(int v) {
        if (v <= 0) throw new IllegalArgumentException("양수만 가능");
        balance += v;
    }
    int balance() { return balance; }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Account a = new Account();
        a.deposit(100);
        System.out.println(a.balance());
    }
}
```

`withdraw`를 추가하고 잔액이 음수가 되지 않게 하세요.

## 확인 문제

1. 캡슐화의 목적은?

   <details><summary>정답 보기</summary>내부 상태를 정해진 방법으로만 바꾸게 합니다.</details>
2. 생성자의 특징은?

   <details><summary>정답 보기</summary>클래스와 이름이 같고 반환 타입이 없습니다.</details>

=== ch04-클래스와-객체-설계
## 실습

```java
record Point(int x, int y) {
    Point move(int dx, int dy) { return new Point(x + dx, y + dy); }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Point p = new Point(1, 2);
        System.out.println(p.move(2, 3));
        System.out.println(p.equals(new Point(1, 2)));
    }
}
```

같은 내용을 일반 클래스로 작성해 코드 양을 비교하세요(JDK 16 이상).

## 확인 문제

1. record가 자동 생성하는 것은?

   <details><summary>정답 보기</summary>생성자, 접근자, equals, hashCode, toString입니다.</details>
2. 불변 객체의 장점은?

   <details><summary>정답 보기</summary>공유해도 상태가 바뀌지 않아 안전합니다.</details>

=== ch05-inheritance-polymorphism-interfaces
## 실습

```java
interface Shape { double area(); }
class Circle implements Shape { public double area() { return Math.PI; } }
class Square implements Shape { public double area() { return 4; } }

public class Main {
    public static void main(String[] args) throws Exception {
        for (Shape s : new Shape[]{new Circle(), new Square()}) System.out.println(s.area());
    }
}
```

새 도형을 추가해도 반복문을 고치지 않아도 됨을 확인하세요.

## 확인 문제

1. 오버라이딩과 오버로딩의 차이는?

   <details><summary>정답 보기</summary>재정의와 같은 이름의 다른 매개변수 정의입니다.</details>
2. 인터페이스를 여러 개 구현할 수 있나요?

   <details><summary>정답 보기</summary>가능합니다.</details>

=== ch05-상속과-인터페이스
## 실습

```java
class Animal { String sound() { return "..."; } }
class Dog extends Animal { @Override String sound() { return "멍"; } }

public class Main {
    public static void main(String[] args) throws Exception {
        Animal a = new Dog();
        System.out.println(a.sound());
    }
}
```

`@Override`를 둔 채 메서드 이름을 틀려 컴파일 오류를 확인하세요.

## 확인 문제

1. 출력이 "멍"인 이유는?

   <details><summary>정답 보기</summary>실행 시 실제 객체의 메서드가 선택됩니다(동적 바인딩).</details>
2. 상속보다 합성이 나은 경우는?

   <details><summary>정답 보기</summary>is-a 관계가 아니고 기능만 재사용할 때입니다.</details>

=== ch06-packages-modules-java-lang-util
## 실습

```java
import java.time.LocalDate;
import java.util.Objects;

public class Main {
    public static void main(String[] args) throws Exception {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 3; i++) sb.append(i);
        System.out.println(sb);
        System.out.println(Objects.requireNonNullElse(null, "기본값"));
        System.out.println(LocalDate.of(2026, 1, 31).plusMonths(1));
    }
}
```

`String` 결합을 반복문에서 쓰는 방식과 비교하세요.

## 확인 문제

1. import 없이 쓸 수 있는 패키지는?

   <details><summary>정답 보기</summary>java.lang입니다.</details>
2. String이 불변이라는 뜻은?

   <details><summary>정답 보기</summary>내용을 바꾸는 연산은 새 객체를 만듭니다.</details>

=== ch06-컬렉션-프레임워크
## 실습

```java
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> list = new ArrayList<>(List.of("b", "a", "b"));
        System.out.println(new TreeSet<>(list));
        Map<String, Integer> count = new HashMap<>();
        for (String s : list) count.merge(s, 1, Integer::sum);
        System.out.println(count);
    }
}
```

`TreeSet`을 `LinkedHashSet`으로 바꿔 순서를 비교하세요.

## 확인 문제

1. List와 Set의 차이는?

   <details><summary>정답 보기</summary>중복 허용 여부와 순서 개념입니다.</details>
2. HashMap의 평균 조회 비용은?

   <details><summary>정답 보기</summary>O(1)입니다.</details>

=== ch07-generics-and-collection-framework
## 실습

```java
class Box<T extends Comparable<T>> {
    private T max;
    void put(T v) { if (max == null || v.compareTo(max) > 0) max = v; }
    T max() { return max; }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Box<Integer> b = new Box<>();
        b.put(3); b.put(9); b.put(1);
        System.out.println(b.max());
    }
}
```

`Box<String>`으로도 동작하는지 확인하세요.

## 확인 문제

1. 제네릭의 이점은?

   <details><summary>정답 보기</summary>형 변환 없이 컴파일 시 타입을 검사합니다.</details>
2. 타입 소거란?

   <details><summary>정답 보기</summary>실행 시에는 타입 매개변수 정보가 대부분 사라지는 것입니다.</details>

=== ch07-스트림-api와-함수형
## 실습

```java
import java.util.List;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) throws Exception {
        List<String> names = List.of("kim", "lee", "park", "choi");
        System.out.println(names.stream()
            .filter(n -> n.length() > 3)
            .map(String::toUpperCase)
            .sorted()
            .collect(Collectors.joining(",")));
    }
}
```

글자 수별로 묶는 `groupingBy`를 사용해 보세요.

## 확인 문제

1. 중간 연산은 언제 실행되나요?

   <details><summary>정답 보기</summary>최종 연산이 호출될 때입니다.</details>
2. 스트림을 두 번 소비할 수 있나요?

   <details><summary>정답 보기</summary>없습니다.</details>

=== ch08-io-streams-and-file-processing
## 실습

```java
import java.nio.file.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Path p = Files.createTempFile("memo", ".txt");
        Files.writeString(p, "첫 줄\n둘째 줄\n");
        try (var lines = Files.lines(p)) {
            System.out.println(lines.count());
        }
        Files.delete(p);
    }
}
```

`BufferedWriter`로 줄을 이어 쓰는 코드를 작성하세요.

## 확인 문제

1. try-with-resources의 효과는?

   <details><summary>정답 보기</summary>블록이 끝나면 자원이 자동으로 닫힙니다.</details>
2. 바이트 스트림과 문자 스트림의 차이는?

   <details><summary>정답 보기</summary>문자 스트림은 인코딩을 적용합니다.</details>

=== ch08-멀티스레딩-동시성
## 실습

```java
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    public static void main(String[] args) throws Exception {
        AtomicInteger n = new AtomicInteger();
        var pool = Executors.newFixedThreadPool(4);
        for (int i = 0; i < 1000; i++) pool.submit(n::incrementAndGet);
        pool.shutdown();
        pool.awaitTermination(5, TimeUnit.SECONDS);
        System.out.println(n.get());
    }
}
```

`AtomicInteger`를 `int[]`로 바꿔 결과가 흔들리는지 여러 번 실행하세요.

## 확인 문제

1. 경쟁 상태란?

   <details><summary>정답 보기</summary>실행 순서에 따라 결과가 달라지는 상황입니다.</details>
2. `synchronized`의 역할은?

   <details><summary>정답 보기</summary>임계 구역에 한 스레드만 들어가게 합니다.</details>

=== ch09-gui-basics-and-swing-components
## 실습

```java
import javax.swing.*;

public class Main {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeLater(() -> {
            JFrame f = new JFrame("예제");
            f.add(new JButton("확인"));
            f.setSize(240, 120);
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            f.setVisible(true);
        });
    }
}
```

`JPanel`에 버튼 두 개와 `JTextField`를 배치해 보세요.

## 확인 문제

1. `invokeLater`를 쓰는 이유는?

   <details><summary>정답 보기</summary>Swing 작업은 이벤트 디스패치 스레드에서 해야 합니다.</details>
2. JFrame의 기본 레이아웃은?

   <details><summary>정답 보기</summary>BorderLayout입니다.</details>

=== ch09-네트워킹-기초
## 실습

```java
import java.net.*;

public class Main {
    public static void main(String[] args) throws Exception {
        URI u = URI.create("https://example.com:8443/a?q=1");
        System.out.println(u.getHost() + " " + u.getPort() + " " + u.getPath() + " " + u.getQuery());
        System.out.println(InetAddress.getByName("localhost").isLoopbackAddress());
    }
}
```

`HttpClient`로 example.com의 상태 코드를 출력해 보세요.

## 확인 문제

1. TCP와 UDP의 차이는?

   <details><summary>정답 보기</summary>TCP는 연결형이며 순서와 전달을 보장합니다.</details>
2. 포트의 역할은?

   <details><summary>정답 보기</summary>한 호스트 안의 서비스를 구분합니다.</details>

=== ch10-gui-event-handling-model
## 실습

```java
import javax.swing.JButton;

public class Main {
    public static void main(String[] args) throws Exception {
        JButton b = new JButton("0");
        int[] n = {0};
        b.addActionListener(e -> b.setText(String.valueOf(++n[0])));
        b.doClick();
        System.out.println(b.getText());
    }
}
```

`MouseAdapter`로 마우스 진입 이벤트를 처리하세요.

## 확인 문제

1. 이벤트 소스와 리스너의 관계는?

   <details><summary>정답 보기</summary>소스에 리스너를 등록하면 이벤트 때 호출됩니다.</details>
2. 어댑터 클래스의 장점은?

   <details><summary>정답 보기</summary>필요한 메서드만 재정의합니다.</details>

=== ch10-디자인-패턴과-실전
## 실습

```java
interface Discount { int apply(int price); }

public class Main {
    public static void main(String[] args) throws Exception {
        Discount none = p -> p;
        Discount tenPercent = p -> p * 90 / 100;
        for (Discount d : new Discount[]{none, tenPercent}) System.out.println(d.apply(10000));
    }
}
```

정액 할인 전략을 추가하세요. 조건문 없이 교체되는 점을 확인합니다.

## 확인 문제

1. 전략 패턴의 목적은?

   <details><summary>정답 보기</summary>알고리즘을 객체로 분리해 교체할 수 있게 합니다.</details>
2. 싱글턴의 주의점은?

   <details><summary>정답 보기</summary>전역 상태가 되어 테스트가 어려워질 수 있습니다.</details>

=== ch11-swing-advanced-components-use
## 실습

```java
import javax.swing.JTable;
import javax.swing.table.DefaultTableModel;

public class Main {
    public static void main(String[] args) throws Exception {
        String[] cols = {"이름", "점수"};
        Object[][] rows = {{"kim", 90}, {"lee", 80}};
        JTable t = new JTable(new DefaultTableModel(rows, cols));
        System.out.println(t.getRowCount() + " " + t.getValueAt(0, 0));
    }
}
```

`JScrollPane`에 담아 창에 표시하세요.

## 확인 문제

1. 모델과 뷰를 분리하는 이유는?

   <details><summary>정답 보기</summary>데이터를 바꾸면 화면이 갱신되고 재사용이 쉽습니다.</details>
2. 표 머리글이 보이려면?

   <details><summary>정답 보기</summary>JScrollPane에 담는 방법이 일반적입니다.</details>

=== ch12-graphics-paint-and-drawing
## 실습

```java
import javax.swing.*;
import java.awt.*;

class Canvas extends JPanel {
    @Override protected void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.BLUE);
        g.fillOval(20, 20, 80, 80);
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        JFrame f = new JFrame();
        f.add(new Canvas());
        f.setSize(160, 160);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        f.setVisible(true);
    }
}
```

`Timer`로 원을 움직이고 `repaint()`를 호출하세요.

## 확인 문제

1. `super.paintComponent`를 호출하는 이유는?

   <details><summary>정답 보기</summary>이전 그림을 지우고 배경을 그립니다.</details>
2. 다시 그리기를 요청하는 메서드는?

   <details><summary>정답 보기</summary>repaint입니다.</details>

=== ch13-threads-and-multitasking
## 실습

```java
public class Main {
    public static void main(String[] args) throws Exception {
        Thread t = new Thread(() -> System.out.println("작업: " + Thread.currentThread().getName()), "worker");
        t.start();
        t.join();
        System.out.println("main 종료");
    }
}
```

`start` 대신 `run`을 호출하면 스레드 이름이 어떻게 달라지는지 확인하세요.

## 확인 문제

1. `start`와 `run`의 차이는?

   <details><summary>정답 보기</summary>start만 새 스레드에서 실행합니다.</details>
2. `join`의 역할은?

   <details><summary>정답 보기</summary>대상 스레드가 끝날 때까지 기다립니다.</details>

=== ch14-lambda-expressions-and-stream-api
## 실습

```java
import java.util.function.Function;
import java.util.stream.IntStream;

public class Main {
    public static void main(String[] args) throws Exception {
        Function<Integer, Integer> twice = x -> x * 2;
        Function<Integer, Integer> plus1 = x -> x + 1;
        System.out.println(twice.andThen(plus1).apply(5) + " " + twice.compose(plus1).apply(5));
        System.out.println(IntStream.rangeClosed(1, 10).filter(i -> i % 2 == 0).sum());
    }
}
```

`Predicate`를 `and`로 결합해 보세요.

## 확인 문제

1. 함수형 인터페이스란?

   <details><summary>정답 보기</summary>추상 메서드가 하나인 인터페이스입니다.</details>
2. 람다가 참조하는 지역 변수의 조건은?

   <details><summary>정답 보기</summary>사실상 final이어야 합니다.</details>

=== ch15-network-programming-socket
## 실습

```java
import java.io.*;
import java.net.*;

public class Main {
    public static void main(String[] args) throws Exception {
        try (ServerSocket server = new ServerSocket(0);
             Socket client = new Socket("localhost", server.getLocalPort());
             Socket peer = server.accept()) {
            new PrintWriter(client.getOutputStream(), true).println("ping");
            System.out.println(new BufferedReader(new InputStreamReader(peer.getInputStream())).readLine());
        }
    }
}
```

서버가 `pong`을 돌려보내도록 확장하세요.

## 확인 문제

1. `accept`는 언제 반환되나요?

   <details><summary>정답 보기</summary>클라이언트 연결이 들어올 때입니다.</details>
2. 포트 0의 의미는?

   <details><summary>정답 보기</summary>비어 있는 포트를 자동으로 고릅니다.</details>

=== ch16-jdbc-database-programming-and-crud
## 실습

```java
import java.sql.*;

public class Main {
    public static void main(String[] args) throws Exception {
        try (Connection c = DriverManager.getConnection("jdbc:sqlite::memory:")) {
            c.createStatement().execute("CREATE TABLE u(name TEXT)");
            try (PreparedStatement ps = c.prepareStatement("INSERT INTO u VALUES (?)")) {
                ps.setString(1, "kim");
                System.out.println(ps.executeUpdate());
            }
        }
    }
}
```

실행하려면 SQLite JDBC 드라이버 jar를 클래스패스에 추가해야 합니다. SELECT와 `ResultSet` 순회를 더하세요.

## 확인 문제

1. PreparedStatement를 쓰는 이유는?

   <details><summary>정답 보기</summary>SQL 인젝션을 막고 재사용할 수 있습니다.</details>
2. 자원을 닫지 않으면?

   <details><summary>정답 보기</summary>연결이 고갈될 수 있습니다.</details>
