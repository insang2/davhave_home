=== ch01-c-intro
## 실습

```c
#include <stdio.h>
int main(void) {
    puts("Hello, C!");
    printf("%d + %d = %d\n", 2, 3, 2 + 3);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
Hello, C!
2 + 3 = 5
```

`return 0;` 앞에 자기 이름을 출력하는 줄을 추가하세요.

## 확인 문제

1. `main`의 반환값 0의 의미는?

   <details><summary>정답 보기</summary>정상 종료입니다.</details>
2. `#include <stdio.h>`가 필요한 이유는?

   <details><summary>정답 보기</summary>`printf` 같은 표준 입출력 함수의 선언이 들어 있습니다.</details>

=== ch01-c-프로그래밍-입문
## 실습

```c
#include <stdio.h>
int main(void) {
    int year = 1972;
    printf("C는 %d년 무렵 벨 연구소에서 만들어졌습니다.\n", year);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
C는 1972년 무렵 벨 연구소에서 만들어졌습니다.
```

`gcc -Wall -E main.c | tail`로 전처리 결과를 직접 확인해 보세요.

## 확인 문제

1. 컴파일 과정의 네 단계는?

   <details><summary>정답 보기</summary>전처리, 컴파일, 어셈블, 링크입니다.</details>
2. 링커가 하는 일은?

   <details><summary>정답 보기</summary>목적 파일과 라이브러리를 묶어 실행 파일을 만듭니다.</details>

=== ch02-program-development
## 실습

```c
#include <stdio.h>
int main(void) {
    int w = 7, h = 4;
    printf("넓이=%d 둘레=%d\n", w * h, 2 * (w + h));
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
넓이=28 둘레=22
```

`gcc -Wall -Wextra main.c -o app`으로 빌드하고, 세미콜론을 하나 지워 오류 메시지를 읽어 보세요.

## 확인 문제

1. 컴파일 오류와 실행 오류의 차이는?

   <details><summary>정답 보기</summary>컴파일 오류는 실행 파일이 만들어지기 전에, 실행 오류는 실행 중에 발생합니다.</details>
2. `-Wall`의 역할은?

   <details><summary>정답 보기</summary>흔한 실수에 대한 경고를 켭니다.</details>

=== ch02-변수와-자료형
## 실습

```c
#include <stdio.h>
#include <limits.h>
int main(void) {
    printf("int=%zu char=%zu double=%zu\n", sizeof(int), sizeof(char), sizeof(double));
    printf("INT_MAX=%d UINT_MAX=%u\n", INT_MAX, UINT_MAX);
    printf("7/2=%d 7/2.0=%.1f\n", 7 / 2, 7 / 2.0);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
int=4 char=1 double=8
INT_MAX=2147483647 UINT_MAX=4294967295
7/2=3 7/2.0=3.5
```

`float`로 0.1을 열 번 더해 1.0과 같은지 비교해 보세요.

## 확인 문제

1. 부호 있는 정수의 오버플로는?

   <details><summary>정답 보기</summary>정의되지 않은 동작입니다.</details>
2. `sizeof(char)`는?

   <details><summary>정답 보기</summary>표준에서 항상 1입니다.</details>

=== ch03-c-elements
## 실습

```c
#include <stdio.h>
#define TAX 0.1
int main(void) {
    const int price = 12000;
    double total = price * (1 + TAX);
    printf("%.0f원\n", total);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
13200원
```

`price = 1;`을 추가해 `const` 오류를 확인하세요.

## 확인 문제

1. `const`와 `#define`의 차이는?

   <details><summary>정답 보기</summary>`const`는 타입이 있는 객체, `#define`은 전처리기의 문자 치환입니다.</details>
2. 예약어를 변수 이름으로 쓸 수 있나요?

   <details><summary>정답 보기</summary>쓸 수 없습니다.</details>

=== ch03-연산자와-제어문
## 실습

```c
#include <stdio.h>
int main(void) {
    int sum = 0;
    for (int i = 1; i <= 100; i++) {
        if (i % 3 != 0) continue;
        sum += i;
    }
    printf("3의 배수 합=%d\n", sum);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
3의 배수 합=1683
```

