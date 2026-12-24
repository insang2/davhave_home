=== ch01-ds-introduction-and-time-complexity

## 핵심 해설

자료구조를 고르는 기준은 자주 하는 연산(탐색·삽입·삭제)의 비용입니다. 빅오는 입력 n이 커질 때 연산 횟수가 늘어나는 모양을 나타냅니다.

## 실습

```python
def linear(n): return sum(1 for _ in range(n))
def binary(n):
    steps = 0
    while n: n //= 2; steps += 1
    return steps
for n in (1000, 1_000_000): print(n, linear(n), binary(n))
```

실행 결과

```text
1000 1000 10
1000000 1000000 20
```

n을 1000배 늘릴 때 두 방식의 횟수가 각각 어떻게 변하는지 설명하세요.

## 확인 문제

1. O(log n)이 되는 전형적인 이유는?

   <details><summary>정답 보기</summary>매 단계 후보를 일정 비율로 줄이기 때문입니다.</details>
2. O(2n+5)는 어떻게 적나요?

   <details><summary>정답 보기</summary>O(n). 상수와 낮은 차수는 버립니다.</details>

=== ch01-배열과-동적-배열

## 핵심 해설

동적 배열은 용량이 차면 더 큰 배열을 잡아 복사합니다. 가끔 비싸지만 평균(분할 상환)으로는 append가 O(1)입니다.

## 실습

```python
import sys
a, last = [], 0
for i in range(20):
    a.append(i)
    size = sys.getsizeof(a)
    if size != last: print(len(a), size); last = size
```

실행 결과

```text
1 88
5 120
9 184
17 248
```

`a.insert(0, x)`가 O(n)인 이유를 설명하세요.

## 확인 문제

1. 인덱스 접근이 O(1)인 이유는?

   <details><summary>정답 보기</summary>시작 주소에 오프셋을 더해 바로 계산합니다.</details>
2. 분할 상환 분석이란?

   <details><summary>정답 보기</summary>연산 여러 번의 총비용을 횟수로 나눠 평가하는 방법입니다.</details>

=== ch02-arrays-tuples-and-dynamic-array-memory

## 핵심 해설

리스트는 객체 참조를 연속으로 담는 가변 배열이고, 튜플은 만든 뒤 바꿀 수 없습니다. 얕은 복사는 안쪽 객체를 공유합니다.

## 실습

```python
grid = [[0] * 3] * 2
grid[0][0] = 1
safe = [[0] * 3 for _ in range(2)]
safe[0][0] = 1
print(grid)
print(safe)
```

실행 결과

```text
[[1, 0, 0], [1, 0, 0]]
[[1, 0, 0], [0, 0, 0]]
```

3차원 격자를 안전하게 만드는 식을 써 보세요.

## 확인 문제

1. `[[0]*3]*2`의 문제는?

   <details><summary>정답 보기</summary>같은 내부 리스트를 두 번 참조합니다.</details>
2. 튜플을 딕셔너리 키로 쓸 수 있는 조건은?

   <details><summary>정답 보기</summary>모든 원소가 해시 가능해야 합니다.</details>

=== ch02-연결-리스트

## 핵심 해설

노드가 다음 노드의 참조를 가지며 메모리에 흩어져 있습니다. 위치를 알면 삽입은 O(1), 위치를 찾는 데는 O(n)입니다.

## 실습

```python
class Node:
    def __init__(self, v, nxt=None): self.v, self.next = v, nxt
head = Node(1, Node(2, Node(3)))
prev = None
while head:
    head.next, prev, head = prev, head, head.next
while prev: print(prev.v, end=" "); prev = prev.next
```

실행 결과

```text
3 2 1
```

가운데 노드를 한 번의 순회로 찾아 보세요(빠른/느린 포인터).

## 확인 문제

1. 배열보다 불리한 점은?

   <details><summary>정답 보기</summary>임의 접근이 O(n)이고 캐시 효율이 낮습니다.</details>
2. 뒤집기의 추가 공간은?

   <details><summary>정답 보기</summary>O(1)입니다.</details>

=== ch03-singly-linked-list-and-memory-pointers

## 핵심 해설

더미(sentinel) 머리 노드를 두면 첫 노드 삭제를 따로 처리하지 않아도 됩니다.

## 실습

```python
class Node:
    def __init__(self, v=None, nxt=None): self.v, self.next = v, nxt
def remove(head, x):
    dummy = cur = Node(nxt=head)
    while cur.next:
        if cur.next.v == x: cur.next = cur.next.next
        else: cur = cur.next
    return dummy.next
h = remove(Node(2, Node(1, Node(2, Node(3)))), 2)
while h: print(h.v, end=" "); h = h.next
```

