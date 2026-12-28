평균 $O(N log N)$의 압도적인 속도를 보장하는 현대 정렬의 대표주자인 **퀵 정렬(Quick Sort)**, **병합 정렬(Merge Sort)**, **힙 정렬(Heap Sort)**을 다룹니다.

---

## 4. 실전 파이썬(Python 3) 알고리즘 구현 코드 및 라인별 주석 해설

이 레슨은 pivot 분할 퀵 정렬과 `heapq` 기반 힙 정렬의 시간·공간 trade-off를 실제 함수로 비교하는 실전 구현입니다.

```python
import heapq

# 1. 퀵 정렬 (Quick Sort - Pythonic List Comprehension)
def quick_sort(arr: list) -> list:
    """평균 O(N log N) 분할 정복 퀵 정렬"""
    if len(arr) <= 1:  # Base Case: 원소가 1개 이하이면 정렬 완료
        return arr
    
    pivot = arr[len(arr) // 2]  # 중앙 요소를 피봇(Pivot)으로 선정
    # 피봇보다 작은 원소들 분할
    left = [x for x in arr if x < pivot]
    # 피봇과 같은 원소들 (중복 요소 처리)
    middle = [x for x in arr if x == pivot]
    # 피봇보다 큰 원소들 분할
    right = [x for x in arr if x > pivot]
    
    # 재귀적으로 정렬한 후 재결합
    return quick_sort(left) + middle + quick_sort(right)

# 2. 힙 정렬 (Heap Sort using 파이썬 heapq)
def heap_sort(arr: list) -> list:
    """우선순위 큐 최소 힙(Min-heap)을 이용한 O(N log N) 힙 정렬"""
    h = []
    # 1. 모든 원소를 최소 힙에 삽입 (O(N log N))
    for value in arr:
        heapq.heappush(h, value)
    
    # 2. 힙에서 가장 작은 원소를 순서대로 pop하여 결과 리스트 생성 (O(N log N))
    return [heapq.heappop(h) for _ in range(len(h))]

if __name__ == "__main__":
    nums = [3, 6, 8, 10, 1, 2, 1]
    print("퀵 정렬 결과:", quick_sort(nums))
    print("힙 정렬 결과:", heap_sort(nums))
```

### 파이썬 소스 코드 핵심 포인트 해설
1. `quick_sort()`: 파이썬 List Comprehension을 활용하여 Pivot보다 작은 값, 같은 값, 큰 값을 직관적으로 분할 정복합니다.
2. `heapq.heappush / heappop`: 파이썬 내장 C-Extension 힙 라이브러리로, 최소 힙(Min-heap)을 활용하여 $O(N log N)$ 정렬을 손쉽게 작성합니다.

---

## 5. 퀵 정렬과 힙 정렬 실무 점검

리스트 컴프리헨션 기반 퀵 정렬과 `heapq` 기반 힙 정렬의 분할·우선순위 큐 흐름을 점검한다.

- 퀵 정렬 코드는 중앙 원소를 pivot으로 두고 작은 값·같은 값·큰 값으로 나눠 중복 값도 잃지 않는다. 평균 시간은 O(N log N)이지만 분할이 치우치면 최악 O(N²)이다.
- 힙 정렬은 `heapq.heappush`와 `heappop`으로 최소 원소를 차례로 꺼내 결과를 만든다. 힙의 크기를 H라고 하면 각 연산은 O(log H)이다.
- 퀵 정렬의 새 리스트 생성과 힙 결과 리스트는 입력과 별도의 공간을 사용하므로 시간만 보고 메모리를 생략하지 않는다.

## 6. 핵심 요약 및 레슨 FAQ

- **퀵 정렬은 항상 O(N log N)인가요?** 아닙니다. 현재 pivot 선택이 치우치면 O(N²)이므로 평균 복잡도와 최악 복잡도를 분리합니다.
- **같은 pivot 값은 왜 별도 배열에 두나요?** 작은·큰 비교에서 제외하면서 중복 원소를 결과에서 잃지 않기 위해서입니다.
- **힙 정렬의 공간 비용은 무엇인가요?** 코드가 만드는 힙과 결과 리스트를 포함해 입력 크기와 함께 계산합니다.

### 코드 검증 체크리스트

중복 pivot 값과 길이가 0인 입력을 먼저 시험하고, 결과 길이가 입력 길이와 같은지 확인합니다. 큰 입력에서는 새 리스트를 여러 번 만드는 퀵 정렬과 힙의 최대 크기가 메모리 상한 안에 있는지 함께 점검합니다.

### 추가 검증 메모

입력의 중복·역순·이미 정렬된 형태를 나누어 결과와 메모리 사용량을 비교합니다. 특히 pivot이 한쪽으로 몰리는 사례와 힙이 비어 있는 상태를 별도 테스트해 최악 경로를 놓치지 않습니다.