3 또는 5의 배수 합으로 바꿔 보세요.

## 확인 문제

1. `&&`의 단락 평가란?

   <details><summary>정답 보기</summary>왼쪽이 거짓이면 오른쪽을 평가하지 않습니다.</details>
2. `continue`와 `break`의 차이는?

   <details><summary>정답 보기</summary>다음 반복으로 넘어가기와 반복 종료입니다.</details>

=== ch04-variables-and-data-types
## 실습

```c
#include <stdio.h>
int main(void) {
    char c = 'A';
    int n = 42;
    double d = 3.14159;
    printf("%c=%d n=%05d d=%.2f\n", c, c, n, d);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
A=65 n=00042 d=3.14
```

`scanf("%d", &n)`로 입력을 받고 반환값이 1인지 검사하세요.

## 확인 문제

1. `scanf`에 `&`가 필요한 이유는?

   <details><summary>정답 보기</summary>값을 저장할 주소를 넘겨야 합니다.</details>
2. 초기화하지 않은 지역 변수의 값은?

   <details><summary>정답 보기</summary>정해지지 않았으며 읽으면 안 됩니다.</details>

=== ch04-함수와-스코프
## 실습

```c
#include <stdio.h>
int counter(void) {
    static int n = 0;
    return ++n;
}
int main(void) {
    for (int i = 0; i < 3; i++) printf("%d ", counter());
    puts("");
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
1 2 3
```

`static`을 지우고 출력이 어떻게 달라지는지 예측하세요.

## 확인 문제

1. `static` 지역 변수의 수명은?

   <details><summary>정답 보기</summary>프로그램 실행 전체입니다.</details>
2. C의 인자 전달 방식은?

   <details><summary>정답 보기</summary>값에 의한 전달입니다.</details>

=== ch05-operators-and-expressions
## 실습

```c
#include <stdio.h>
int main(void) {
    unsigned flags = 0;
    flags |= 1u << 2;
    printf("flags=%u bit2=%u\n", flags, (flags >> 2) & 1u);
    printf("%d %d\n", 2 + 3 * 4, (2 + 3) * 4);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
flags=4 bit2=1
14 20
```

`flags &= ~(1u << 2);`로 비트를 지워 보세요.

## 확인 문제

1. `=`와 `==`의 차이는?

   <details><summary>정답 보기</summary>대입과 비교입니다.</details>
2. `i++`와 `++i`의 차이는?

   <details><summary>정답 보기</summary>식의 값이 증가 전이냐 후냐의 차이입니다.</details>

=== ch05-포인터-마스터하기
## 실습

```c
#include <stdio.h>
void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }
int main(void) {
    int x = 1, y = 2;
    swap(&x, &y);
    printf("x=%d y=%d\n", x, y);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
x=2 y=1
```

배열의 최솟값과 최댓값을 포인터 인자 두 개로 돌려주는 함수를 작성하세요.

## 확인 문제

1. `*p`와 `&x`의 의미는?

   <details><summary>정답 보기</summary>역참조와 주소 얻기입니다.</details>
2. NULL 포인터를 역참조하면?

   <details><summary>정답 보기</summary>정의되지 않은 동작이며 보통 비정상 종료합니다.</details>

=== ch06-conditional-statements
## 실습

```c
#include <stdio.h>
int main(void) {
    int month = 2, year = 2028, days;
    switch (month) {
    case 4: case 6: case 9: case 11: days = 30; break;
    case 2: days = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0 ? 29 : 28; break;
    default: days = 31;
    }
    printf("%d일\n", days);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
29일
```

`break`를 하나 지우고 결과가 왜 달라지는지 설명하세요.

## 확인 문제

1. `switch`에 쓸 수 있는 타입은?

   <details><summary>정답 보기</summary>정수 계열(열거형 포함)입니다.</details>
2. fall-through란?

   <details><summary>정답 보기</summary>`break`가 없어 다음 case로 이어 실행되는 것입니다.</details>