실행 결과

```text
1 3
```

정렬된 리스트에서 중복을 제거하는 함수를 작성하세요.

## 확인 문제

1. 더미 노드의 장점은?

   <details><summary>정답 보기</summary>머리 삭제·삽입의 특수 처리가 없어집니다.</details>
2. 꼬리 삽입을 O(1)로 만들려면?

   <details><summary>정답 보기</summary>꼬리 참조를 함께 유지합니다.</details>

=== ch03-스택과-큐

## 핵심 해설

스택은 후입선출, 큐는 선입선출입니다. 파이썬에서는 스택에 list, 큐에 deque를 씁니다.

## 실습

```python
from collections import deque
s = [1, 2, 3]
q = deque([1, 2, 3])
print(s.pop(), q.popleft())
```

실행 결과

```text
3 1
```

스택 두 개로 큐를 구현해 보세요.

## 확인 문제

1. list의 pop(0)이 느린 이유는?

   <details><summary>정답 보기</summary>뒤 원소를 모두 당겨야 해 O(n)입니다.</details>
2. 함수 호출에 쓰이는 구조는?

   <details><summary>정답 보기</summary>스택입니다.</details>

=== ch04-doubly-and-circular-linked-lists

## 핵심 해설

이중 연결 리스트는 앞뒤 참조를 모두 가져, 노드 참조만 있으면 O(1)에 삭제합니다. 원형 리스트는 끝이 처음을 가리켜 순환 처리에 적합합니다. LRU 캐시가 대표적인 활용입니다.

## 실습

```python
from collections import OrderedDict
cache = OrderedDict()
def put(k, cap=2):
    if k in cache: cache.move_to_end(k)
    cache[k] = True
    if len(cache) > cap: cache.popitem(last=False)
for k in "ABACB": put(k); print(k, list(cache))
```

실행 결과

```text
A ['A']
B ['A', 'B']
A ['B', 'A']
C ['A', 'C']
B ['C', 'B']
```

직접 prev/next 노드로 LRU 캐시를 구현해 보세요.

## 확인 문제

1. 단일 리스트 대비 비용은?

   <details><summary>정답 보기</summary>노드마다 참조 하나가 더 들고 갱신할 링크가 늘어납니다.</details>
2. LRU에서 버리는 항목은?

   <details><summary>정답 보기</summary>가장 오래 사용하지 않은 항목입니다.</details>

=== ch04-해시-테이블

## 핵심 해설

해시 값으로 칸을 정해 평균 O(1)에 찾습니다. 충돌이 몰리면 최악 O(n)입니다.

## 실습

```python
words = "a b a c b a".split()
count = {}
for w in words: count[w] = count.get(w, 0) + 1
print(sorted(count.items(), key=lambda x: -x[1]))
```

실행 결과

```text
[('a', 3), ('b', 2), ('c', 1)]
```

배열에서 합이 10인 두 수를 O(n)에 찾아 보세요.

## 확인 문제

1. 적재율이 높아지면?

   <details><summary>정답 보기</summary>충돌이 늘어 재해싱이 필요합니다.</details>
2. 키에 가변 객체를 못 쓰는 이유는?

   <details><summary>정답 보기</summary>값이 바뀌면 해시가 달라져 찾을 수 없습니다.</details>

=== ch05-stack-adt-and-expression-evaluation

## 핵심 해설

후위 표기식은 괄호 없이 스택 하나로 계산합니다. 피연산자는 넣고, 연산자를 만나면 두 개를 꺼내 계산해 다시 넣습니다.

## 실습

```python
def rpn(expr):
    st = []
    for t in expr.split():
        if t in "+-*":
            b, a = st.pop(), st.pop()
            st.append({"+": a+b, "-": a-b, "*": a*b}[t])
        else: st.append(int(t))
    return st.pop()
print(rpn("3 4 + 5 *"), rpn("10 2 8 * -"))
```

실행 결과

```text
35 -6
```

괄호 문자열 `([]{})`의 짝이 맞는지 검사하는 함수를 작성하세요.

## 확인 문제

1. 먼저 꺼낸 값은 어느 피연산자인가요?

   <details><summary>정답 보기</summary>오른쪽 피연산자입니다.</details>
2. 스택 ADT의 기본 연산은?

   <details><summary>정답 보기</summary>push, pop, peek, isEmpty입니다.</details>

