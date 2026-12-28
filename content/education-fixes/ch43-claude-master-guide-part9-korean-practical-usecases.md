Anthropic 공식 **Claude Code & Cowork 마스터 가이드 9편**에서는 **한국 실무 환경 특화 가이드**로 HWP/HWPX 문서 파싱, 한국어 비즈니스 어조 조정, 개인정보 마스킹 및 대기업/공공 기관 보안 규정 대처법을 입문자의 눈높이에 맞춰 세밀하게 다룹니다.

---

## 1. HWP 및 스캔 PDF 문서 파싱 파이프라인

한국 기업 및 공공기관 업무에서 가장 흔하게 접하는 HWP/HWPX 문서 및 PDF의 내용을 AI에게 넘기기 전에 글자로 꺼내는 방법을 다룹니다. 아래 코드는 HWP/HWPX 본문 글자만 추출합니다. 표의 행·열 구조와 서식은 보존하지 않으며, 글자가 없는 스캔 PDF는 별도의 OCR이 필요합니다.

### 초보자용 파이썬 HWP 파싱 코드 예시
`pip install olefile` 후 `python scripts/parse_hwp.py 문서.hwp`로 실행합니다. 암호·배포용 문서는 지원하지 않습니다.

```python
# scripts/parse_hwp.py  (설치: pip install olefile)
import re
import struct
import sys
import zipfile
import zlib
from xml.etree import ElementTree as ET

import olefile

PARA_TEXT = 67  # HWP5 레코드 태그: 문단 글자


def _para_text(payload):
    """UTF-16LE 문단 데이터에서 제어 문자를 걸러 글자만 남깁니다."""
    out, i = bytearray(), 0
    while i + 2 <= len(payload):
        code = struct.unpack_from("<H", payload, i)[0]
        if code >= 32:
            out += payload[i:i + 2]
            i += 2
        elif code in (0, 10, 13) or code >= 24:  # 1칸짜리 제어 문자
            if code == 10:
                out += "\n".encode("utf-16-le")
            i += 2
        else:  # 표·그림 등 8칸짜리 제어 문자
            if code == 9:
                out += "\t".encode("utf-16-le")
            i += 16
    return out.decode("utf-16-le", errors="replace")


def _hwp5_text(path):
    lines = []
    with olefile.OleFileIO(path) as ole:
        flags = struct.unpack_from("<I", ole.openstream("FileHeader").read(), 36)[0]
        if flags & 0b110:
            raise ValueError("암호 또는 배포용 문서는 지원하지 않습니다")
        sections = sorted(
            (p for p in ole.listdir() if p[0] == "BodyText"),
            key=lambda p: int(p[1].replace("Section", "")),
        )
        for section in sections:
            data = ole.openstream(section).read()
            if flags & 1:  # 압축 문서
                data = zlib.decompress(data, -15)
            pos = 0
            while pos + 4 <= len(data):
                header = struct.unpack_from("<I", data, pos)[0]
                tag, size = header & 0x3FF, header >> 20
                pos += 4
                if size == 0xFFF:  # 큰 레코드는 다음 4바이트가 실제 크기
                    size = struct.unpack_from("<I", data, pos)[0]
                    pos += 4
                if tag == PARA_TEXT:
                    lines.append(_para_text(data[pos:pos + size]))
                pos += size
    return lines


def _hwpx_text(path):
    lines = []
    with zipfile.ZipFile(path) as z:
        sections = [n for n in z.namelist()
                    if re.fullmatch(r"Contents/section\d+\.xml", n)]
        sections.sort(key=lambda n: int(re.findall(r"\d+", n)[0]))
        for name in sections:
            for para in ET.fromstring(z.read(name)).iter():
                if not para.tag.endswith("}p"):
                    continue
                runs = [t for run in para if run.tag.endswith("}run")
                        for t in run if t.tag.endswith("}t")]
                lines.append("".join("".join(t.itertext()) for t in runs))
    return lines


def extract_hwp_text(file_path):
    """HWP5(.hwp)와 HWPX(.hwpx)의 본문 글자를 문자열로 돌려줍니다."""
    reader = _hwpx_text if zipfile.is_zipfile(file_path) else _hwp5_text
    return "\n".join(line.strip() for line in reader(file_path) if line.strip())


if __name__ == "__main__":
    text = extract_hwp_text(sys.argv[1])
    print(text or "추출된 글자가 없습니다")
```

---

## 2. 한국어 비즈니스 어조 (Tone & Style) 튜닝 가이드

상황과 대상에 따라 AI 답변의 어조를 정밀하게 조율하는 프롬프트 지침입니다:
- **경영진 보고서**: "~함", "~임", "~으로 판단됨" 형태의 격식체 요약
- **고객 대면 메시지**: 친절하고 명확한 비즈니스 경어체 ("~해 드리겠습니다")
- **사내 Slack 알림**: 간결한 구어체 서술형 ("~가 반영되었습니다")

---

## 3. 대기업 및 공공기관 보안 규정 대처: 개인정보 마스킹 (Masking)

AI에 데이터를 전달하기 전 주민등록번호, 전화번호, 이메일을 자동 마스킹하는 파이썬 정규식 수칙입니다. 정해진 형태만 가리므로 이름·주소는 남고, 마스킹 결과는 전송 전에 확인해야 합니다.

```python
import re

def mask_private_info(text):
    # 주민등록번호·외국인등록번호 (예: 900101-1******)
    text = re.sub(r'(?<!\d)(\d{6})[- ]?([1-8])\d{6}(?!\d)', r'\1-\2******', text)
    # 휴대전화번호 (예: 010-****-5678)
    text = re.sub(r'(?<!\d)(01[016789])[- ]?\d{3,4}[- ]?(\d{4})(?!\d)', r'\1-****-\2', text)
    # 이메일 (예: h***@example.com)
    text = re.sub(r'\b([A-Za-z0-9])[A-Za-z0-9._%+-]*@([A-Za-z0-9.-]+\.[A-Za-z]{2,})', r'\1***@\2', text)
    return text
```

---

## 적용 과제

한국어 보고 문체를 지정한 프롬프트와 지정하지 않은 결과를 비교하세요.

## 확인 문제

1. 한국어 결과를 좋게 하려면?

   <details><summary>정답 보기</summary>문체, 독자, 용어를 지정합니다.</details>
2. 법령·제도 정보는?

   <details><summary>정답 보기</summary>최신 공식 자료로 확인합니다.</details>
