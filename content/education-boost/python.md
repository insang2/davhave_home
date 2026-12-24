=== ch01-python-introduction-and-interpreter

## 실습

```python
import sys
print(sys.version_info.major, sys.implementation.name)
import dis
dis.dis(lambda a: a + 1)
```

실행 결과

```text
3 cpython
  4           RESUME                   0
              LOAD_FAST_BORROW         0 (a)
              LOAD_SMALL_INT           1
              BINARY_OP                0 (+)
              RETURN_VALUE
```

`python3`로 대화형 셸을 열어 `help(print)`를 읽으세요.

## 확인 문제

1. CPython은 소스를 어떻게 실행하나요?

   <details><summary>정답 보기</summary>바이트코드로 컴파일한 뒤 인터프리터가 실행합니다.</details>

=== ch01-파이썬-기초-문법

## 실습

```python
name, n = "하늘", 3
for i in range(n):
    print(f"{i + 1}. {name}")
```

실행 결과

```text
1. 하늘
2. 하늘
3. 하늘
```

`input()`으로 이름을 받아 출력하세요.

## 확인 문제

1. 블록은 무엇으로 구분하나요?

   <details><summary>정답 보기</summary>들여쓰기입니다.</details>

=== ch02-variables-data-types-and-operators

## 실습

```python
a = [1, 2]
b = a
b.append(3)
print(a, a is b, 7 // 2, 7 % 2, 2 ** 10)
print(0.1 + 0.2 == 0.3, round(0.1 + 0.2, 2))
```

실행 결과

```text
[1, 2, 3] True 3 1 1024
False 0.3
```

`b = a.copy()`로 바꾼 결과를 예측하세요.

## 확인 문제

1. `==`와 `is`의 차이는?

   <details><summary>정답 보기</summary>값 비교와 동일 객체 비교입니다.</details>

=== ch02-자료구조-완벽-가이드

## 실습

```python
fruits = ["apple", "banana", "apple"]
print(set(fruits) == {"apple", "banana"})
print({f: fruits.count(f) for f in dict.fromkeys(fruits)})
```

실행 결과

```text
True
{'apple': 2, 'banana': 1}
```

`collections.Counter`로 다시 작성하세요.

## 확인 문제

1. 리스트와 튜플의 차이는?

   <details><summary>정답 보기</summary>가변과 불변입니다.</details>

=== ch03-control-flow-conditionals-and-loops

## 실습

```python
for n in range(2, 20):
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            break
    else:
        print(n, end=" ")
```

실행 결과

```text
2 3 5 7 11 13 17 19
```

`for`의 `else`가 언제 실행되는지 설명하세요.

## 확인 문제

1. `for-else`의 else는 언제 실행되나요?

   <details><summary>정답 보기</summary>break 없이 반복이 끝나면 실행됩니다.</details>

=== ch03-함수와-모듈-설계

## 실습

```python
def total(*prices, tax=0.1):
    """합계에 세금을 더한다."""
    return round(sum(prices) * (1 + tax))
print(total(1000, 2000), total(1000, tax=0))
```

실행 결과

```text
3300 1000
```

키워드 전용 인자를 하나 더 추가하세요.

## 확인 문제

1. `*args`의 타입은?

   <details><summary>정답 보기</summary>튜플입니다.</details>

=== ch04-data-structures-list-tuple-set-dict

## 실습

```python
a, b = {1, 2, 3}, {3, 4}
print(sorted(a | b), a & b, sorted(a - b))
d = {"x": 1}
print(d.get("y", 0), [v * v for v in range(5) if v % 2])
```

실행 결과

```text
[1, 2, 3, 4] {3} [1, 2]
0 [1, 9]
```

두 리스트의 공통 원소를 순서를 유지해 구하세요.

## 확인 문제

1. 없는 키를 안전하게 읽는 방법은?

   <details><summary>정답 보기</summary>`get`을 씁니다.</details>

=== ch04-객체지향-프로그래밍

## 실습

```python
class Stack:
    def __init__(self):
        self._items = []
    def push(self, x):
        self._items.append(x)
    def pop(self):
        return self._items.pop()
    def __len__(self):
        return len(self._items)
s = Stack(); s.push(1); s.push(2)
print(s.pop(), len(s))
```