=== ch05-이진-탐색-트리

## 핵심 해설

왼쪽은 작고 오른쪽은 큰 값입니다. 중위 순회하면 정렬 순서가 나옵니다.

## 실습

```python
t = {}
def insert(n, v):
    if n is None: return {"v": v, "l": None, "r": None}
    k = "l" if v < n["v"] else "r"
    n[k] = insert(n[k], v); return n
def inorder(n): return inorder(n["l"]) + [n["v"]] + inorder(n["r"]) if n else []
def height(n): return 1 + max(height(n["l"]), height(n["r"])) if n else 0
for data in ([50, 30, 70, 20, 40], [1, 2, 3, 4, 5]):
    root = None
    for v in data: root = insert(root, v)
    print(inorder(root), "높이", height(root))
```

실행 결과

```text
[20, 30, 40, 50, 70] 높이 3
[1, 2, 3, 4, 5] 높이 5
```

탐색 함수를 반복문으로 작성하세요.

## 확인 문제

1. 정렬된 순서로 삽입하면?

   <details><summary>정답 보기</summary>한쪽으로 치우쳐 탐색이 O(n)이 됩니다.</details>
2. 자식이 둘인 노드 삭제 방법은?

   <details><summary>정답 보기</summary>중위 후속자(또는 선행자) 값으로 바꾼 뒤 그 노드를 삭제합니다.</details>

=== ch06-queue-adt-circular-queue-and-deques

## 핵심 해설

원형 큐는 고정 배열의 인덱스를 나머지 연산으로 돌려 빈 앞자리를 재사용합니다. 덱은 양끝에서 O(1) 삽입·삭제합니다.

## 실습

```python
from collections import deque
buf, head, size = [None]*3, 0, 0
for x in "ABCD":
    buf[(head + size) % 3] = x
    if size < 3: size += 1
    else: head = (head + 1) % 3
print([buf[(head+i) % 3] for i in range(size)])
recent = deque(maxlen=3)
recent.extend("ABCD"); print(list(recent))
```

실행 결과

```text
['B', 'C', 'D']
['B', 'C', 'D']
```

덱으로 회문 검사를 구현하세요.

## 확인 문제

1. 원형 큐에서 빈 상태와 가득 찬 상태를 구분하는 방법은?

   <details><summary>정답 보기</summary>크기를 따로 두거나 한 칸을 비워 둡니다.</details>
2. 덱의 양끝 연산 비용은?

   <details><summary>정답 보기</summary>O(1)입니다.</details>

=== ch06-자가-균형-트리

## 핵심 해설

삽입·삭제 때 회전으로 높이를 O(log n)으로 유지합니다. AVL은 균형이 엄격하고 레드블랙은 회전이 적습니다.

## 실습

```python
def rotate_right(n):
    l = n[1]
    return (l[0], l[1], (n[0], l[2], n[2]))
tree = (3, (2, (1, None, None), None), None)
print(rotate_right(tree))
```

실행 결과

```text
(2, (1, None, None), (3, None, None))
```

왼쪽 회전 함수를 작성하고 두 회전이 서로를 되돌리는지 확인하세요.

## 확인 문제

1. 회전 후에도 유지되는 것은?

   <details><summary>정답 보기</summary>중위 순회 순서입니다.</details>
2. LR 형태의 불균형은?

   <details><summary>정답 보기</summary>왼쪽 자식을 왼쪽 회전한 뒤 오른쪽 회전합니다.</details>

=== ch07-b-트리

## 핵심 해설

노드 하나에 키를 여러 개 담아 높이를 낮춥니다. 디스크 페이지 읽기 횟수를 줄여 DB 인덱스에 쓰입니다.

## 실습

```python
import math
for fanout in (2, 100):
    print(f"분기 {fanout}: 100만 건 높이 약 {math.ceil(math.log(1_000_000, fanout))}")
```

실행 결과

```text
분기 2: 100만 건 높이 약 20
분기 100: 100만 건 높이 약 3
```

분기 500일 때 10억 건의 높이를 계산하세요.

## 확인 문제

1. B+트리의 차이는?

   <details><summary>정답 보기</summary>데이터는 리프에만 두고 리프를 연결해 범위 검색이 빠릅니다.</details>
2. 노드가 가득 차면?

   <details><summary>정답 보기</summary>가운데 키를 부모로 올리고 분할합니다.</details>

=== ch07-priority-queue-and-binary-heap

## 핵심 해설

