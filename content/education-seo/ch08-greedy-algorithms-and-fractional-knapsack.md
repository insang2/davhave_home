매 순간마다 눈앞에 보이는 가장 최선의 선택을 해 나가는 **탐욕 알고리즘(Greedy Algorithm)**과 정당성 증명 조건을 다룹니다.

---

## 4. 실전 파이썬(Python 3) 알고리즘 구현 코드 및 라인별 주석 해설

이 레슨은 종료 시각과 가치/무게 비율이라는 선택 기준이 언제 최적성을 보장하는지 코드로 확인하는 실전 구현입니다.

```python
# 1. 회의실 배정 문제 (Greedy - 종료 시간 기준 오름차순 정렬)
def max_meetings(meetings: list) -> int:
    """종료 시간이 가장 빠른 회의부터 우선 선택하는 탐욕 알고리즘"""
    # 1. 종료 시간(x[1]) 기준 오름차순 정렬 (종료 시간 동일 시 시작 시간(x[0]) 오름차순)
    meetings.sort(key=lambda x: (x[1], x[0]))
    
    count = 0
    last_end_time = 0
    for start, end in meetings:
        # 직전 회의 종료 시간 이후에 시작하는 회의인 경우 채택
        if start >= last_end_time:
            count += 1
            last_end_time = end  # 종료 시간 갱신
    return count

# 2. 분할 배낭 문제 (Fractional Knapsack)
def fractional_knapsack(capacity: float, items: list) -> float:
    """무게 대비 가치가 가장 높은 물건부터 쪼개어 담는 탐욕 알고리즘"""
    # items = [(weight, value), ...]
    # 1. 단위 무게당 가치(value/weight) 기준 내림차순 정렬
    items.sort(key=lambda x: x[1] / x[0], reverse=True)
    
    total_value = 0.0
    for weight, value in items:
        if capacity >= weight:
            # 물건 전체를 통째로 담음
            capacity -= weight
            total_value += value
        else:
            # 배낭의 남아있는 용량만큼 물건을 쪼개서 담음
            total_value += value * (capacity / weight)
            break  # 배낭이 가득 차서 종료
    return total_value

if __name__ == "__main__":
    meetings = [(1, 4), (3, 5), (0, 6), (5, 7), (3, 8), (5, 9), (6, 10), (8, 11), (8, 12), (2, 13), (12, 14)]
    print("최대 배정 가능한 회의 수:", max_meetings(meetings))
```

### 파이썬 소스 코드 핵심 포인트 해설
1. `meetings.sort(key=lambda x: (x[1], x[0]))`: 회의가 가장 일찍 끝나는 순서대로 정렬해야 뒤이어 더 많은 회의를 선택할 수 있다는 탐욕적 선택 속성을 적용합니다.

---

## 5. 종료 시각 정렬과 분할 배낭 실무 점검

회의실 배정과 분할 배낭에서 현재 선택이 이후 선택 공간을 가장 많이 남기는지, 그리고 단위 가치가 어떻게 정렬되는지 확인한다.

- `max_meetings`는 종료 시각 오름차순으로 정렬한 뒤 `start >= last_end_time`인 회의만 선택한다. 같은 종료 시각의 보조 정렬은 결과를 예측 가능하게 한다.
- 분할 배낭은 가치/무게 비율이 높은 항목부터 담고, 남은 용량보다 무거운 항목은 필요한 비율만 취한다. 따라서 물건을 쪼갤 수 있다는 조건이 핵심이다.
- 회의실 배정의 탐욕 선택은 종료 시각 기준일 때 성립하지만, 0-1 배낭처럼 쪼갤 수 없는 문제에 같은 비율 규칙을 적용하면 최적성을 보장하지 않는다.

## 6. 핵심 요약 및 레슨 FAQ

- **회의실 선택에서 종료 시간이 중요한 이유는?** 가장 빨리 끝나는 선택이 남은 시간 구간을 최대화해 이후 회의 선택을 보장하기 때문입니다.
- **분할 배낭과 0-1 배낭의 차이는?** 전자는 물건을 일부 담을 수 있어 비율 탐욕이 성립하지만 후자는 같은 선택이 최적임을 보장하지 않습니다.
- **같은 종료 시간의 정렬은 필수인가요?** 최적성보다 결과의 결정성과 디버깅 가능성을 높이는 보조 기준입니다.

### 코드 검증 체크리스트

회의가 겹치지 않는 경우와 모두 겹치는 경우를 비교하고, 배낭에서는 용량이 0·정확히 맞는 경우·항목 하나만 일부 담는 경우를 시험합니다. 가중치가 0이거나 비율을 계산할 수 없는 입력은 사전에 제외하거나 명시적으로 처리해야 합니다.
