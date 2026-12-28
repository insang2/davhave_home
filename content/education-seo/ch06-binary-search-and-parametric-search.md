정렬된 데이터셋에서 검색 범위를 절반씩 줄여 나가며 $O(log N)$ 시간에 탐색을 완료하는 **이분 탐색(Binary Search)**과 **매개변수 탐색(Parametric Search)**을 다룹니다.

---

## 4. 실전 파이썬(Python 3) 알고리즘 구현 코드 및 라인별 주석 해설

이 레슨은 이분 탐색의 경계 이동과 매개변수 탐색의 판정 함수를 같은 입력 계약 안에서 확인하는 실전 구현입니다.

```python
import bisect

# 1. 순수 이분 탐색 (Binary Search - O(log N))
def binary_search(arr: list, target: int) -> int:
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2  # 중간 인덱스 계산
        if arr[mid] == target:
            return mid  # 타겟 발견 시 인덱스 즉시 반환
        elif arr[mid] < target:
            left = mid + 1  # 타겟이 우측에 존재 -> 왼쪽 경계 이동
        else:
            right = mid - 1 # 타겟이 좌측에 존재 -> 오른쪽 경계 이동
    return -1  # 미발견 시 -1 반환

# 2. 파이썬 bisect 활용 (Lower Bound & Upper Bound)
arr = [1, 2, 4, 4, 4, 5, 7, 9]
print("Lower Bound (4 이상이 처음 나오는 인덱스):", bisect.bisect_left(arr, 4))
print("Upper Bound (4 초과가 처음 나오는 인덱스):", bisect.bisect_right(arr, 4))
print("숫자 4의 개수:", bisect.bisect_right(arr, 4) - bisect.bisect_left(arr, 4))

# 3. 매개변수 탐색 (Parametric Search - 나무 잘라가기 문제)
def cut_trees_max_height(trees: list, target_length: int) -> int:
    """가져가고자 하는 나무 길이 target_length를 확보할 수 있는 절단기 최대 높이 구하기"""
    left, right = 0, max(trees)
    result = 0
    
    while left <= right:
        mid = (left + right) // 2  # 절단기 높이 후보(mid)
        # 절단기 높이 mid로 잘랐을 때 확보되는 총 나무 길이
        total_cut = sum(t - mid for t in trees if t > mid)
        
        if total_cut >= target_length: # 목표 길이 이상 확보 가능! -> 높이를 더 올려본다
            result = mid
            left = mid + 1
        else: # 목표 길이 부족! -> 절단기 높이를 낮춘다
            right = mid - 1
    return result

print("나무 잘라가기 절단기 최대 높이:", cut_trees_max_height([20, 15, 10, 17], 7))
```

### 파이썬 소스 코드 핵심 포인트 해설
1. `bisect_left` / `bisect_right`: 파이썬 표준 라이브러리로, 중복 요소가 있는 정렬 리스트에서 경계 인덱스를 $O(log N)$에 탐색합니다.
2. Parametric Search: 최적화 문제를 결정 문제(Yes/No)로 바꾸어 이분 탐색 알고리즘으로 극적인 성능 최적화를 이룹니다.

---

## 5. 이분 탐색과 매개변수 탐색 실무 점검

정렬 배열의 인덱스 탐색, `bisect` 경계 탐색, 나무 자르기 형태의 가능한 답 탐색을 하나의 경계 갱신 규칙으로 연결한다.

- `binary_search`는 `left <= right` 동안 중간 값을 검사하고, 비교 결과에 따라 한쪽 경계를 버려 O(log N)을 만든다. 입력 배열은 반드시 오름차순이어야 한다.
- `bisect_left`는 같은 값이 처음 들어갈 위치를 반환하므로 존재 여부와 삽입 위치를 구분해 사용한다.
- 매개변수 탐색은 답을 직접 구성하지 않고 `can_cut` 같은 판정 결과로 경계를 좁힌다. 최솟값·최댓값을 갱신할 때 판정 함수의 단조성이 깨지지 않는지 확인한다.

## 6. 핵심 요약 및 레슨 FAQ

- **이분 탐색 전에 무엇을 보장하나요?** 배열이 오름차순이어야 하며, 그렇지 않으면 경계 이동이 정답 구간을 보존하지 않습니다.
- **bisect_left와 존재 확인은 같은가요?** 위치를 반환할 뿐이므로 해당 위치가 배열 안에서 같은 값인지 별도로 확인해야 합니다.
- **매개변수 탐색의 핵심은?** 후보 답에 대한 가능/불가능 판정이 단조적으로 변해야 경계를 줄일 수 있습니다.