이진 힙은 완전 이진 트리를 배열에 담습니다. 부모는 (i-1)//2, 자식은 2i+1과 2i+2입니다. 삽입·삭제는 O(log n)입니다.

## 실습

```python
import heapq
h = []
for job in [(3, "백업"), (1, "장애 대응"), (2, "배포")]: heapq.heappush(h, job)
while h: print(heapq.heappop(h))
```

실행 결과

```text
(1, '장애 대응')
(2, '배포')
(3, '백업')
```

가장 큰 값 3개를 크기 3의 최소 힙으로 구해 보세요.

## 확인 문제

1. heapq는 최소 힙인가요 최대 힙인가요?

   <details><summary>정답 보기</summary>기본은 최소 힙입니다.</details>
2. heapify의 시간 복잡도는?

   <details><summary>정답 보기</summary>O(n)입니다.</details>

=== ch08-hash-table-and-hash-functions

## 핵심 해설

좋은 해시 함수는 결정적이고 값을 고르게 퍼뜨리며 빨라야 합니다. 칸 번호는 보통 해시 값을 테이블 크기로 나눈 나머지입니다.

## 실습

```python
def h(s, m=8):
    v = 0
    for c in s: v = (v * 31 + ord(c)) % m
    return v
for w in ["ab", "ba", "cat", "act"]: print(w, h(w))
```

실행 결과

```text
ab 1
ba 7
cat 6
act 2
```

문자 코드 합만 쓰는 해시가 "ab"와 "ba"에서 충돌하는 것을 확인하세요.

## 확인 문제

1. 해시 함수의 결정성이란?

   <details><summary>정답 보기</summary>같은 입력은 항상 같은 값을 냅니다.</details>
2. 비밀번호 저장에 일반 해시를 쓰면 안 되는 이유는?

   <details><summary>정답 보기</summary>너무 빨라 대입 공격에 약합니다. 전용 알고리즘을 씁니다.</details>

=== ch08-힙과-우선순위

## 핵심 해설

최대 힙이 필요하면 값의 부호를 바꿔 heapq에 넣습니다.

## 실습

```python
import heapq
h = [-x for x in [5, 1, 9, 3]]
heapq.heapify(h)
print([-heapq.heappop(h) for _ in range(len(h))])
```

실행 결과

```text
[9, 5, 3, 1]
```

힙 정렬을 함수로 만들고 복잡도를 설명하세요.

## 확인 문제

1. 힙은 완전히 정렬되어 있나요?

   <details><summary>정답 보기</summary>아니요. 부모와 자식의 대소만 보장합니다.</details>
2. 루트 조회 비용은?

   <details><summary>정답 보기</summary>O(1)입니다.</details>

=== ch09-collision-resolution-chaining-and-open-addressing

## 핵심 해설

체이닝은 칸마다 목록을 두고, 개방 주소법은 다른 빈 칸을 찾아 넣습니다. 개방 주소법에서 삭제할 때는 삭제 표시를 남겨야 탐색이 끊기지 않습니다.

## 실습

```python
m = 7
table = [None] * m
for k in [10, 17, 24, 3]:
    i = k % m
    while table[i] is not None: i = (i + 1) % m
    table[i] = k
print(table)
```

실행 결과

```text
[None, None, None, 10, 17, 24, 3]
```

같은 키를 체이닝으로 저장한 결과와 비교하세요.

## 확인 문제

1. 선형 탐사의 단점은?

   <details><summary>정답 보기</summary>1차 군집이 생겨 탐색이 길어집니다.</details>
2. 개방 주소법의 적재율 한계는?

   <details><summary>정답 보기</summary>1을 넘을 수 없습니다.</details>

=== ch09-그래프-표현

## 핵심 해설

인접 리스트는 O(V+E) 공간, 인접 행렬은 O(V²) 공간이며 간선 확인이 O(1)입니다.

## 실습

```python
edges = [(0,1),(0,2),(1,3)]
adj = [[] for _ in range(4)]
mat = [[0]*4 for _ in range(4)]
for a, b in edges:
    adj[a].append(b); adj[b].append(a); mat[a][b] = mat[b][a] = 1
print(adj)
print(mat)
```

실행 결과

```text
[[1, 2], [0, 3], [0], [1]]
[[0, 1, 1, 0], [1, 0, 0, 1], [1, 0, 0, 0], [0, 1, 0, 0]]
```

방향 그래프로 바꿔 진입 차수를 계산하세요.

## 확인 문제

1. 희소 그래프에 유리한 표현은?

   <details><summary>정답 보기</summary>인접 리스트입니다.</details>
