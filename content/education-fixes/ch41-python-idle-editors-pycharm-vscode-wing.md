파이썬 프로그래밍 효율을 획기적으로 높여주는 대표적인 파이썬 통합 개발 환경(IDE/IDLE)인 **파이참(PyCharm)**, **비주얼 스튜디오 코드(VS Code)**, **윙 IDE(Wing 101)**의 설치 및 인터프리터 바인딩 가이드를 다룹니다.

---

## 1. 파이썬 IDE 개발 환경 용어 사전 (Glossary)

- **IDE (Integrated Development Environment)**: 소스 코드 에디터, 파이썬 인터프리터 연동, 디버거, 터미널이 하나로 통합된 개발 소프트웨어입니다.
- **PyCharm (파이참)**: JetBrains 사에서 만든 최고 수준의 파이썬 전용 IDE로, 무료 버전인 **Community 에디션**과 유료인 Professional 에디션이 제공됩니다.
- **VS Code (Visual Studio Code)**: Microsoft 사에서 만든 경량 고성능 오픈소스 에디터로, 확장 기능(**Extension**)을 통해 파이썬 개발 환경을 구축합니다.
- **Wing IDE (Wing 101)**: 크기가 매우 가볍고 직관적이어서 초보자 및 이공계 수강생 실습 교육용에 최적화된 IDE입니다.

---

## 2. 파이참 (PyCharm Community) 설치 및 사용 가이드

1. JetBrains 공식 사이트에서 Community 에디션을 내려받아 설치합니다.
2. [New Project]를 생성하고 [New environment]에서 PC에 설치된 파이썬 인터프리터(`python.exe`)를 지정합니다.
3. 파이썬 파일(`helloworld.py`) 생성 후 `Run` (`Alt + Shift + F10`)으로 실행합니다.

---

## 3. 비주얼 스튜디오 코드 (VS Code) 파이썬 설정

1. VS Code 설치 후 확장 마켓플레이스에서 **Python Extension**을 설치합니다.
2. `Ctrl + Shift + P` → `Python: Select Interpreter`로 추천 파이썬 엔진을 선택합니다.
3. `helloworld.py` 작성 후 `Ctrl + F5` 또는 ▶ 버튼으로 실행합니다.

---

## 실습

```python
def avg(values):
    total = 0
    for v in values:
        total += v
    return total / len(values)
print(avg([80, 90, 100]))
```

실행 결과

```text
90.0
```

편집기에서 반복문에 중단점을 걸고 `total` 변화를 관찰하세요.

## 확인 문제

1. 디버거가 print보다 나은 점은?

   <details><summary>정답 보기</summary>실행을 멈추고 상태를 살필 수 있습니다.</details>