실행 결과

```text
2 1
```

`peek`을 추가하세요.

## 확인 문제

1. `self`는 무엇인가요?

   <details><summary>정답 보기</summary>메서드를 호출한 인스턴스입니다.</details>

=== ch05-functions-lambda-and-scope

## 실습

```python
x = 10
def f():
    x = 20
    return x
print(f(), x)
print(sorted(["bb", "a", "ccc"], key=len))
def bad(v, acc=[]):
    acc.append(v); return acc
print(bad(1), bad(2))
```

실행 결과

```text
20 10
['a', 'bb', 'ccc']
[1, 2] [1, 2]
```

`bad`를 `None` 기본값으로 고치세요.

## 확인 문제

1. 마지막 출력이 누적되는 이유는?

   <details><summary>정답 보기</summary>기본값이 함수 정의 때 한 번만 만들어집니다.</details>

=== ch05-고급-oop-개념

## 실습

```python
class Temp:
    def __init__(self, c): self.c = c
    @property
    def f(self): return self.c * 9 / 5 + 32
    @classmethod
    def from_f(cls, f): return cls((f - 32) * 5 / 9)
print(Temp(100).f, Temp.from_f(32).c)
```

실행 결과

```text
212.0 0.0
```

`c`에 setter 검증을 추가하세요.

## 확인 문제

1. `classmethod`의 첫 인자는?

   <details><summary>정답 보기</summary>클래스 자신입니다.</details>

=== ch06-modules-packages-and-venv

## 실습

```python
import math, json
from pathlib import Path
print(math.__name__, __name__)
print(json.__name__, Path("a/b.py").stem)
```

실행 결과

```text
math __main__
json b
```

`python3 -m venv .venv`로 가상환경을 만들고 활성화하세요.

## 확인 문제

1. `__name__ == "__main__"`의 용도는?

   <details><summary>정답 보기</summary>직접 실행할 때만 동작할 코드를 구분합니다.</details>

=== ch06-예외-처리와-로깅

## 실습

```python
import logging, sys
logging.basicConfig(stream=sys.stdout, format="%(levelname)s %(message)s")
try:
    1 / 0
except ZeroDivisionError as e:
    logging.error("계산 실패: %s", e)
```

실행 결과

```text
ERROR 계산 실패: division by zero
```

`logging.exception`으로 바꿔 트레이스백을 확인하세요.

## 확인 문제

1. `except:`만 쓰면 안 되는 이유는?

   <details><summary>정답 보기</summary>종료 신호까지 잡아 문제를 숨깁니다.</details>

=== ch07-file-io-and-context-managers

## 실습

```python
from contextlib import contextmanager
@contextmanager
def tag(name):
    print(f"<{name}>")
    try:
        yield
    finally:
        print(f"</{name}>")
with tag("p"):
    print("본문")
```

실행 결과

```text
<p>
본문
</p>
```

`__enter__`/`__exit__` 클래스로 다시 작성하세요.

## 확인 문제

1. `with`의 장점은?

   <details><summary>정답 보기</summary>예외가 나도 정리 코드가 실행됩니다.</details>

=== ch07-파일-i-o와-데이터-처리

## 실습

```python
import csv, io
buf = io.StringIO()
w = csv.writer(buf); w.writerows([["name","score"],["kim",90],["lee",80]])
buf.seek(0)
rows = list(csv.DictReader(buf))
print(sum(int(r["score"]) for r in rows) / len(rows))
```

실행 결과

```text
85.0
```

실제 파일에 저장할 때 `encoding="utf-8"`과 `newline=""`을 지정하세요.

## 확인 문제

1. CSV에서 읽은 값의 타입은?

   <details><summary>정답 보기</summary>문자열입니다.</details>

=== ch08-exception-handling-and-custom-exceptions

## 실습

```python
class StockError(Exception):
    pass
def ship(stock, n):
    if n > stock:
        raise StockError(f"재고 부족: {stock}")
    return stock - n
try:
    ship(3, 5)
except StockError as e:
    print(e)
else:
    print("성공")
finally:
    print("끝")
```