=== ch06-배열과-문자열
## 실습

```c
#include <stdio.h>
#include <string.h>
int main(void) {
    char name[16];
    snprintf(name, sizeof name, "%s", "davhave");
    printf("%s len=%zu size=%zu\n", name, strlen(name), sizeof name);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
davhave len=7 size=16
```

버퍼를 4로 줄여 `snprintf`가 잘라내는 것을 확인하세요.

## 확인 문제

1. 문자열 끝을 표시하는 것은?

   <details><summary>정답 보기</summary>널 문자 `\0`입니다.</details>
2. `strcpy`보다 `snprintf`가 안전한 이유는?

   <details><summary>정답 보기</summary>버퍼 크기를 넘겨 쓰지 않습니다.</details>

=== ch07-loops-and-iterations
## 실습

```c
#include <stdio.h>
int main(void) {
    for (int i = 1; i <= 4; i++) {
        for (int j = 0; j < 4 - i; j++) putchar(' ');
        for (int j = 0; j < 2 * i - 1; j++) putchar('*');
        putchar('\n');
    }
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
   *
  ***
 *****
*******
```

거꾸로 된 피라미드를 출력하도록 바꿔 보세요.

## 확인 문제

1. `while`과 `do-while`의 차이는?

   <details><summary>정답 보기</summary>`do-while`은 본문을 최소 한 번 실행합니다.</details>
2. `for(;;)`는?

   <details><summary>정답 보기</summary>조건이 없는 무한 반복입니다.</details>

=== ch07-구조체와-공용체
## 실습

```c
#include <stdio.h>
struct S { char c; int i; };
union U { unsigned u; unsigned char b[4]; };
int main(void) {
    union U v = { .u = 1 };
    printf("struct=%zu union=%zu first=%d\n", sizeof(struct S), sizeof(union U), v.b[0]);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
struct=8 union=4 first=1
```

`first` 값이 1이면 리틀 엔디언입니다. 구조체 크기가 5가 아닌 이유를 설명하세요.

## 확인 문제

1. 구조체 패딩이란?

   <details><summary>정답 보기</summary>정렬을 맞추려고 넣는 빈 바이트입니다.</details>
2. 공용체의 크기는?

   <details><summary>정답 보기</summary>가장 큰 멤버 크기 이상이며 정렬에 맞춰집니다.</details>

=== ch08-functions-basics
## 실습

```c
#include <stdio.h>
int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }
int main(void) {
    printf("%d\n", gcd(84, 36));
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
12
```

같은 함수를 반복문으로 다시 작성하세요.

## 확인 문제

1. 함수 원형 선언의 목적은?

   <details><summary>정답 보기</summary>호출 전에 인자와 반환 타입을 알려 줍니다.</details>
2. 재귀에 꼭 필요한 것은?

   <details><summary>정답 보기</summary>종료 조건입니다.</details>

=== ch08-파일-i-o
## 실습

```c
#include <stdio.h>
int main(void) {
    FILE *f = tmpfile();
    if (!f) return 1;
    fprintf(f, "10 20 30\n");
    rewind(f);
    int n, sum = 0;
    while (fscanf(f, "%d", &n) == 1) sum += n;
    fclose(f);
    printf("sum=%d\n", sum);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
sum=60
```

`tmpfile` 대신 `fopen("data.txt","w+")`를 써서 파일 내용을 확인하세요.

## 확인 문제

1. `fopen` 실패 시 반환값은?

   <details><summary>정답 보기</summary>NULL입니다.</details>
2. `fclose`를 해야 하는 이유는?

   <details><summary>정답 보기</summary>버퍼를 비우고 자원을 반환합니다.</details>

=== ch09-scope-and-storage-classes
## 실습

```c
#include <stdio.h>
int total = 100;
int main(void) {
    int x = total;
    {
        int total = 1;
        x += total;
    }
    printf("%d %d\n", x, total);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
101 100
```

`-Wshadow` 옵션으로 컴파일해 경고를 확인하세요.

## 확인 문제

