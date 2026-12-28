특정 출발 노드에서 다른 모든 노드로 가는 최단 경로를 구하는 **다익스트라(Dijkstra)** 알고리즘과 **벨만-포드(Bellman-Ford)** 알고리즘을 학습합니다.

---

## 4. 실전 파이썬(Python 3) 알고리즘 구현 코드 및 라인별 주석 해설

이 레슨은 힙 기반 다익스트라의 낡은 후보 제거와 음수 간선 전제를 실제 최단 경로 코드로 확인합니다.

```python
import heapq

def dijkstra(graph: dict, start: int) -> dict:
    """우선순위 큐 힙(heapq) 기반 다익스트라 O((E+V) log V) 최단 경로"""
    # 1. 모든 노드의 최단 거리를 무한대(inf)로 초기화
    distances = {node: float('inf') for node in graph}
    distances[start] = 0
    
    # 2. 우선순위 큐 (누적거리, 노드)
    pq = [(0, start)]
    
    while pq:
        current_dist, current_node = heapq.heappop(pq)
        
        # 이미 처리된 노드의 거리보다 더 긴 경로는 무시 (가지치기)
        if current_dist > distances[current_node]:
            continue
            
        # 인접 노드 탐색 및 최단 거리 테이블 갱신
        for neighbor, weight in graph[current_node]:
            distance = current_dist + weight
            if distance < distances[neighbor]:
                distances[neighbor] = distance
                heapq.heappush(pq, (distance, neighbor))  # 힙에 추가
                
    return distances

if __name__ == "__main__":
    graph = {
        1: [(2, 2), (3, 5), (4, 1)],
        2: [(3, 3), (4, 2)],
        3: [(4, 3), (5, 1)],
        4: [(5, 1)],
        5: []
    }
    print("1번 노드 출발 각 노드별 최단 거리:", dijkstra(graph, 1))
```

### 파이썬 소스 코드 핵심 포인트 해설
1. `heapq.heappush / heappop`: 우선순위 큐 힙을 활용하여 $O((E+V) log V)$ 시간에 다익스트라 알고리즘을 수행합니다.

---

## 5. 힙 기반 다익스트라와 완화 실무 점검

우선순위 큐에서 가장 가까운 후보를 꺼내 간선을 완화하고, 더 긴 낡은 후보는 건너뛰는 흐름을 확인한다.

- `distances`를 무한대로 시작하고 시작점만 0으로 두는 초기화가 최단 거리 정의와 맞물린다.
- `heapq.heappop`으로 꺼낸 `current_dist`가 이미 기록된 거리보다 크면 오래된 큐 항목이므로 무시한다. 이 검사가 없으면 중복 후보가 많을 때 불필요한 간선 처리가 늘어난다.
- 다익스트라는 음수 간선이 없을 때만 안전하다. 음수 간선 또는 음수 사이클이 가능한 입력에는 코드의 전제와 다른 알고리즘이 필요하다.

## 6. 핵심 요약 및 레슨 FAQ

- **오래된 힙 항목을 왜 버리나요?** 같은 정점의 더 짧은 경로가 이미 기록된 뒤 남은 후보는 완화에 기여하지 않기 때문입니다.
- **음수 간선을 넣어도 되나요?** 다익스트라의 전제 위반입니다. 그런 입력은 다른 알고리즘으로 처리해야 합니다.
- **도달 불가능한 정점은 어떻게 표시하나요?** 초기 `inf`를 유지하고 출력 단계에서 무한대와 실제 거리 값을 구분합니다.

### 코드 검증 체크리스트

시작점에서 직접 가는 길과 중간 정점을 거치는 길, 도달 불가능한 정점을 함께 넣어 최솟값 갱신을 확인합니다. 음수 간선을 넣은 결과는 다익스트라의 보장이 아니라 전제 위반 사례로 기록합니다.

우선순위 큐에는 같은 정점의 후보가 여러 개 남을 수 있으므로 pop 시점의 거리 비교가 핵심입니다. 간선 수가 큰 입력에서는 이 오래된 후보를 건너뛰는 분기까지 포함해 복잡도를 판단합니다.

### 추가 검증 메모

각 완화가 거리 감소를 만들 때만 큐에 새 후보를 넣는지 확인합니다. 간선이 없는 정점과 같은 정점의 오래된 후보를 함께 포함한 회귀 테스트를 유지합니다.