실행 결과

```text
재고 부족: 3
끝
```

`raise ... from e`로 원인을 연결해 보세요.

## 확인 문제

1. `else` 절은 언제 실행되나요?

   <details><summary>정답 보기</summary>예외가 없을 때입니다.</details>

=== ch08-데코레이터와-메타프로그래밍

## 실습

```python
from functools import wraps
def count(fn):
    @wraps(fn)
    def inner(*a, **k):
        inner.calls += 1
        return fn(*a, **k)
    inner.calls = 0
    return inner
@count
def hi(): pass
hi(); hi()
print(hi.__name__, hi.calls)
```

실행 결과

```text
hi 2
```

`@wraps`를 지우고 출력을 비교하세요.

## 확인 문제

1. 데코레이터는 언제 적용되나요?

   <details><summary>정답 보기</summary>함수가 정의될 때입니다.</details>

=== ch09-object-oriented-programming-classes

## 실습

```python
class Account:
    bank = "DH"
    def __init__(self, owner):
        self.owner = owner
        self.balance = 0
a, b = Account("kim"), Account("lee")
a.balance += 100
print(a.balance, b.balance, a.bank is b.bank)
```

실행 결과

```text
100 0 True
```

`__repr__`을 정의하세요.

## 확인 문제

1. 클래스 변수와 인스턴스 변수의 차이는?

   <details><summary>정답 보기</summary>모든 인스턴스가 공유하는지의 차이입니다.</details>

=== ch09-제너레이터와-효율적-코딩

## 실습

```python
def chunks(seq, n):
    for i in range(0, len(seq), n):
        yield seq[i:i + n]
print(list(chunks("abcdefg", 3)))
g = (x * x for x in range(3))
print(sum(g), sum(g))
```

실행 결과

```text
['abc', 'def', 'g']
5 0
```

두 번째 합이 0인 이유를 설명하세요.

## 확인 문제

1. 제너레이터의 장점은?

   <details><summary>정답 보기</summary>값을 필요할 때 만들어 메모리를 아낍니다.</details>

=== ch10-advanced-oop-inheritance-magic-methods

## 실습

```python
class V:
    def __init__(self, x, y): self.x, self.y = x, y
    def __add__(self, o): return V(self.x + o.x, self.y + o.y)
    def __eq__(self, o): return (self.x, self.y) == (o.x, o.y)
    def __repr__(self): return f"V({self.x}, {self.y})"
print(V(1, 2) + V(3, 4), V(1, 1) == V(1, 1))
```

실행 결과

```text
V(4, 6) True
```

`__mul__`로 스칼라 곱을 구현하세요.

## 확인 문제

1. `super()`의 용도는?

   <details><summary>정답 보기</summary>상위 클래스의 메서드를 호출합니다.</details>

=== ch10-실전-프로젝트-총정리

## 실습

```python
todos = []
def run(cmd):
    op, _, arg = cmd.partition(" ")
    if op == "add": todos.append(arg)
    elif op == "done" and arg in todos: todos.remove(arg)
    return list(todos)
for c in ["add 공부", "add 운동", "done 공부"]:
    print(run(c))
```

실행 결과

```text
['공부']
['공부', '운동']
['운동']
```

JSON 파일 저장 기능을 붙이세요.

## 확인 문제

1. 기능을 함수로 나누는 이유는?

   <details><summary>정답 보기</summary>테스트와 재사용이 쉬워집니다.</details>

=== ch11-iterators-generators-and-decorators

## 실습

```python
class Countdown:
    def __init__(self, n): self.n = n
    def __iter__(self):
        n = self.n
        while n:
            yield n
            n -= 1
print(list(Countdown(3)))
it = iter([1]); print(next(it), next(it, "끝"))
```

실행 결과

```text
[3, 2, 1]
1 끝
```

`__next__`를 직접 구현해 보세요.

## 확인 문제

1. 반복이 끝났음을 알리는 예외는?

   <details><summary>정답 보기</summary>StopIteration입니다.</details>

=== ch12-standard-libraries-math-random-datetime-json