2. 무방향 그래프 인접 행렬의 특징은?

   <details><summary>정답 보기</summary>대칭입니다.</details>

=== ch10-trees-and-binary-tree-traversals

## 핵심 해설

전위는 노드를 먼저, 중위는 가운데, 후위는 마지막에 방문합니다. 레벨 순회는 큐를 씁니다.

## 실습

```python
T = ("A", ("B", ("D",None,None), None), ("C",None,None))
def walk(n, o):
    if not n: return ""
    v, l, r = n
    a, b = walk(l, o), walk(r, o)
    return {"pre": v+a+b, "in": a+v+b, "post": a+b+v}[o]
for o in ("pre","in","post"): print(o, walk(T, o))
```

실행 결과

```text
pre ABDC
in DBAC
post DBCA
```

레벨 순회를 deque로 작성하세요.

## 확인 문제

1. 디렉터리 크기 합산에 맞는 순회는?

   <details><summary>정답 보기</summary>자식을 먼저 처리하는 후위 순회입니다.</details>
2. 노드 n개 트리의 간선 수는?

   <details><summary>정답 보기</summary>n-1개입니다.</details>

=== ch10-고급-자료구조

## 핵심 해설

트라이, 분리 집합, 세그먼트 트리처럼 특정 질의에 맞춘 구조를 고르면 복잡도가 크게 줄어듭니다.

## 실습

```python
pre = [0]
for x in [3,1,4,1,5,9]: pre.append(pre[-1] + x)
print("구간[1,4] 합:", pre[5] - pre[1])
```

실행 결과

```text
구간[1,4] 합: 11
```

값이 자주 바뀐다면 누적 합 대신 무엇을 써야 하는지 설명하세요.

## 확인 문제

1. 누적 합의 질의·갱신 비용은?

   <details><summary>정답 보기</summary>질의 O(1), 갱신 O(n)입니다.</details>
2. 접두사 검색에 맞는 구조는?

   <details><summary>정답 보기</summary>트라이입니다.</details>

=== ch11-binary-search-tree-bst

## 핵심 해설

BST는 비교할 때마다 한쪽 가지만 내려갑니다. 비용은 트리 높이 h에 비례합니다.

## 실습

```python
import bisect
keys = []
for v in [50,30,70,20,40]: bisect.insort(keys, v)
i = bisect.bisect_left(keys, 35)
print(keys, "35의 후속값:", keys[i])
```

실행 결과

```text
[20, 30, 40, 50, 70] 35의 후속값: 40
```

노드 기반 BST에 최솟값 찾기와 범위 검색을 구현하세요.

## 확인 문제

1. BST의 최솟값은 어디에 있나요?

   <details><summary>정답 보기</summary>가장 왼쪽 노드입니다.</details>
2. 균형 BST의 탐색 비용은?

   <details><summary>정답 보기</summary>O(log n)입니다.</details>

=== ch12-self-balancing-avl-trees

## 핵심 해설

AVL은 모든 노드에서 좌우 높이 차(균형 인수)가 1 이하입니다. 벗어나면 LL, RR, LR, RL 네 가지 회전으로 복구합니다.

## 실습

```python
def height(t): return 0 if not t else 1 + max(height(t[1]), height(t[2]))
def bf(t): return height(t[1]) - height(t[2])
t = (3, (2, (1,None,None), None), None)
print("회전 전", bf(t))
t = (t[1][0], t[1][1], (t[0], t[1][2], t[2]))
print("회전 후", bf(t))
```

실행 결과

```text
회전 전 2
회전 후 0
```

30, 10, 20 순으로 삽입할 때 필요한 회전을 적어 보세요.

## 확인 문제

1. 균형 인수의 허용 값은?

   <details><summary>정답 보기</summary>-1, 0, 1입니다.</details>
2. AVL이 레드블랙보다 유리한 경우는?

   <details><summary>정답 보기</summary>탐색이 삽입·삭제보다 훨씬 많을 때입니다.</details>

=== ch13-red-black-trees

## 핵심 해설

루트는 검정, 빨강의 자식은 검정, 모든 경로의 검정 노드 수가 같다는 규칙으로 높이를 2log(n+1) 이하로 묶습니다.

## 실습

```python
import math
for n in (1_000, 1_000_000):
    print(n, "이상적", math.ceil(math.log2(n+1)), "RB 상한", math.floor(2*math.log2(n+1)))
```

실행 결과

```text
1000 이상적 10 RB 상한 19
1000000 이상적 20 RB 상한 39
```