1. `extern`의 의미는?

   <details><summary>정답 보기</summary>다른 곳에 정의된 객체를 선언합니다.</details>
2. 파일 범위 `static`은?

   <details><summary>정답 보기</summary>그 번역 단위 안에서만 보입니다.</details>

=== ch09-동적-메모리-할당
## 실습

```c
#include <stdio.h>
#include <stdlib.h>
int main(void) {
    size_t cap = 2, len = 0;
    int *v = malloc(cap * sizeof *v);
    if (!v) return 1;
    for (int i = 0; i < 10; i++) {
        if (len == cap) {
            int *t = realloc(v, (cap *= 2) * sizeof *v);
            if (!t) { free(v); return 1; }
            v = t;
        }
        v[len++] = i;
    }
    printf("len=%zu cap=%zu\n", len, cap);
    free(v);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
len=10 cap=16
```

`-fsanitize=address`로 빌드한 뒤 `free`를 지워 누수 검사 결과를 확인하세요(지원 환경에 한함).

## 확인 문제

1. `realloc` 결과를 임시 변수에 받는 이유는?

   <details><summary>정답 보기</summary>실패하면 NULL이 반환되어 원래 포인터를 잃기 때문입니다.</details>
2. `free` 뒤 접근은?

   <details><summary>정답 보기</summary>정의되지 않은 동작입니다.</details>

=== ch10-arrays
## 실습

```c
#include <stdio.h>
int main(void) {
    int a[] = {5, 2, 9, 1};
    int n = sizeof a / sizeof a[0], max = a[0];
    for (int i = 1; i < n; i++) if (a[i] > max) max = a[i];
    printf("n=%d max=%d\n", n, max);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
n=4 max=9
```

배열을 뒤집는 반복문을 추가하세요.

## 확인 문제

1. 배열 인덱스의 시작은?

   <details><summary>정답 보기</summary>0입니다.</details>
2. 범위를 벗어난 접근은?

   <details><summary>정답 보기</summary>정의되지 않은 동작입니다.</details>

=== ch10-전처리기와-매크로
## 실습

```c
#include <stdio.h>
#define SQUARE(x) ((x) * (x))
#define LEN(a) (sizeof(a) / sizeof((a)[0]))
int main(void) {
    int a[5] = {0};
    printf("%d %zu\n", SQUARE(1 + 2), LEN(a));
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
9 5
```

괄호를 모두 지우고 `SQUARE(1 + 2)`의 결과를 예측하세요.

## 확인 문제

1. 매크로 인자에 괄호를 두르는 이유는?

   <details><summary>정답 보기</summary>연산자 우선순위가 깨지지 않게 합니다.</details>
2. include guard의 목적은?

   <details><summary>정답 보기</summary>헤더가 중복 포함되는 것을 막습니다.</details>

=== ch11-pointers-fundamentals
## 실습

```c
#include <stdio.h>
#include <stddef.h>
int main(void) {
    int a[] = {10, 20, 30};
    int *p = a;
    printf("%d %d %td\n", *p, *(p + 2), (p + 2) - p);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
10 30 2
```

`p++` 반복으로 배열 합을 구하세요.

## 확인 문제

1. `a[i]`와 같은 포인터 식은?

   <details><summary>정답 보기</summary>`*(a + i)`입니다.</details>
2. `int *p`에 1을 더하면?

   <details><summary>정답 보기</summary>`int` 크기만큼 주소가 이동합니다.</details>

=== ch12-strings
## 실습

```c
#include <stdio.h>
#include <string.h>
int count_vowels(const char *s) {
    int n = 0;
    for (; *s; s++) if (strchr("aeiouAEIOU", *s)) n++;
    return n;
}
int main(void) {
    printf("%d\n", count_vowels("Programming in C"));
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
4
```

`strcmp`로 두 문자열의 순서를 비교해 보세요.

## 확인 문제

1. `strcmp`가 0을 반환하면?

   <details><summary>정답 보기</summary>두 문자열이 같습니다.</details>
2. 문자열 리터럴을 수정하면?

   <details><summary>정답 보기</summary>정의되지 않은 동작입니다.</details>