## 실습

```python
import math, random, json
from datetime import date, timedelta
random.seed(1)
print(math.isclose(0.1 + 0.2, 0.3), random.randint(1, 6))
print(date(2026, 2, 28) + timedelta(days=1))
print(json.dumps({"이름": "하늘"}, ensure_ascii=False))
```

실행 결과

```text
True 2
2026-03-01
{"이름": "하늘"}
```

보안용 난수에는 `secrets`를 쓰세요.

## 확인 문제

1. `ensure_ascii=False`의 효과는?

   <details><summary>정답 보기</summary>한글을 그대로 출력합니다.</details>

=== ch13-gui-programming-with-tkinter

## 실습

```python
def celsius(f):
    return round((float(f) - 32) * 5 / 9, 1)
print(celsius("212"))
```

실행 결과

```text
100.0
```

`tkinter`의 `Entry`와 `Button`에 이 함수를 연결한 창을 만드세요.

## 확인 문제

1. `mainloop`의 역할은?

   <details><summary>정답 보기</summary>이벤트를 기다리며 처리합니다.</details>

=== ch14-concurrency-multiprocessing-and-asyncio

## 실습

```python
import asyncio
async def job(name, delay):
    await asyncio.sleep(delay)
    return name
async def main():
    print(await asyncio.gather(job("a", 0.02), job("b", 0.01)))
asyncio.run(main())
```

실행 결과

```text
['a', 'b']
```

지연 시간을 늘리고 총 실행 시간을 재 보세요.

## 확인 문제

1. CPU 작업에 적합한 방식은?

   <details><summary>정답 보기</summary>multiprocessing입니다.</details>

=== ch15-web-scraping-and-http-requests

## 실습

```python
from html.parser import HTMLParser
class Links(HTMLParser):
    def handle_starttag(self, tag, attrs):
        if tag == "a": print(dict(attrs).get("href"))
Links().feed('<a href="/a">A</a><a href="/b">B</a>')
```

실행 결과

```text
/a
/b
```

수집 전에 대상 사이트의 robots.txt와 이용약관을 확인하세요.

## 확인 문제

1. 요청에 timeout을 두는 이유는?

   <details><summary>정답 보기</summary>응답이 없을 때 무한 대기를 막습니다.</details>

=== ch16-python-type-hinting-and-annotations

## 실습

```python
from typing import Optional
def find(users: dict[int, str], uid: int) -> Optional[str]:
    return users.get(uid)
print(find({1: "kim"}, 2), find.__annotations__["uid"].__name__)
```

실행 결과

```text
None int
```

`mypy`로 잘못된 인자 타입을 검사하세요.

## 확인 문제

1. 타입 힌트는 실행 시 강제되나요?

   <details><summary>정답 보기</summary>아니요.</details>

=== ch17-functional-programming-map-filter-reduce

## 실습

```python
from functools import reduce
nums = range(1, 6)
print(list(map(lambda x: x * x, nums)))
print(list(filter(lambda x: x % 2, nums)))
print(reduce(lambda a, b: a * b, nums, 1))
```

실행 결과

```text
[1, 4, 9, 16, 25]
[1, 3, 5]
120
```

컴프리헨션으로 다시 작성하세요.

## 확인 문제

1. `reduce`의 초기값이 필요한 경우는?

   <details><summary>정답 보기</summary>빈 입력에서도 안전해야 할 때입니다.</details>

=== ch18-python-c-extension-and-ctypes

## 실습

```python
import ctypes, ctypes.util
lib = ctypes.CDLL(ctypes.util.find_library("c"))
lib.strlen.argtypes = [ctypes.c_char_p]
lib.strlen.restype = ctypes.c_size_t
print(lib.strlen(b"python"))
```

실행 결과

```text
6
```

`abs` 함수도 타입을 선언해 호출하세요.

## 확인 문제

1. `argtypes`를 지정하는 이유는?

   <details><summary>정답 보기</summary>잘못된 인자 전달로 인한 오류와 충돌을 줄입니다.</details>

=== ch19-python-packaging-distribution-wheel

## 실습

