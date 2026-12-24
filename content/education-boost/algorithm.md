=== ch01-algorithm-complexity-time-space-big-o

## 실습

```python
def has_dup_slow(a):
    return any(a[i] in a[i+1:] for i in range(len(a)))
def has_dup_fast(a):
    return len(set(a)) != len(a)
print(has_dup_slow([1,2,1]), has_dup_fast([1,2,3]))
```

실행 결과

```text
True False
```

두 함수의 시간·공간 복잡도를 비교하세요.

## 확인 문제

1. n=10만일 때 O(n²)이 위험한 이유는?

   <details><summary>정답 보기</summary>약 100억 번 수준의 연산이 필요합니다.</details>

=== ch02-recursion-and-divide-and-conquer

## 실습

```python
def merge_sort(a):
    if len(a) < 2: return a
    m = len(a)//2
    l, r = merge_sort(a[:m]), merge_sort(a[m:])
    out = []
    while l and r: out.append(l.pop(0) if l[0] <= r[0] else r.pop(0))
    return out + l + r
print(merge_sort([5,2,4,1,3]))
```

실행 결과

```text
[1, 2, 3, 4, 5]
```

`pop(0)`을 인덱스 방식으로 고쳐 O(n log n)을 지키세요.

## 확인 문제

1. 분할 정복의 세 단계는?

   <details><summary>정답 보기</summary>분할, 정복, 결합입니다.</details>

=== ch03-sorting-algorithms-1-comparison-sorts

## 실습

```python
def insertion(a):
    for i in range(1, len(a)):
        k, j = a[i], i-1
        while j >= 0 and a[j] > k:
            a[j+1] = a[j]; j -= 1
        a[j+1] = k
    return a
print(insertion([5,2,4,6,1,3]))
```

실행 결과

```text
[1, 2, 3, 4, 5, 6]
```

버블·선택 정렬도 구현해 비교 횟수를 세어 보세요.

## 확인 문제

1. 거의 정렬된 입력에 유리한 정렬은?

   <details><summary>정답 보기</summary>삽입 정렬입니다.</details>

=== ch04-sorting-algorithms-2-fast-sorts

## 실습

```python
def quick(a):
    if len(a) < 2: return a
    p = a[len(a)//2]
    return quick([x for x in a if x < p]) + [x for x in a if x == p] + quick([x for x in a if x > p])
print(quick([3,6,1,8,2,9,4]))
```

실행 결과

```text
[1, 2, 3, 4, 6, 8, 9]
```

제자리(in-place) 분할 방식으로 다시 작성하세요.

## 확인 문제

1. 퀵 정렬의 최악 복잡도는?

   <details><summary>정답 보기</summary>O(n²)입니다.</details>

=== ch05-sorting-algorithms-3-non-comparison-sorts

## 실습

```python
def counting(a):
    c = [0]*(max(a)+1)
    for x in a: c[x] += 1
    return [v for v, n in enumerate(c) for _ in range(n)]
print(counting([4,2,2,8,3,3,1]))
```

실행 결과

```text
[1, 2, 2, 3, 3, 4, 8]
```

음수가 포함된 입력도 처리하게 고치세요.

## 확인 문제

1. 계수 정렬이 불리한 경우는?

   <details><summary>정답 보기</summary>값의 범위가 n보다 훨씬 클 때입니다.</details>

=== ch06-binary-search-and-parametric-search

## 실습

```python
def min_capacity(w, days):
    lo, hi = max(w), sum(w)
    while lo < hi:
        mid = (lo+hi)//2
        d, cur = 1, 0
        for x in w:
            if cur + x > mid: d, cur = d+1, 0
            cur += x
        if d <= days: hi = mid
        else: lo = mid+1
    return lo
print(min_capacity([1,2,3,4,5,6,7,8,9,10], 5))
```

실행 결과

```text
15
```

`bisect`로 값의 등장 횟수를 구하세요.

## 확인 문제

1. 파라메트릭 서치의 조건은?

   <details><summary>정답 보기</summary>판정 결과가 단조적이어야 합니다.</details>

=== ch07-two-pointers-and-sliding-window

## 실습

```python
def longest_unique(s):
    seen, left, best = {}, 0, 0
    for i, c in enumerate(s):
        if c in seen and seen[c] >= left: left = seen[c]+1
        seen[c] = i
        best = max(best, i-left+1)
    return best
print(longest_unique("abcabcbb"))
```

실행 결과

```text
3
```

합이 S 이상인 최소 길이 구간을 구하세요(양수 배열).

## 확인 문제

1. 슬라이딩 윈도우가 O(n)인 이유는?

   <details><summary>정답 보기</summary>양끝 포인터가 각각 한 방향으로만 이동합니다.</details>

=== ch08-greedy-algorithms-and-fractional-knapsack

## 실습

