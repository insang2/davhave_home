"Batteries Included"라는 파이썬의 명성답게 파이썬 기본 설치 시 동봉되는 **필수 표준 라이브러리 모듈들**을 학습합니다.

---

## 1. 표준 라이브러리 용어 사전 (Glossary)

- **`datetime`**: 날짜와 시간을 연산하고 포맷팅(`strftime`, `strptime`)해 주는 모듈입니다.
- **`json`**: JSON 규격의 문자열과 파이썬 딕셔너리를 무결하게 상호 변환해 주는 모듈입니다. (`json.dumps()`, `json.loads()`)
- **`re` (Regular Expression)**: 텍스트 내에서 특정 규칙 패턴(이메일, 전화번호 등)을 정규 표현식으로 찾아내고 추출하는 검색 엔진 모듈입니다.

---

## 2. json 및 re 정규표현식 실습

```python
import json
import re

# JSON 직렬화 & 파싱
data = {"title": "DAVHAVE 파이썬", "lessons": 46, "is_active": True}
json_str = json.dumps(data, ensure_ascii=False, indent=2)
parsed_dict = json.loads(json_str)

print(f"JSON 직렬화 텍스트:\n{json_str}")

# 정규 표현식 이메일 추출
text = "문의 사항은 support@davhave.com 또는 admin@test.co.kr 로 보내주세요."
email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
emails = re.findall(email_pattern, text)
print(f"추출된 이메일 목록: {emails}")
```

---

## 실습

```python
import math, random, json
from datetime import date, timedelta
random.seed(1)
print(math.isclose(0.1 + 0.2, 0.3), random.randint(1, 6))
print(date(2026, 2, 28) + timedelta(days=1))
print(json.dumps({"이름": "하늘"}, ensure_ascii=False))
```

실행 결과

```text
True 2
2026-03-01
{"이름": "하늘"}
```

보안용 난수에는 `secrets`를 쓰세요.

## 확인 문제

1. `ensure_ascii=False`의 효과는?

   <details><summary>정답 보기</summary>한글을 그대로 출력합니다.</details>