규칙 위반 트리를 검사하는 함수의 설계를 적어 보세요.

## 확인 문제

1. 새 노드의 색은?

   <details><summary>정답 보기</summary>빨강입니다. 검정 높이를 바꾸지 않기 위해서입니다.</details>
2. 대표적인 사용처는?

   <details><summary>정답 보기</summary>Java의 TreeMap, C++ 표준 라이브러리의 map 구현 등입니다.</details>

=== ch14-multi-way-search-trees-b-tree-and-b-plus-tree

## 핵심 해설

m차 B트리의 노드는 자식을 최대 m개 가지며 모든 리프의 깊이가 같습니다. B+트리는 리프를 연결해 범위 검색을 순차 읽기로 처리합니다.

## 실습

```python
leaves = [[1,3],[5,7],[9,11],[13,15]]
def scan(lo, hi): return [k for leaf in leaves for k in leaf if lo <= k <= hi]
print(scan(4, 12))
```

실행 결과

```text
[5, 7, 9, 11]
```

시작 리프를 이진 탐색으로 찾도록 개선하세요.

## 확인 문제

1. 모든 리프의 깊이가 같은 이유는?

   <details><summary>정답 보기</summary>분할이 아래에서 위로 전파되어 루트에서만 높이가 늘기 때문입니다.</details>
2. 범위 검색에 B+트리가 유리한 이유는?

   <details><summary>정답 보기</summary>리프가 연결 리스트로 이어져 있습니다.</details>

=== ch15-trie-data-structure-for-prefix-search

## 핵심 해설

문자를 간선으로 삼아 접두사를 공유합니다. 탐색 비용은 단어 수와 무관하게 문자열 길이에 비례합니다.

## 실습

```python
root = {}
for w in ["car","cart","cat","dog"]:
    n = root
    for c in w: n = n.setdefault(c, {})
    n["$"] = w
def words(n): return [n["$"]] if "$" in n and len(n)==1 else ([n["$"]] if "$" in n else []) + [x for k,c in n.items() if k!="$" for x in words(c)]
def prefix(p):
    n = root
    for c in p:
        if c not in n: return []
        n = n[c]
    return words(n)
print(prefix("ca"))
```

실행 결과

```text
['car', 'cart', 'cat']
```

접두사로 시작하는 단어 수를 O(길이)에 구하도록 카운트를 추가하세요.

## 확인 문제

1. 트라이의 단점은?

   <details><summary>정답 보기</summary>노드와 포인터가 많아 메모리를 많이 씁니다.</details>
2. 단어 끝 표시가 필요한 이유는?

   <details><summary>정답 보기</summary>car처럼 다른 단어의 접두사인 단어를 구분합니다.</details>

=== ch16-disjoint-set-and-union-find

## 핵심 해설

find는 대표 원소를 찾고 union은 두 집합을 합칩니다. 경로 압축과 크기 기준 합치기를 함께 쓰면 거의 상수 시간입니다.

## 실습

```python
p = list(range(5))
def find(x):
    while p[x] != x: p[x] = p[p[x]]; x = p[x]
    return x
def union(a, b):
    a, b = find(a), find(b)
    if a == b: return False
    p[b] = a; return True
print([union(*e) for e in [(0,1),(1,2),(0,2),(3,4)]])
```

실행 결과

```text
[True, True, False, True]
```

크기 배열을 추가해 작은 집합을 큰 집합에 붙이세요.

## 확인 문제

1. union이 False면 무방향 그래프에서 무엇을 뜻하나요?

   <details><summary>정답 보기</summary>그 간선이 사이클을 만듭니다.</details>
2. 경로 압축이란?

   <details><summary>정답 보기</summary>find 중에 노드를 루트 쪽에 가깝게 다시 연결하는 것입니다.</details>

=== ch17-graph-representation-adjacency-matrix-and-list

## 핵심 해설

가중 그래프는 인접 리스트에 (이웃, 가중치)를 담습니다. 행렬은 간선이 없는 칸을 무한대로 둡니다.

## 실습

```python
g = {}
for a, b, w in [("서울","대전",140),("대전","부산",200),("서울","강릉",170)]:
    g.setdefault(a, []).append((b,w)); g.setdefault(b, []).append((a,w))
for k, v in g.items(): print(k, v)
```

실행 결과

```text
서울 [('대전', 140), ('강릉', 170)]
대전 [('서울', 140), ('부산', 200)]
부산 [('대전', 200)]
강릉 [('서울', 170)]
```