```python
cfg = {"name": "demo", "version": "0.1.0"}
print(f"{cfg['name']}-{cfg['version']}-py3-none-any.whl")
```

실행 결과

```text
demo-0.1.0-py3-none-any.whl
```

`pyproject.toml`을 만들고 `python -m build`로 wheel을 생성하세요.

## 확인 문제

1. wheel의 장점은?

   <details><summary>정답 보기</summary>빌드 과정 없이 빠르게 설치합니다.</details>

=== ch20-python-final-project-mini-game-and-apps

## 실습

```python
def judge(secret, guess):
    s = sum(a == b for a, b in zip(secret, guess))
    b = sum(c in secret for c in guess) - s
    return s, b
print(judge("123", "132"), judge("123", "123"))
```

실행 결과

```text
(1, 2) (3, 0)
```

입력 검증과 시도 횟수를 추가해 숫자 야구를 완성하세요.

## 확인 문제

1. 판정 로직을 입출력과 분리하는 이유는?

   <details><summary>정답 보기</summary>자동 테스트가 가능해집니다.</details>

=== ch21-python-data-analysis-numpy-pandas

## 실습

```python
from statistics import mean, median
data = [("A", 10), ("B", 20), ("A", 30)]
groups = {}
for k, v in data: groups.setdefault(k, []).append(v)
print({k: mean(v) for k, v in groups.items()}, median(v for _, v in data))
```

실행 결과

```text
{'A': 20, 'B': 20} 20
```

같은 집계를 pandas `groupby`로 작성하세요.

## 확인 문제

1. 벡터화의 장점은?

   <details><summary>정답 보기</summary>파이썬 반복문보다 빠릅니다.</details>

=== ch22-python-web-framework-django-fastapi

## 실습

```python
def app(environ, start_response):
    start_response("200 OK", [("Content-Type", "text/plain")])
    return [environ["PATH_INFO"].encode()]
print(app({"PATH_INFO": "/hello"}, lambda s, h: print(s)))
```

실행 결과

```text
200 OK
[b'/hello']
```

FastAPI로 같은 경로를 만들어 비교하세요.

## 확인 문제

1. WSGI와 ASGI의 차이는?

   <details><summary>정답 보기</summary>ASGI는 비동기를 지원합니다.</details>

=== ch23-python-orm-sqlalchemy-and-database

## 실습

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE u(id INTEGER PRIMARY KEY, name TEXT)")
db.execute("INSERT INTO u(name) VALUES (?)", ("kim",))
print(db.execute("SELECT * FROM u").fetchall())
```

실행 결과

```text
[(1, 'kim')]
```

같은 모델을 SQLAlchemy로 정의하세요.

## 확인 문제

1. N+1 문제란?

   <details><summary>정답 보기</summary>목록 조회 뒤 항목마다 추가 질의가 나가는 것입니다.</details>

=== ch24-python-web-automation-selenium-playwright

## 실습

```python
import time
def retry(fn, n=3):
    for i in range(n):
        try:
            return fn()
        except RuntimeError:
            time.sleep(0.01 * i)
    raise RuntimeError("실패")
state = iter([False, True])
def click():
    if not next(state): raise RuntimeError
    return "클릭"
print(retry(click))
```

실행 결과

```text
클릭
```

Playwright의 자동 대기 기능과 비교하세요.

## 확인 문제

1. 고정 sleep보다 나은 방법은?

   <details><summary>정답 보기</summary>요소 상태를 기다리는 명시적 대기입니다.</details>

=== ch25-python-unit-testing-pytest-and-mock

## 실습

```python
from unittest.mock import Mock
def notify(sender, msg):
    return sender.send(msg.strip())