```python
def knapsack(items, cap):
    total = 0
    for v, w in sorted(items, key=lambda x: x[0]/x[1], reverse=True):
        take = min(w, cap)
        total += v*take/w; cap -= take
    return total
print(knapsack([(60,10),(100,20),(120,30)], 50))
```

실행 결과

```text
240.0
```

0/1 배낭에서는 같은 방법이 틀리는 반례를 찾으세요.

## 확인 문제

1. 탐욕법이 성립하려면?

   <details><summary>정답 보기</summary>탐욕적 선택 속성과 최적 부분 구조가 필요합니다.</details>

=== ch09-dynamic-programming-1-memoization-and-tabulation

## 실습

```python
from functools import lru_cache
@lru_cache(None)
def ways(n): return 1 if n < 2 else ways(n-1) + ways(n-2)
dp = [1, 1]
for i in range(2, 31): dp.append(dp[-1] + dp[-2])
print(ways(30), dp[30])
```

실행 결과

```text
1346269 1346269
```

변수 두 개만 쓰도록 공간을 줄이세요.

## 확인 문제

1. DP가 필요한 두 조건은?

   <details><summary>정답 보기</summary>중복 부분 문제와 최적 부분 구조입니다.</details>

=== ch10-dynamic-programming-2-classic-problems

## 실습

```python
def lcs(a, b):
    d = [[0]*(len(b)+1) for _ in range(len(a)+1)]
    for i, x in enumerate(a, 1):
        for j, y in enumerate(b, 1):
            d[i][j] = d[i-1][j-1]+1 if x == y else max(d[i-1][j], d[i][j-1])
    return d[-1][-1]
print(lcs("ACAYKP", "CAPCAK"))
```

실행 결과

```text
4
```

실제 LCS 문자열을 역추적해 출력하세요.

## 확인 문제

1. 0/1 배낭을 1차원으로 풀 때 용량 순회 방향은?

   <details><summary>정답 보기</summary>큰 값에서 작은 값으로 순회합니다.</details>

=== ch11-backtracking-and-n-queens-problem

## 실습

```python
def queens(n, row=0, cols=(), d1=(), d2=()):
    if row == n: return 1
    return sum(queens(n, row+1, cols+(c,), d1+(row-c,), d2+(row+c,))
               for c in range(n) if c not in cols and row-c not in d1 and row+c not in d2)
print(queens(4), queens(8))
```

실행 결과

```text
2 92
```

해 하나를 판 모양으로 출력하세요.

## 확인 문제

1. 백트래킹이 완전 탐색보다 빠른 이유는?

   <details><summary>정답 보기</summary>가능성이 없는 가지를 일찍 잘라냅니다.</details>

=== ch12-graph-traversals-dfs-and-bfs

## 실습

```python
from collections import deque
maze = ["S.#", "..#", "#.E"]
q, seen = deque([(0,0,0)]), {(0,0)}
while q:
    r, c, d = q.popleft()
    if maze[r][c] == "E": print(d); break
    for y, x in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
        if 0 <= y < 3 and 0 <= x < 3 and maze[y][x] != "#" and (y,x) not in seen:
            seen.add((y,x)); q.append((y,x,d+1))
```

실행 결과

```text
4
```

DFS로 연결 요소의 수를 세세요.

## 확인 문제

1. BFS가 최단 거리를 보장하는 조건은?

   <details><summary>정답 보기</summary>모든 간선의 가중치가 같아야 합니다.</details>

=== ch13-shortest-path-dijkstra-and-bellman-ford

## 실습

```python
def bellman(n, edges, s=0):
    d = [float("inf")]*n; d[s] = 0
    for _ in range(n-1):
        for a,b,w in edges:
            d[b] = min(d[b], d[a]+w)
    neg = any(d[a]+w < d[b] for a,b,w in edges)
    return d, neg
print(bellman(3, [(0,1,4),(0,2,5),(2,1,-3)]))
```

실행 결과

```text
([0, 2, 5], False)
```

같은 입력에 다익스트라를 적용할 때의 문제를 설명하세요.

## 확인 문제

1. V-1번 반복하는 이유는?

   <details><summary>정답 보기</summary>최단 경로의 간선 수가 최대 V-1개이기 때문입니다.</details>

=== ch14-all-pairs-shortest-path-floyd-warshall

## 실습

```python
I = 10**9
d = [[0,3,I],[I,0,1],[2,I,0]]
for k in range(3):
    d = [[min(d[i][j], d[i][k]+d[k][j]) for j in range(3)] for i in range(3)]
print(d)
```

실행 결과

```text
[[0, 3, 4], [3, 0, 1], [2, 5, 0]]
```

경로 복원용 next 행렬을 추가하세요.

## 확인 문제

1. 플로이드-워셜의 복잡도는?

   <details><summary>정답 보기</summary>O(V³)입니다.</details>