같은 그래프를 4×4 행렬로 바꾸세요.

## 확인 문제

1. 완전 그래프의 간선 수는?

   <details><summary>정답 보기</summary>V(V-1)/2입니다.</details>
2. 차수 합과 간선 수의 관계는?

   <details><summary>정답 보기</summary>차수의 합은 간선 수의 두 배입니다.</details>

=== ch18-graph-traversals-dfs-and-bfs

## 핵심 해설

BFS는 큐로 가까운 정점부터, DFS는 스택이나 재귀로 깊이 우선 방문합니다. 둘 다 O(V+E)입니다.

## 실습

```python
from collections import deque
g = {1:[2,3], 2:[4], 3:[4], 4:[]}
def bfs(s):
    seen, q, out = {s}, deque([s]), []
    while q:
        u = q.popleft(); out.append(u)
        for v in g[u]:
            if v not in seen: seen.add(v); q.append(v)
    return out
def dfs(u, seen): 
    seen.append(u)
    for v in g[u]:
        if v not in seen: dfs(v, seen)
    return seen
print(bfs(1), dfs(1, []))
```

실행 결과

```text
[1, 2, 3, 4] [1, 2, 4, 3]
```

BFS로 각 정점까지의 거리를 구하세요.

## 확인 문제

1. 가중치 없는 최단 경로에 맞는 것은?

   <details><summary>정답 보기</summary>BFS입니다.</details>
2. 방문 표시를 큐에 넣을 때 하는 이유는?

   <details><summary>정답 보기</summary>같은 정점이 중복 삽입되는 것을 막습니다.</details>

=== ch19-minimum-spanning-tree-mst

## 핵심 해설

MST는 모든 정점을 최소 비용으로 잇는 트리입니다. 크루스칼은 가벼운 간선부터 사이클 없이 고릅니다.

## 실습

```python
edges = [(1,0,1),(4,0,2),(2,1,2),(5,2,3),(7,1,3)]
p = list(range(4))
def find(x):
    while p[x] != x: p[x] = p[p[x]]; x = p[x]
    return x
total = 0
for w,a,b in sorted(edges):
    ra, rb = find(a), find(b)
    if ra != rb: p[rb] = ra; total += w; print(a,b,w)
print("합", total)
```

실행 결과

```text
0 1 1
1 2 2
2 3 5
합 8
```

프림 알고리즘을 heapq로 구현해 합이 같은지 확인하세요.

## 확인 문제

1. MST의 간선 수는?

   <details><summary>정답 보기</summary>V-1개입니다.</details>
2. 크루스칼의 지배 비용은?

   <details><summary>정답 보기</summary>간선 정렬 O(E log E)입니다.</details>

=== ch20-shortest-path-dijkstra-and-bellman-ford

## 핵심 해설

다익스트라는 음수 간선이 없을 때 우선순위 큐로 가장 가까운 정점을 확정합니다. 벨만-포드는 음수 간선을 허용하고 음수 사이클을 검출합니다.

## 실습

```python
import heapq
g = {"A":[("B",4),("C",1)], "B":[("D",1)], "C":[("B",2),("D",5)], "D":[]}
dist = {"A":0}; h = [(0,"A")]
while h:
    d,u = heapq.heappop(h)
    if d > dist[u]: continue
    for v,w in g[u]:
        if d+w < dist.get(v, 10**9): dist[v] = d+w; heapq.heappush(h,(d+w,v))
print(dist)
```

실행 결과

```text
{'A': 0, 'B': 3, 'C': 1, 'D': 4}
```

부모 배열을 추가해 A→D 경로를 출력하세요.

## 확인 문제

1. 다익스트라가 음수 간선에서 틀릴 수 있는 이유는?

   <details><summary>정답 보기</summary>확정한 거리가 나중에 더 짧아질 수 있습니다.</details>
2. 벨만-포드의 복잡도는?

   <details><summary>정답 보기</summary>O(VE)입니다.</details>

=== ch21-all-pairs-shortest-path-floyd-warshall

## 핵심 해설

경유지 k를 하나씩 허용하며 모든 쌍의 거리를 갱신합니다. O(V³)이라 정점이 적을 때 씁니다.

## 실습

```python
I = 10**9
d = [[0,4,11],[6,0,2],[3,I,0]]
for k in range(3):
    for i in range(3):
        for j in range(3): d[i][j] = min(d[i][j], d[i][k]+d[k][j])
for row in d: print(row)
```

실행 결과