m = Mock(); m.send.return_value = True
print(notify(m, " hi "))
m.send.assert_called_once_with("hi")
```

실행 결과

```text
True
```

pytest 테스트 함수로 옮기세요.

## 확인 문제

1. Mock을 쓰는 이유는?

   <details><summary>정답 보기</summary>외부 의존 없이 동작을 검증합니다.</details>

=== ch26-python-ai-machine-learning-scikit-learn

## 실습

```python
xs, ys = [1, 2, 3, 4], [3, 5, 7, 9]
mx, my = sum(xs) / 4, sum(ys) / 4
w = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)
print(w, my - w * mx)
```

실행 결과

```text
2.0 1.0
```

`LinearRegression`으로 같은 계수가 나오는지 확인하세요.

## 확인 문제

1. train/test를 나누는 이유는?

   <details><summary>정답 보기</summary>처음 보는 데이터의 성능을 추정합니다.</details>

=== ch27-python-deep-learning-pytorch-basics

## 실습

```python
w = 0.0
for _ in range(50):
    grad = sum(2 * (w * x - 2 * x) * x for x in (1, 2, 3)) / 3
    w -= 0.05 * grad
print(round(w, 3))
```

실행 결과

```text
2.0
```

학습률을 0.5로 바꿔 발산을 확인하고, autograd로 다시 작성하세요.

## 확인 문제

1. 기울기의 역할은?

   <details><summary>정답 보기</summary>손실이 줄어드는 방향을 알려 줍니다.</details>

=== ch28-python-big-data-pyspark-and-parallel

## 실습

```python
from collections import Counter
parts = ["a b a", "b c"]
print(sum((Counter(p.split()) for p in parts), Counter()).most_common())
```

실행 결과

```text
[('a', 2), ('b', 2), ('c', 1)]
```

`multiprocessing.Pool`로 map 단계를 병렬화하세요.

## 확인 문제

1. MapReduce의 두 단계는?

   <details><summary>정답 보기</summary>분산 변환(map)과 합산(reduce)입니다.</details>

=== ch29-python-stdlib-os-sys-subprocess

## 실습

```python
import subprocess, sys, os
r = subprocess.run([sys.executable, "-c", "print(6*7)"], capture_output=True, text=True, check=True)
print(r.stdout.strip(), os.path.basename("/a/b.txt"))
```

실행 결과

```text
42 b.txt
```

`check=True`일 때 실패 코드가 어떻게 처리되는지 확인하세요.

## 확인 문제

1. `shell=True`를 피하는 이유는?

   <details><summary>정답 보기</summary>명령 주입 위험이 있습니다.</details>

=== ch30-python-stdlib-collections-itertools-dataclasses

## 실습

```python
from collections import Counter
from itertools import combinations
from dataclasses import dataclass
@dataclass(frozen=True)
class P:
    x: int
    y: int
print(Counter("banana").most_common(1))
print(list(combinations("abc", 2)))
print(P(1, 2))
```

실행 결과

```text
[('a', 3)]
[('a', 'b'), ('a', 'c'), ('b', 'c')]
P(x=1, y=2)
```

`defaultdict(list)`로 단어를 길이별로 묶으세요.

## 확인 문제

1. `frozen=True`의 효과는?

   <details><summary>정답 보기</summary>속성 변경을 막습니다.</details>

=== ch31-python-stdlib-sqlite3-and-pickle

## 실습

```python
import sqlite3, pickle
db = sqlite3.connect(":memory:")
with db:
    db.execute("CREATE TABLE t(v)")
    db.executemany("INSERT INTO t VALUES (?)", [(1,), (2,)])