=== ch13-structures
## 실습

```c
#include <stdio.h>
typedef struct { char name[16]; int score; } Student;
void bonus(Student *s) { s->score += 5; }
int main(void) {
    Student s = {"kim", 80};
    bonus(&s);
    printf("%s %d\n", s.name, s.score);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
kim 85
```

학생 3명의 배열에서 최고 점수를 찾으세요.

## 확인 문제

1. `.`과 `->`의 차이는?

   <details><summary>정답 보기</summary>객체와 객체 포인터에서 멤버에 접근합니다.</details>
2. 구조체를 값으로 넘기면?

   <details><summary>정답 보기</summary>복사본이 전달됩니다.</details>

=== ch14-advanced-pointers
## 실습

```c
#include <stdio.h>
int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }
int main(void) {
    int (*ops[])(int, int) = {add, mul};
    for (int i = 0; i < 2; i++) printf("%d ", ops[i](3, 4));
    puts("");
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
7 12
```

`qsort`에 비교 함수를 넘겨 배열을 정렬해 보세요.

## 확인 문제

1. 함수 포인터의 쓰임은?

   <details><summary>정답 보기</summary>콜백과 분기 테이블입니다.</details>
2. `int **`는?

   <details><summary>정답 보기</summary>`int` 포인터를 가리키는 포인터입니다.</details>

=== ch15-file-io-and-streams
## 실습

```c
#include <stdio.h>
int main(void) {
    FILE *f = tmpfile();
    if (!f) return 1;
    int out[3] = {1, 2, 3}, in[3] = {0};
    fwrite(out, sizeof out[0], 3, f);
    rewind(f);
    size_t n = fread(in, sizeof in[0], 3, f);
    printf("read=%zu last=%d\n", n, in[2]);
    fclose(f);
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
read=3 last=3
```

`fseek`로 두 번째 값만 읽어 보세요.

## 확인 문제

1. 텍스트 모드와 이진 모드의 차이는?

   <details><summary>정답 보기</summary>일부 환경에서 줄바꿈 변환 여부가 다릅니다.</details>
2. `fread`의 반환값은?

   <details><summary>정답 보기</summary>읽은 항목 수입니다.</details>

=== ch16-preprocessor-and-multi-files
## 실습

```c
#include <stdio.h>
#ifdef DEBUG
#define LOG(msg) fprintf(stderr, "%s:%d %s\n", __FILE__, __LINE__, msg)
#else
#define LOG(msg) ((void)0)
#endif
int main(void) {
    LOG("start");
    puts("done");
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
done
```

`-DDEBUG`를 붙여 빌드한 결과를 비교하고, `LOG`를 헤더 파일로 분리해 보세요.

## 확인 문제

1. 헤더에는 보통 무엇을 두나요?

   <details><summary>정답 보기</summary>선언, 타입, 매크로를 둡니다.</details>
2. 분리 컴파일의 장점은?

   <details><summary>정답 보기</summary>바뀐 파일만 다시 컴파일합니다.</details>

=== ch17-dynamic-memory-and-linked-list
## 실습

```c
#include <stdio.h>
#include <stdlib.h>
typedef struct Node { int v; struct Node *next; } Node;
int main(void) {
    Node *head = NULL;
    for (int i = 1; i <= 3; i++) {
        Node *n = malloc(sizeof *n);
        if (!n) return 1;
        n->v = i; n->next = head; head = n;
    }
    while (head) {
        printf("%d ", head->v);
        Node *next = head->next;
        free(head);
        head = next;
    }
    puts("");
    return 0;
}
```

실행 결과(64비트 macOS 기준)

```text
3 2 1
```

리스트를 뒤집는 함수를 작성하세요.

## 확인 문제

1. `free` 전에 `next`를 저장하는 이유는?

   <details><summary>정답 보기</summary>해제한 노드는 읽을 수 없습니다.</details>
2. 배열 대비 연결 리스트의 장점은?

   <details><summary>정답 보기</summary>위치를 알면 삽입과 삭제가 O(1)입니다.</details>