```text
[0, 4, 6]
[5, 0, 2]
[3, 7, 0]
```

k 반복을 가장 안쪽으로 옮기면 왜 틀릴 수 있는지 설명하세요.

## 확인 문제

1. 반복 순서에서 가장 바깥은?

   <details><summary>정답 보기</summary>경유지 k입니다.</details>
2. 음수 사이클은 어떻게 알 수 있나요?

   <details><summary>정답 보기</summary>대각선 d[i][i]가 음수가 됩니다.</details>

=== ch22-topological-sorting-and-dag

## 핵심 해설

순환 없는 방향 그래프에서 선행 조건을 지키는 순서를 구합니다. 진입 차수 0인 정점부터 제거합니다.

## 실습

```python
from graphlib import TopologicalSorter
deps = {"배포":{"테스트"}, "테스트":{"빌드"}, "빌드":{"코드"}}
print(list(TopologicalSorter(deps).static_order()))
```

실행 결과

```text
['코드', '빌드', '테스트', '배포']
```

칸(Kahn) 알고리즘을 직접 구현하세요.

## 확인 문제

1. 사이클이 있으면?

   <details><summary>정답 보기</summary>위상 정렬이 불가능합니다.</details>
2. 결과는 유일한가요?

   <details><summary>정답 보기</summary>아닐 수 있습니다.</details>

=== ch23-segment-tree-and-fenwick-tree

## 핵심 해설

둘 다 값 갱신과 구간 합을 O(log n)에 처리합니다. 펜윅 트리는 코드가 짧고, 세그먼트 트리는 최솟값 등 다양한 질의에 씁니다.

## 실습

```python
n = 6; t = [0]*(n+1)
def add(i, v):
    while i <= n: t[i] += v; i += i & -i
def pre(i):
    s = 0
    while i: s += t[i]; i -= i & -i
    return s
for i,x in enumerate([3,1,4,1,5,9],1): add(i,x)
print(pre(5)-pre(1)); add(3, 10); print(pre(5)-pre(1))
```

실행 결과

```text
11
21
```

구간 최솟값 세그먼트 트리를 구현하세요.

## 확인 문제

1. `i & -i`는 무엇인가요?

   <details><summary>정답 보기</summary>i의 가장 낮은 1비트입니다.</details>
2. 누적 합 배열 대비 장점은?

   <details><summary>정답 보기</summary>갱신이 O(log n)입니다.</details>

=== ch24-spatial-data-structures-k-d-tree

## 핵심 해설

깊이마다 x, y 축을 번갈아 기준 삼아 공간을 나눕니다. 최근접 탐색에서 가지치기가 가능합니다.

## 실습

```python
def build(pts, d=0):
    if not pts: return None
    pts = sorted(pts, key=lambda p: p[d%2]); m = len(pts)//2
    return (pts[m], build(pts[:m], d+1), build(pts[m+1:], d+1))
t = build([(2,3),(5,4),(9,6),(4,7),(8,1),(7,2)])
print("루트", t[0], "왼쪽", t[1][0], "오른쪽", t[2][0])
```

실행 결과

```text
루트 (7, 2) 왼쪽 (5, 4) 오른쪽 (9, 6)
```

사각형 범위 안의 점을 찾는 탐색을 작성하세요.

## 확인 문제

1. 차원이 매우 높으면?

   <details><summary>정답 보기</summary>가지치기 효과가 떨어져 선형 탐색에 가까워집니다.</details>
2. 중앙값을 고르는 이유는?

   <details><summary>정답 보기</summary>트리의 균형을 맞춥니다.</details>

=== ch25-advanced-string-structures-suffix-tree-and-array

## 핵심 해설

접미사 배열은 모든 접미사의 시작 위치를 사전순으로 정렬한 것입니다. 부분 문자열을 이진 탐색으로 찾습니다.

## 실습

```python
s = "banana"
sa = sorted(range(len(s)), key=lambda i: s[i:])
print(sa)
for i in sa: print(i, s[i:])
```

실행 결과

```text
[5, 3, 1, 0, 4, 2]
5 a
3 ana
1 anana
0 banana
4 na
2 nana
```

접미사 배열로 "ana"의 등장 횟수를 이진 탐색해 구하세요.

## 확인 문제

1. 위 정렬 방식의 단점은?

   <details><summary>정답 보기</summary>접미사 복사와 비교 비용이 커 긴 문자열에는 부적합합니다.</details>
2. 접미사 트리 대비 장점은?

   <details><summary>정답 보기</summary>메모리를 적게 씁니다.</details>