print(db.execute("SELECT SUM(v) FROM t").fetchone()[0])
print(pickle.loads(pickle.dumps({"a": 1})))
```

실행 결과

```text
3
{'a': 1}
```

트랜잭션 중 예외를 내 롤백을 확인하세요.

## 확인 문제

1. 신뢰할 수 없는 pickle을 열면?

   <details><summary>정답 보기</summary>임의 코드가 실행될 수 있습니다.</details>

=== ch32-python-stdlib-logging-and-argparse

## 실습

```python
import argparse
p = argparse.ArgumentParser()
p.add_argument("name")
p.add_argument("-n", type=int, default=1)
a = p.parse_args(["kim", "-n", "2"])
print(a.name, a.n)
```

실행 결과

```text
kim 2
```

`--verbose` 플래그로 로그 레벨을 바꾸세요.

## 확인 문제

1. `store_true`는 무엇을 하나요?

   <details><summary>정답 보기</summary>옵션이 있으면 True를 저장합니다.</details>

=== ch33-python-stdlib-hashlib-secrets-ssl

## 실습

```python
import hashlib, secrets, hmac
salt = b"demo-salt"
h = hashlib.pbkdf2_hmac("sha256", b"pw", salt, 100_000)
print(len(h), hmac.compare_digest(h, h), len(secrets.token_hex(16)))
```

실행 결과

```text
32 True 32
```

실제 저장에는 사용자마다 무작위 salt를 쓰세요.

## 확인 문제

1. `compare_digest`를 쓰는 이유는?

   <details><summary>정답 보기</summary>비교 시간 차이로 정보가 새는 것을 줄입니다.</details>

=== ch34-python-stdlib-urllib-and-http-server

## 실습

```python
from urllib.parse import urlencode, urlparse, parse_qs
u = "https://example.com/s?" + urlencode({"q": "파이썬", "p": 2})
print(u)
print(parse_qs(urlparse(u).query))
```

실행 결과

```text
https://example.com/s?q=%ED%8C%8C%EC%9D%B4%EC%8D%AC&p=2
{'q': ['파이썬'], 'p': ['2']}
```

`python3 -m http.server`로 현재 폴더를 열어 보세요(개발용).

## 확인 문제

1. `urlencode`가 필요한 이유는?

   <details><summary>정답 보기</summary>URL에 쓸 수 없는 문자를 인코딩합니다.</details>

=== ch35-python-stdlib-zipfile-tarfile-zlib

## 실습

```python
import zlib, zipfile, io
raw = b"abc" * 1000
c = zlib.compress(raw)
print(len(raw), len(c) < 100, zlib.decompress(c) == raw)
b = io.BytesIO()
with zipfile.ZipFile(b, "w") as z: z.writestr("a.txt", "hi")
print(zipfile.ZipFile(b).namelist())
```

실행 결과

```text
3000 True True
['a.txt']
```

무작위 바이트의 압축률을 비교하세요.

## 확인 문제

1. 신뢰할 수 없는 압축 파일의 위험은?

   <details><summary>정답 보기</summary>경로 이탈과 압축 폭탄입니다.</details>

=== ch36-cpython-c-api-architecture-and-objects

## 실습

```python
import sys
x = []
print(type(x).__name__, id(x) > 0, x.__class__ is list, sys.getsizeof(x) > 0)
```

실행 결과

```text
list True True True
```

`int`, `str`의 타입 객체도 확인하세요.

## 확인 문제

1. C API에서 모든 객체의 기본 타입은?

   <details><summary>정답 보기</summary>PyObject입니다.</details>

=== ch37-cpython-reference-counting-and-memory

## 실습

```python
import sys, gc, weakref
class N: pass
a = N(); before = sys.getrefcount(a); b = a
print(sys.getrefcount(a) - before)
w = weakref.ref(a); del a, b
gc.collect(); print(w() is None)
```

실행 결과

```text
1
True
```

순환 참조를 만들고 `gc.collect()` 반환값을 보세요.

## 확인 문제

1. 참조 카운트만으로 못 지우는 것은?

   <details><summary>정답 보기</summary>순환 참조입니다.</details>

=== ch38-cpython-c-exception-handling-and-args

## 실습

```python
def add(a, b, /, *, scale=1):
    return (a + b) * scale
print(add(1, 2, scale=10))
try:
    add(a=1, b=2)
except TypeError:
    print("위치 전용 인자")
