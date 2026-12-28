무방향 가중치 그래프에서 모든 정점을 연결하는 부부 그래프 중 가중치의 합이 최소가 되는 **최소 신장 트리(MST: Minimum Spanning Tree)**를 다룹니다.

---

## 4. 실전 파이썬(Python 3) 알고리즘 구현 코드 및 라인별 주석 해설

이 레슨은 Kruskal의 간선 선택과 Union-Find 경로 압축이 사이클을 막는 과정을 실제 코드로 확인합니다.

```python
# 서로소 집합 (Disjoint Set / Union-Find) 구현
class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n + 1))
        
    def find(self, i):
        """경로 압축(Path Compression)이 적용된 root 정점 탐색"""
        if self.parent[i] == i:
            return i
        self.parent[i] = self.find(self.parent[i])  # 재귀적 경로 압축
        return self.parent[i]
        
    def union(self, i, j):
        """두 정점의 집합을 병합 (사이클이 형성되면 False 반환)"""
        root_i = self.find(i)
        root_j = self.find(j)
        if root_i != root_j:
            self.parent[root_i] = root_j
            return True
        return False

def kruskal(n: int, edges: list) -> int:
    """크루스칼 MST 알고리즘"""
    # 1. 간선 가중치 오름차순 정렬
    edges.sort()
    uf = UnionFind(n)
    mst_cost = 0
    
    # 2. 가중치가 작은 간선부터 순차 선택하며 사이클 형성 여부 검사
    for w, u, v in edges:
        if uf.union(u, v):  # 사이클이 발생하지 않을 때만 간선 채택
            mst_cost += w
    return mst_cost

if __name__ == "__main__":
    edges = [(29, 1, 2), (75, 1, 6), (35, 2, 3), (34, 2, 6), (7, 3, 4), (23, 4, 6), (13, 4, 5)]
    print("MST 최소 신장 트리 가중치 합:", kruskal(6, edges))
```

### 파이썬 소스 코드 핵심 포인트 해설
1. `self.find()`: 경로 압축(Path Compression) 기법으로 탐색 시간을 $O(alpha(N))$ 분할상환 상수 타임으로 단축하는 주석 해설입니다.

---

## 5. Union-Find와 MST 선택 실무 점검

간선을 가중치 순으로 보는 Kruskal 흐름과, 서로소 집합으로 사이클을 막는 연결 상태를 코드에 맞춰 정리한다.

- `find`의 경로 압축은 다음 루트 탐색을 빠르게 하고, `union`은 두 루트가 같은지 먼저 확인해 사이클 간선을 거부한다.
- Kruskal은 간선 정렬 뒤 서로 다른 집합을 연결하는 간선만 선택한다. 정점 수가 V라면 선택 간선 수가 V-1인지로 연결 여부를 점검할 수 있다.
- 입력 그래프가 연결되지 않으면 하나의 MST 대신 숲이 남을 수 있다. 가중치가 같은 간선의 선택 순서가 달라도 총 비용이 같을 수 있음을 구분한다.

## 6. 핵심 요약 및 레슨 FAQ

- **Union-Find가 사이클을 어떻게 막나요?** 두 끝점의 루트가 같으면 이미 연결된 집합이므로 해당 간선을 선택하지 않습니다.
- **MST 간선 수는 얼마인가요?** 연결된 V개 정점이라면 V-1개이며, 더 적으면 그래프가 연결되지 않은 것입니다.
- **동일 가중치 간선 선택이 달라도 되나요?** 서로 다른 MST가 생길 수 있지만 최소 총 비용은 같을 수 있습니다.

### 코드 검증 체크리스트

정점이 하나인 그래프, 연결 그래프, 연결되지 않은 그래프를 나눠 선택 간선 수와 비용을 확인합니다. 같은 가중치 간선의 순서를 바꿔도 사이클을 만들지 않는지 Union-Find 루트와 함께 검증합니다.

Union-Find의 `parent` 인덱스 범위가 정점 번호 규칙과 일치해야 합니다. 1부터 시작하는 배열과 0부터 시작하는 입력을 섞으면 비용 계산보다 먼저 루트가 잘못 연결됩니다.

### 추가 검증 메모

각 union 전후 루트와 선택 간선을 기록하면 사이클 거부를 확인할 수 있습니다. 정점 번호 시작점이 다른 입력도 별도 테스트해 parent 배열 경계를 검증합니다.