=== ch15-minimum-spanning-tree-mst-kruskal-prim

## 실습

```python
import heapq
g = {0:[(1,0),(4,2)], 1:[(1,1),(2,2)], 2:[(4,0),(2,1)]}
seen, total, h = set(), 0, [(0,0)]
while h:
    w, u = heapq.heappop(h)
    if u in seen: continue
    seen.add(u); total += w
    for e in g[u]: heapq.heappush(h, e)
print(total)
```

실행 결과

```text
6
```

크루스칼로 같은 값이 나오는지 확인하세요.

## 확인 문제

1. 프림이 매번 고르는 것은?

   <details><summary>정답 보기</summary>현재 트리에서 밖으로 나가는 최소 간선입니다.</details>

=== ch16-topological-sort-and-dag

## 실습

```python
from collections import deque
edges = [(1,3),(2,3),(3,4)]
indeg = {i:0 for i in range(1,5)}
for a,b in edges: indeg[b] += 1
q = deque(k for k,v in indeg.items() if v == 0)
out = []
while q:
    u = q.popleft(); out.append(u)
    for a,b in edges:
        if a == u:
            indeg[b] -= 1
            if indeg[b] == 0: q.append(b)
print(out)
```

실행 결과

```text
[1, 2, 3, 4]
```

인접 리스트를 써서 O(V+E)로 고치세요.

## 확인 문제

1. 결과 길이가 V보다 작으면?

   <details><summary>정답 보기</summary>사이클이 있습니다.</details>

=== ch17-string-matching-kmp-and-rabin-karp

## 실습

```python
def kmp(t, p):
    f = [0]*len(p); k = 0
    for i in range(1, len(p)):
        while k and p[i] != p[k]: k = f[k-1]
        if p[i] == p[k]: k += 1
        f[i] = k
    k = 0; found = []
    for i, c in enumerate(t):
        while k and c != p[k]: k = f[k-1]
        if c == p[k]: k += 1
        if k == len(p): found.append(i-k+1); k = f[k-1]
    return found
print(kmp("ababcabababc", "abab"))
```

실행 결과

```text
[0, 5, 7]
```

라빈-카프 방식으로도 구현하고 해시 충돌 검사를 넣으세요.

## 확인 문제

1. KMP의 복잡도는?

   <details><summary>정답 보기</summary>O(n+m)입니다.</details>

=== ch18-tree-advanced-lca-lowest-common-ancestor

## 실습

```python
parent = {2:1, 3:1, 4:2, 5:2, 6:3}
def path(x):
    out = [x]
    while x in parent: x = parent[x]; out.append(x)
    return out
def lca(a, b):
    s = set(path(a))
    return next(x for x in path(b) if x in s)
print(lca(4,5), lca(4,6))
```

실행 결과

```text
2 1
```

2의 거듭제곱 조상 배열로 O(log n) 질의를 구현하세요.

## 확인 문제

1. 바이너리 리프팅의 전처리 비용은?

   <details><summary>정답 보기</summary>O(n log n)입니다.</details>

=== ch19-segment-tree-and-lazy-propagation

## 실습

```python
n = 8
tree, lazy = [0]*32, [0]*32
def update(l, r, v, node=1, s=0, e=n-1):
    if r < s or e < l: return
    if l <= s and e <= r: tree[node] += v*(e-s+1); lazy[node] += v; return
    m = (s+e)//2
    update(l,r,v,node*2,s,m); update(l,r,v,node*2+1,m+1,e)
    tree[node] = tree[node*2] + tree[node*2+1] + lazy[node]*(e-s+1)
update(0,3,5); update(2,5,1)
print(tree[1])
```

실행 결과

```text
24
```

구간 합 질의 함수를 lazy 값을 반영해 작성하세요.

## 확인 문제

1. lazy 전파의 목적은?

   <details><summary>정답 보기</summary>구간 갱신을 O(log n)에 처리합니다.</details>

=== ch20-bitmasking-and-tsp-traveling-salesperson

## 실습

```python
def tsp(d):
    n = len(d); I = 10**9
    dp = [[I]*n for _ in range(1<<n)]; dp[1][0] = 0
    for m in range(1<<n):
        for u in range(n):
            if dp[m][u] == I: continue
            for v in range(n):
                if not m>>v&1: dp[m|1<<v][v] = min(dp[m|1<<v][v], dp[m][u]+d[u][v])
    return min(dp[-1][u]+d[u][0] for u in range(1,n))
print(tsp([[0,10,15,20],[5,0,9,10],[6,13,0,12],[8,8,9,0]]))
```

실행 결과

```text
35
```

방문 순서를 복원해 출력하세요.

## 확인 문제

1. 비트마스크 DP의 TSP 복잡도는?

   <details><summary>정답 보기</summary>O(2ⁿ·n²)입니다.</details>
