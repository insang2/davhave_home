1차원 배열 데이터를 효율적으로 탐색하기 위해 두 개의 인덱스 포인터를 조절하는 **투 포인터(Two Pointers)**와 창(Window)을 이동시키는 **슬라이딩 윈도우(Sliding Window)** 기법을 다룹니다.

---

## 4. 실전 파이썬(Python 3) 알고리즘 구현 코드 및 라인별 주석 해설

이 레슨은 포인터가 뒤로 가지 않는 부분 배열 합과 고정 창 갱신을 코드로 따라가는 실전 구현입니다.

```python
from collections import deque

# 1. 투 포인터 (Two Pointers - 특정 연속 합 S 구하기)
def count_subarray_sum(arr: list, target: int) -> int:
    """부분 수열의 합이 target인 경우의 수 구하기 (O(N))"""
    count = 0
    current_sum = 0
    right = 0
    
    # left 포인터를 0부터 시작하여 이동
    for left in range(len(arr)):
        # current_sum이 target보다 작은 동안 right 포인터를 전진
        while current_sum < target and right < len(arr):
            current_sum += arr[right]
            right += 1
        # 정확히 target에 도달한 경우 카운트 증가
        if current_sum == target:
            count += 1
        # 다음 left 조사를 위해 현재 left 원소를 뺌
        current_sum -= arr[left]
    return count

# 2. 슬라이딩 윈도우 (Sliding Window - 고정 크기 K 최댓값)
def max_sub_array_of_size_k(arr: list, k: int) -> int:
    """크기 K의 슬라이딩 윈도우 구간 합 중 최댓값 구하기 (O(N))"""
    if len(arr) < k:
        return 0
    # 최초 k개 원소의 합 계산
    window_sum = sum(arr[:k])
    max_val = window_sum
    
    # 윈도우를 한 칸씩 오른쪽으로 이동하며 계산 (O(1) 갱신)
    for i in range(k, len(arr)):
        # 윈도우에 새 원소(arr[i])를 추가하고, 맨 앞 원소(arr[i-k])를 제거
        window_sum += arr[i] - arr[i - k]
        max_val = max(max_val, window_sum)
    return max_val

if __name__ == "__main__":
    nums = [1, 2, 3, 2, 5, 2, 2, 1, 1]
    print("합이 5인 연속 부분 배열 개수:", count_subarray_sum(nums, 5))
    print("크기 3인 윈도우 최대 합:", max_sub_array_of_size_k(nums, 3))
```

### 파이썬 소스 코드 핵심 포인트 해설
1. `count_subarray_sum()`: 두 개의 인덱스(`left`, `right`)를 우측으로 이동시키며 $O(N)$ 선형 타임 조회를 달성합니다.
2. `window_sum += arr[i] - arr[i-k]`: 슬라이딩 윈도우의 핵심 매커니즘으로, 맨 앞을 빼고 새 원소를 더해 $O(1)$ 연산으로 윈도우를 갱신합니다.

---

## 5. 두 포인터와 고정 창 실무 점검

연속 부분 배열 합과 길이 K 구간 최댓값을 왼쪽·오른쪽 경계의 이동만으로 처리한다.

- `count_subarray_sum`은 오른쪽 포인터를 되돌리지 않고 왼쪽 포인터가 지나간 값을 빼므로 각 원소가 들어오고 나가는 횟수가 제한된다.
- 이 합 기반 구현은 현재 코드처럼 양수 배열의 단조성을 전제로 해야 한다. 음수가 섞이면 같은 포인터 규칙으로 모든 경우를 세지 못한다.
- 고정 창 최댓값은 창을 한 칸 옮길 때 새 원소를 더하고 빠진 원소를 제거한다. 창 크기 K가 1이거나 배열보다 큰 경우의 반환 조건도 입력 계약으로 명시한다.

## 6. 핵심 요약 및 레슨 FAQ

- **부분 합 포인터는 음수에도 동작하나요?** 현재 구현의 전진·감산 규칙은 양수 배열의 단조성을 전제로 하므로 음수 입력에는 그대로 적용하지 않습니다.
- **슬라이딩 윈도우가 매번 다시 합치지 않는 이유는?** 빠진 원소를 빼고 새 원소를 더해 각 원소를 제한된 횟수만 처리하기 때문입니다.
- **K가 배열보다 크면 어떻게 하나요?** 현재 함수의 입력 계약에서 별도 반환값을 정하고, 빈 창을 정상 최댓값으로 오인하지 않게 해야 합니다.

### 추가 검증 메모

포인터 이동 횟수가 입력 길이에 비례하는지 작은 추적 표로 확인합니다. 양수 전제와 K의 유효 범위를 테스트 이름에 명시하면 다른 부분 배열 문제에 규칙을 잘못 재사용하는 일을 줄일 수 있습니다.
