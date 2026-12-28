배열의 구간 합, 최댓값, 최솟값 쿼리 및 특정 원소의 변경을 $O(log N)$ 시간에 처리하는 **세그먼트 트리(Segment Tree)**와 **Lazy Propagation**을 다룹니다.

---

## 4. 실전 파이썬(Python 3) 알고리즘 구현 코드 및 라인별 주석 해설

이 레슨은 구간 합 질의와 lazy 갱신이 세그먼트 트리의 재귀 구간에 적용되는 흐름을 확인합니다.

```python
class SegmentTree:
    """O(log N) 구간합 쿼리 세그먼트 트리"""
    def __init__(self, arr):
        self.n = len(arr)
        # 세그먼트 트리의 노드 수: 보통 4 * N 크기 할당
        self.tree = [0] * (4 * self.n)
        self.build(arr, 1, 0, self.n - 1)
        
    def build(self, arr, node, start, end):
        """세그먼트 트리 재귀적 구축"""
        if start == end:
            self.tree[node] = arr[start]  # 리프 노드
            return
        mid = (start + end) // 2
        self.build(arr, node * 2, start, mid)       # 왼쪽 자식
        self.build(arr, node * 2 + 1, mid + 1, end) # 오른쪽 자식
        self.tree[node] = self.tree[node * 2] + self.tree[node * 2 + 1]  # 자식들의 합
        
    def query(self, node, start, end, l, r):
        """구간 [l, r] 의 합 쿼리 (O(log N))"""
        if r < start or end < l:  # 범위를 벗어난 경우
            return 0
        if l <= start and end <= r:  # 완전히 포함되는 경우
            return self.tree[node]
        mid = (start + end) // 2
        return self.query(node * 2, start, mid, l, r) + self.query(node * 2 + 1, mid + 1, end, l, r)

if __name__ == "__main__":
    st = SegmentTree([1, 2, 3, 4, 5])
    print("구간합 (인덱스 1~3):", st.query(1, 0, 4, 1, 3))
```

### 파이썬 소스 코드 핵심 포인트 해설
1. `self.tree[node * 2] + self.tree[node * 2 + 1]`: 자식 노드의 합을 부모 노드에 축적하는 완전 이진 트리 방식 구현 주석 해설입니다.

---

## 5. 세그먼트 트리 구간 합과 lazy 전파 실무 점검

구간을 반으로 나눠 트리를 만들고, 질의·업데이트가 필요한 자식 구간만 방문하는 재귀 구조를 코드 기준으로 설명한다.

- 트리 배열은 보통 `4 * N` 크기를 잡고, 리프에는 원소 하나의 값을 저장한다. 내부 노드는 두 자식 합으로 갱신한다.
- 질의 구간이 현재 구간 밖이면 0, 완전히 포함되면 저장값을 반환해 방문 범위를 줄인다. 부분 겹침에서만 두 자식을 재귀 호출한다.
- lazy 값은 부모 구간의 보류 업데이트를 자식에 내려보내기 전까지 기록하는 장치다. 전파 시 자식 합과 lazy 누적을 함께 갱신하지 않으면 이후 질의가 오래된 값을 읽는다.

## 6. 핵심 요약 및 레슨 FAQ

- **완전 포함 구간을 즉시 반환하는 이유는?** 자식까지 내려가지 않아도 저장된 합이 해당 구간의 답이기 때문입니다.
- **lazy 값을 언제 전파하나요?** 자식 값을 사용해야 하는 부분 겹침 질의나 후속 업데이트 전에 보류 변경을 내려보냅니다.
- **트리 크기를 4N으로 잡는 이유는?** 재귀 분할에서 필요한 내부 노드와 리프 공간을 안전하게 확보하기 위한 관행적 상한입니다.

### 코드 검증 체크리스트

한 원소 구간, 전체 구간, 양끝을 포함하는 부분 구간, 업데이트가 겹치는 구간을 순서대로 시험합니다. 업데이트 후 부모와 자식 질의를 번갈아 실행해 lazy 값이 실제 트리 합으로 전파되는지 확인합니다.

### 추가 검증 메모

업데이트 없는 질의와 여러 번 겹친 업데이트를 비교합니다. 원본 배열을 직접 계산한 합을 기준값으로 삼으면 부분 겹침·완전 포함 분기의 오류를 함께 잡을 수 있습니다.
