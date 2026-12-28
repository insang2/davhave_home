가장 기초적인 3대 비교 정렬 알고리즘인 **버블 정렬(Bubble Sort)**, **선택 정렬(Selection Sort)**, **삽입 정렬(Insertion Sort)**의 연산 구조를 배웁니다.

---

## 4. 실전 파이썬(Python 3) 알고리즘 구현 코드 및 라인별 주석 해설

이 레슨은 버블·선택·삽입 정렬의 비교와 교환 규칙을 코드로 실행하며 안정성·조기 종료를 확인하는 실전 구현입니다.

```python
def bubble_sort(arr: list) -> list:
    """버블 정렬 (Bubble Sort) - O(N^2) 최적화 버전"""
    n = len(arr)
    for i in range(n):
        swapped = False  # 조기 종료(Early Stop)를 위한 플래그
        for j in range(0, n - i - 1):
            # 인접한 두 원소를 비교하여 앞이 더 크면 위치 교환(Swap)
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]  # Pythonic Swap
                swapped = True
        # 한 회차 동안 원소 교환이 한 번도 안 일어났다면 이미 완전 정렬됨!
        if not swapped:
            break
    return arr

def selection_sort(arr: list) -> list:
    """선택 정렬 (Selection Sort) - O(N^2)"""
    n = len(arr)
    for i in range(n):
        min_idx = i  # 현재 위치를 최소값 인덱스로 초기 가정
        # i 이후의 미정렬 영역에서 진짜 최소값의 인덱스를 탐색
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        # 탐색된 최소값 원소를 미정렬 맨 앞(i) 위치와 교환
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr

def insertion_sort(arr: list) -> list:
    """삽입 정렬 (Insertion Sort) - O(N^2)"""
    n = len(arr)
    for i in range(1, n):
        key = arr[i]  # 정렬할 대상 원소
        j = i - 1
        # key보다 큰 정렬된 영역의 원소들을 우측으로 한 칸씩 밀어냄
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        # 적절한 삽입 위치(j + 1)에 key 안착
        arr[j + 1] = key
    return arr

if __name__ == "__main__":
    test_data = [64, 34, 25, 12, 22, 11, 90]
    print("버블 정렬 결과:", bubble_sort(test_data.copy()))
    print("선택 정렬 결과:", selection_sort(test_data.copy()))
    print("삽입 정렬 결과:", insertion_sort(test_data.copy()))
```

### 파이썬 소스 코드 핵심 포인트 해설
1. `arr[j], arr[j+1] = arr[j+1], arr[j]`: 파이썬 다중 대입을 통한 변수 Swap 라인 주석입니다.
2. `swapped` 조기 종료 플래그: 이미 정렬된 배열인 경우 $O(N)$ 타임에 즉시 정렬을 완료하는 버블 정렬의 튜닝 포인트입니다.

---

## 5. 비교 정렬의 교환과 안정성 실무 점검

버블 정렬, 선택 정렬, 삽입 정렬을 비교하며 조기 종료, 정렬된 구간, 인접 삽입이라는 구현상의 차이를 살핀다.

- 버블 정렬은 한 바퀴 동안 교환이 없으면 즉시 종료해 이미 정렬된 입력에서 불필요한 순회를 줄인다.
- 선택 정렬은 남은 구간의 최솟값 위치를 찾아 한 번 교환하므로 교환 횟수와 비교 횟수를 나누어 본다.
- 삽입 정렬은 앞쪽 정렬 구간에 값을 끼워 넣고 동일한 값의 순서를 보존하기 쉬워 작은 입력이나 거의 정렬된 입력에 적합하다.

## 6. 핵심 요약 및 레슨 FAQ

- **버블 정렬의 swapped 플래그는 무엇을 줄이나요?** 한 회차에 교환이 없으면 이미 정렬된 상태이므로 남은 회차를 생략합니다.
- **세 정렬의 공통 전제는 무엇인가요?** 비교 가능한 값과 배열 인덱스 범위이며, 중복 값의 상대 순서가 필요한지 별도로 확인합니다.
- **작은 입력에서 삽입 정렬을 고려하는 이유는?** 정렬된 구간에 가까운 입력에서 이동량이 작고 구현 오버헤드가 낮기 때문입니다.

### 코드 검증 체크리스트

빈 배열·단일 원소·이미 정렬된 배열·역순 배열·중복 값 배열을 모두 통과시켜 조기 종료와 동일 값의 처리 결과를 비교합니다. 함수가 입력을 직접 바꾸는지 반환 배열만 바꾸는지도 호출부에서 확인합니다.
