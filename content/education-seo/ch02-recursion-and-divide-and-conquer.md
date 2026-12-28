자기 자신을 재귀적으로 호출하여 복잡한 문제를 단순한 하위 문제로 분해하는 **재귀(Recursion)**와 **분할 정복(Divide and Conquer)** 패러다임을 심도 있게 다룹니다.

---

## 1. 재귀 핵심 전문 용어 사전 (Glossary)

- **Recursion (재귀)**: 함수 내부에서 자기 자신을 다시 호출하여 문제를 해결하는 알고리즘 기법입니다.
- **Base Case (기본 조건 / 탈출 조건)**: 더 이상 재귀 호출을 진행하지 않고 즉시 값을 반환하여 무한 루프를 막는 종료 조건입니다.
- **Recursive Case (재귀 단계)**: 문제를 더 작은 입력 크기의 동일 문제로 쪼개어 자기 자신을 호출하는 단계입니다.
- **Call Stack (콜 스택)**: 재귀 호출 시 각 함수의 매개변수, 지역 변수, 복귀 주소가 저장되는 메모리 스택 영역입니다.

---

## 4. 실전 파이썬(Python 3) 알고리즘 구현 코드 및 라인별 주석 해설

이 레슨은 재귀의 기저 조건과 분할 정복의 호출 흐름을 팩토리얼·하노이의 탑·병합 정렬 코드로 확인하는 실전 구현입니다.

```python
import sys

# 파이썬 재귀 한계 설정 (기본 1,000회 제한을 100,000회로 확장하여 스택 오버플로우 방지)
sys.setrecursionlimit(10**5)

# 1. 재귀 팩토리얼 (Factorial)
def factorial(n: int) -> int:
    """N! 을 구하는 재귀 함수"""
    if n <= 1:  # [Base Case] n이 1 이하이면 즉시 1을 반환하며 재귀 탈출
        return 1
    # [Recursive Case] n * (n-1)! 형태로 문제를 더 작은 재귀로 분할
    return n * factorial(n - 1)

# 2. 하노이의 탑 (Hanoi Tower)
def hanoi(n: int, src: str, via: str, dst: str):
    """n개의 원판을 src에서 dst로 via를 거쳐 이동"""
    if n == 1:  # [Base Case] 원판이 1개일 때는 곧바로 dst로 이동
        print(f"원판 1 : {src} -> {dst}")
        return
    # 1단계: 상위 (n-1)개 원판을 경유지(via)로 이동
    hanoi(n - 1, src, dst, via)
    # 2단계: 가장 큰 n번째 원판을 목적지(dst)로 이동
    print(f"원판 {n} : {src} -> {dst}")
    # 3단계: 경유지(via)에 있던 (n-1)개 원판을 목적지(dst)로 이동
    hanoi(n - 1, via, src, dst)

# 3. 분할 정복 병합 정렬 (Merge Sort)
def merge_sort(arr: list) -> list:
    """분할 정복 기반 O(N log N) 병합 정렬"""
    if len(arr) <= 1:  # [Base Case] 원소가 1개 이하이면 이미 정렬된 상태
        return arr
    
    # 1. Divide (분할): 배열을 중앙 기준으로 두 조각으로 분할
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])   # 왼쪽 부분 배열 재귀 정렬
    right = merge_sort(arr[mid:])  # 오른쪽 부분 배열 재귀 정렬
    
    # 2. Combine (결합): 정렬된 두 부분 배열을 순서대로 병합
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    # 남은 원소들 일괄 추가
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged

if __name__ == "__main__":
    print("5! =", factorial(5))
    print("\n[하노이의 탑 3개 원판 이동 경로]")
    hanoi(3, "A", "B", "C")
    print("\n[병합 정렬 결과]:", merge_sort([38, 27, 43, 3, 9, 82, 10]))
```

### 파이썬 소스 코드 핵심 포인트 해설
1. `# [Base Case]`: 재귀 호출을 멈추는 핵심 탈출 조건에 주석을 달아 무한 재귀를 막는 중요성을 강조했습니다.
2. `sys.setrecursionlimit(10**5)`: 파이썬 재귀 깊이 제한 오버플로우 예방 표준 구문입니다.
3. `merge_sort()`: $O(N log N)$ 분할 정복 정렬로 리스트를 절반으로 쪼갠 후 재귀 결합하는 라인별 해설입니다.

---

## 5. 재귀 호출과 병합 정렬 실무 점검

팩토리얼·하노이의 탑·병합 정렬이 각각 어떤 종료 조건과 호출 구조를 갖는지 코드로 확인한다.

- `factorial`은 n이 1 이하일 때 종료하고, 그 외에는 n-1로 문제를 줄인다.
- `hanoi`는 n-1개 원판을 보조 기둥으로 옮긴 뒤 가장 큰 원판을 이동하는 분할 구조를 따른다.
- `merge_sort`는 절반 분할과 병합 과정에서 임시 배열을 사용하므로 시간 O(N log N), 보조 공간 O(N)으로 읽는다.

## 6. 핵심 요약 및 레슨 FAQ

- **기저 조건은 왜 먼저 확인하나요?** n이 더 작아지지 않는 순간을 정의해야 재귀가 끝나고, 팩토리얼·하노이·병합 정렬의 반환 구조가 성립합니다.
- **병합 정렬의 임시 배열은 왜 필요한가요?** 두 정렬 구간의 다음 원소를 비교한 결과를 순서대로 담을 공간이 필요하기 때문입니다.
- **재귀 깊이를 무조건 늘리면 되나요?** 아닙니다. 현재 입력의 깊이와 스택 메모리를 먼저 계산하고 반복형 전환도 함께 검토해야 합니다.

### 코드 검증 체크리스트

입력 0·1과 작은 n에서 기저 조건을 먼저 확인하고, 병합 결과가 오름차순인지 단계별로 출력해 분할과 결합을 분리해서 검증합니다. 재귀 호출 수가 예상보다 커지면 문제 크기 감소가 빠졌는지 살핍니다.