```

실행 결과

```text
30
위치 전용 인자
```

C에서 `PyArg_ParseTuple`이 하는 일을 설명하세요.

## 확인 문제

1. C API에서 실패를 알리는 방법은?

   <details><summary>정답 보기</summary>예외를 설정하고 NULL을 반환합니다.</details>

=== ch39-cpython-c-concrete-objects-long-unicode-dict

## 실습

```python
import sys
print((10 ** 30).bit_length())
print(len("가a"), len("가a".encode()))
print(sys.getsizeof("a" * 10) < sys.getsizeof("가" * 10))
```

실행 결과

```text
100
2 4
True
```

이모지의 길이와 바이트 수를 확인하세요.

## 확인 문제

1. 파이썬 int의 크기 제한은?

   <details><summary>정답 보기</summary>메모리가 허용하는 한 커집니다.</details>

=== ch40-cpython-c-extension-module-creation

## 실습

```python
import math
print(callable(math.sqrt), type(math.sqrt).__name__)
```

실행 결과

```text
True builtin_function_or_method
```

`PyModuleDef`로 `add` 함수를 가진 모듈을 빌드해 보세요(C 컴파일러 필요).

## 확인 문제

1. 확장 모듈 초기화 함수의 이름 규칙은?

   <details><summary>정답 보기</summary>PyInit_모듈이름입니다.</details>

=== ch41-python-idle-editors-pycharm-vscode-wing

## 실습

```python
def avg(values):
    total = 0
    for v in values:
        total += v
    return total / len(values)
print(avg([80, 90, 100]))
```

실행 결과

```text
90.0
```

편집기에서 반복문에 중단점을 걸고 `total` 변화를 관찰하세요.

## 확인 문제

1. 디버거가 print보다 나은 점은?

   <details><summary>정답 보기</summary>실행을 멈추고 상태를 살필 수 있습니다.</details>

=== ch42-python-practical-lists-matrices-and-aliasing

## 실습

```python
m = [[1, 2], [3, 4]]
t = [list(r) for r in zip(*m)]
shallow = m.copy(); shallow[0][0] = 9
print(t, m)
```

실행 결과

```text
[[1, 3], [2, 4]] [[9, 2], [3, 4]]
```

`copy.deepcopy`로 바꿔 비교하세요.

## 확인 문제

1. 얕은 복사의 한계는?

   <details><summary>정답 보기</summary>안쪽 객체를 공유합니다.</details>

=== ch43-python-practical-string-processing-and-file-analysis

## 실습

```python
import re
from collections import Counter
log = "GET /a 200\nGET /b 404\nGET /a 200"
print(Counter(re.findall(r" (\d{3})$", log, re.M)))
print("-".join(" a b ".split()))
```

실행 결과

```text
Counter({'200': 2, '404': 1})
a-b
```

경로별 요청 수를 세어 보세요.

## 확인 문제

1. 문자열을 많이 이을 때는?

   <details><summary>정답 보기</summary>`join`을 씁니다.</details>

=== ch44-python-practical-tuples-dictionaries-and-sets

## 실습

```python
scores = {("kim", "math"): 90, ("lee", "math"): 85}
best = max(scores, key=scores.get)
print(best[0], sorted({n for n, _ in scores}))
```

실행 결과

```text
kim ['kim', 'lee']
```

과목별 평균을 구하세요.

## 확인 문제

1. 튜플을 키로 쓸 수 있는 이유는?

   <details><summary>정답 보기</summary>불변이고 해시 가능합니다.</details>

=== ch45-python-practical-turtle-graphics-drawing

## 실습

```python
import math
pts = [(round(50 * math.cos(math.radians(72 * i))), round(50 * math.sin(math.radians(72 * i)))) for i in range(5)]
print(pts)
```

실행 결과

```text
[(50, 0), (15, 48), (-40, 29), (-40, -29), (15, -48)]
```

`turtle`로 `forward(100); left(72)`를 다섯 번 반복해 오각형을 그리세요.

## 확인 문제

1. 정n각형의 외각은?

   <details><summary>정답 보기</summary>360/n도입니다.</details>

=== ch46-python-practical-3d-matrix-cube-view-algorithm

## 실습

```python
cube = [[[z * 4 + y * 2 + x for x in range(2)] for y in range(2)] for z in range(2)]
front = cube[0]
top = [layer[0] for layer in cube]
side = [[row[0] for row in layer] for layer in cube]
print(front, top, side)
```

실행 결과

```text
[[0, 1], [2, 3]] [[0, 1], [4, 5]] [[0, 2], [4, 6]]
```

면을 90도 회전하는 함수를 작성하세요.

## 확인 문제

1. `cube[z][y][x]`에서 윗면을 고정하는 인덱스는?

   <details><summary>정답 보기</summary>y=0입니다.</details>
