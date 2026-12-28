긴 본문 텍스트 내에서 특정 패턴 문자열의 위치를 $O(N+M)$ 선형 시간에 빠르게 찾아내는 **KMP 알고리즘**과 **라빈-카프(Rabin-Karp)**를 배웁니다.

---

## 4. 실전 파이썬(Python 3) 알고리즘 구현 코드 및 라인별 주석 해설

이 레슨은 KMP LPS 전처리로 불일치 뒤 패턴만 이동하는 과정을 실제 문자열 검색 코드로 확인합니다.

```python
def build_lps(pattern: str) -> list:
    """KMP 실패 함수 (Longest Proper Prefix which is also Suffix 배열) 생성"""
    lps = [0] * len(pattern)
    length = 0  # 이전 일치 접두사 길이
    i = 1
    while i < len(pattern):
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        else:
            if length != 0:
                length = lps[length - 1]  # LPS 테이블을 통해 건너뜀
            else:
                lps[i] = 0
                i += 1
    return lps

def kmp_search(text: str, pattern: str) -> list:
    """KMP 패턴 매칭 O(N + M)"""
    lps = build_lps(pattern)
    matches = []
    i = j = 0  # i: text 인덱스, j: pattern 인덱스
    
    while i < len(text):
        if pattern[j] == text[i]:
            i += 1
            j += 1
        if j == len(pattern):
            matches.append(i - j)  # 일치 패턴 매칭 위치 발견
            j = lps[j - 1]         # 점프!
        elif i < len(text) and pattern[j] != text[i]:
            if j != 0:
                j = lps[j - 1]     # 불일치 시 LPS 테이블로 인덱스 점프
            else:
                i += 1
    return matches

if __name__ == "__main__":
    txt = "ABABDABACDABABCABAB"
    pat = "ABABCABAB"
    print("KMP 패턴 일치 인덱스 목록:", kmp_search(txt, pat))
```

### 파이썬 소스 코드 핵심 포인트 해설
1. `build_lps()`: 접두사와 접미사의 일치 길이를 저장하는 실패 함수(LPS)를 $O(M)$ 타임에 생성합니다.

---

## 5. LPS 테이블과 문자열 건너뛰기 실무 점검

KMP의 접두사-접미사 길이를 미리 계산해 불일치 때 텍스트 인덱스를 되돌리지 않는 구조를 살핀다.

- `build_lps`는 현재 접두사 길이가 맞지 않을 때 `lps[length - 1]`로 후보를 줄인다. 이 재사용이 패턴 전처리의 핵심이다.
- `kmp_search`는 일치하면 두 인덱스를 함께 전진하고, 불일치 시 텍스트는 유지한 채 패턴 위치만 LPS로 이동한다.
- 빈 패턴, 패턴이 텍스트보다 긴 경우, 겹치는 발생 위치를 테스트해야 한다. 해시를 사용하는 Rabin-Karp를 함께 비교할 때는 충돌 검증 여부도 분명히 한다.

## 6. 핵심 요약 및 레슨 FAQ

- **LPS는 무엇을 저장하나요?** 패턴의 현재 접두사와 접미사가 동시에 일치하는 가장 긴 길이를 저장해 재비교를 줄입니다.
- **불일치 때 텍스트 인덱스를 되돌리나요?** KMP는 되돌리지 않고 패턴 인덱스만 LPS 값으로 이동합니다.
- **겹치는 결과도 찾나요?** 일치 뒤 패턴 인덱스를 LPS로 이어가면 겹치는 발생 위치도 검사할 수 있습니다.

### 코드 검증 체크리스트

빈 패턴, 패턴이 긴 경우, 겹치는 반복 패턴, 일치하지 않는 텍스트를 나눠 시험합니다. LPS 배열을 손으로 계산한 작은 패턴과 함수 결과를 비교하면 불일치 때의 인덱스 이동 오류를 발견할 수 있습니다.

### 추가 검증 메모

패턴 길이가 1인 경우와 자기 반복이 많은 경우를 함께 시험합니다. 각 일치 뒤 다음 패턴 위치가 LPS로 이동하는지 기록하면 겹치는 발생 누락을 찾을 수 있습니다.
