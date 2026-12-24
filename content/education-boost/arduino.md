=== ch01-arduino-introduction
## 실습

```cpp
void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}
void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  delay(500);
  digitalWrite(LED_BUILTIN, LOW);
  delay(500);
}
```

깜빡임 주기를 1초 켜짐, 0.2초 꺼짐으로 바꾸세요.

## 확인 문제

1. `setup`과 `loop`의 차이는?

   <details><summary>정답 보기</summary>setup은 한 번, loop는 계속 반복 실행됩니다.</details>
2. 업로드 전에 선택할 것은?

   <details><summary>정답 보기</summary>보드 종류와 포트입니다.</details>

=== ch02-basic-electronics
## 실습

```cpp
const float VCC = 5.0, VF = 2.0, I = 0.01;
void setup() {
  Serial.begin(9600);
  Serial.println((VCC - VF) / I);  // LED 직렬 저항(옴)
}
void loop() {}
```

전원 3.3V, 전류 5mA일 때의 저항값을 계산하세요.

## 확인 문제

1. 옴의 법칙은?

   <details><summary>정답 보기</summary>V = I × R입니다.</details>
2. LED에 직렬 저항을 넣는 이유는?

   <details><summary>정답 보기</summary>전류를 제한해 소자와 핀을 보호합니다.</details>

=== ch03-arduino-output-digital-pwm
## 실습

```cpp
const int LED = 9;
void setup() { pinMode(LED, OUTPUT); }
void loop() {
  for (int v = 0; v <= 255; v += 5) { analogWrite(LED, v); delay(20); }
  for (int v = 255; v >= 0; v -= 5) { analogWrite(LED, v); delay(20); }
}
```

PWM을 지원하지 않는 핀에 연결하면 어떻게 되는지 확인하세요.

## 확인 문제

1. PWM의 듀티비란?

   <details><summary>정답 보기</summary>한 주기에서 HIGH인 시간의 비율입니다.</details>
2. Uno의 analogWrite 값 범위는?

   <details><summary>정답 보기</summary>0~255입니다.</details>

=== ch04-arduino-input-digital-analog
## 실습

```cpp
const int BTN = 2;
void setup() {
  pinMode(BTN, INPUT_PULLUP);
  Serial.begin(9600);
}
void loop() {
  bool pressed = digitalRead(BTN) == LOW;
  int v = analogRead(A0);
  Serial.print(pressed); Serial.print(' '); Serial.println(v);
  delay(100);
}
```

가변저항 값으로 LED 밝기를 조절하세요(`map` 사용).

## 확인 문제

1. INPUT_PULLUP에서 눌림 값은?

   <details><summary>정답 보기</summary>LOW입니다.</details>
2. Uno의 analogRead 범위는?

   <details><summary>정답 보기</summary>0~1023입니다.</details>

=== ch05-serial-communication
## 실습

```cpp
void setup() { Serial.begin(9600); pinMode(LED_BUILTIN, OUTPUT); }
void loop() {
  if (Serial.available() > 0) {
    char c = Serial.read();
    if (c == '1') digitalWrite(LED_BUILTIN, HIGH);
    if (c == '0') digitalWrite(LED_BUILTIN, LOW);
  }
}
```

명령을 처리한 뒤 상태 문자열을 되돌려 보내세요.

## 확인 문제

1. 보드레이트가 다르면?

   <details><summary>정답 보기</summary>글자가 깨집니다.</details>
2. Uno에서 하드웨어 직렬 핀은?

   <details><summary>정답 보기</summary>0(RX), 1(TX)입니다.</details>

=== ch06-display-applications
## 실습

```cpp
#include <LiquidCrystal.h>
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);
void setup() { lcd.begin(16, 2); lcd.print("Hello"); }
void loop() {
  lcd.setCursor(0, 1);
  lcd.print(millis() / 1000);
}
```

둘째 줄에 A0 센서 값을 표시하세요. 자릿수가 줄 때 남는 글자도 지우세요.

## 확인 문제

1. `setCursor(0,1)`의 위치는?

   <details><summary>정답 보기</summary>둘째 줄 첫 칸입니다.</details>
2. I2C LCD의 장점은?

   <details><summary>정답 보기</summary>사용하는 핀이 적습니다.</details>

=== ch07-sensors-applications
## 실습

```cpp
const int TRIG = 9, ECHO = 10;
void setup() { pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT); Serial.begin(9600); }
void loop() {
  digitalWrite(TRIG, LOW); delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  unsigned long us = pulseIn(ECHO, HIGH, 30000);
  if (us) Serial.println(us * 0.0343 / 2);
  delay(200);
}
```

측정값 5개의 중앙값을 출력해 잡음을 줄이세요.

## 확인 문제

1. 2로 나누는 이유는?

   <details><summary>정답 보기</summary>초음파가 왕복하기 때문입니다.</details>
2. pulseIn의 셋째 인자는?

   <details><summary>정답 보기</summary>제한 시간(마이크로초)입니다.</details>

=== ch08-motors-control
## 실습

```cpp
#include <Servo.h>
Servo s;
void setup() { s.attach(9); }
void loop() {
  int angle = map(analogRead(A0), 0, 1023, 0, 180);
  s.write(angle);
  delay(15);
}
```

DC 모터는 핀에 직접 연결하지 말고 드라이버를 거쳐 구동하는 회로를 그려 보세요.

## 확인 문제

1. 모터를 핀에 직접 연결하면 안 되는 이유는?

   <details><summary>정답 보기</summary>전류가 커서 보드가 손상될 수 있습니다.</details>
2. H 브리지의 역할은?

   <details><summary>정답 보기</summary>모터의 회전 방향을 바꿉니다.</details>

=== ch09-iot-and-wireless-communication
## 실습

```cpp
#include <SoftwareSerial.h>
SoftwareSerial bt(2, 3);
void setup() { Serial.begin(9600); bt.begin(9600); }
void loop() {
  if (bt.available()) Serial.write(bt.read());
  if (Serial.available()) bt.write(Serial.read());
}
```

휴대폰 터미널 앱과 연결해 양방향 전송을 확인하세요. 모듈의 신호 전압(3.3V)도 확인하세요.

## 확인 문제

1. SoftwareSerial이 필요한 이유는?

   <details><summary>정답 보기</summary>하드웨어 직렬 핀을 PC 연결에 남겨 두기 위해서입니다.</details>
2. 공개망에 센서를 연결할 때 필요한 것은?

   <details><summary>정답 보기</summary>인증과 암호화입니다.</details>

=== ch10-digital-communication-interfaces
## 실습

```cpp
#include <Wire.h>
void setup() { Wire.begin(); Serial.begin(9600); }
void loop() {
  for (byte a = 1; a < 127; a++) {
    Wire.beginTransmission(a);
    if (Wire.endTransmission() == 0) Serial.println(a, HEX);
  }
  delay(2000);
}
```

연결한 I2C 장치의 주소를 확인해 기록하세요.

## 확인 문제

1. I2C의 두 선은?

   <details><summary>정답 보기</summary>SDA와 SCL입니다.</details>
2. SPI와 비교한 I2C의 특징은?

   <details><summary>정답 보기</summary>선이 적고 주소로 장치를 고릅니다.</details>

=== ch11-interrupts-and-timer
## 실습

```cpp
volatile unsigned int count = 0;
void onPress() { count++; }
void setup() {
  Serial.begin(9600);
  pinMode(2, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(2), onPress, FALLING);
}
void loop() {
  noInterrupts(); unsigned int c = count; interrupts();
  Serial.println(c);
  delay(500);
}
```

채터링 때문에 여러 번 세는 것을 확인하고 시간 간격 조건으로 막으세요.

## 확인 문제

1. `volatile`이 필요한 이유는?

   <details><summary>정답 보기</summary>값이 인터럽트에서 바뀌므로 최적화로 생략되면 안 됩니다.</details>
2. ISR 작성 원칙은?

   <details><summary>정답 보기</summary>짧게 끝내고 delay를 쓰지 않습니다.</details>

=== ch12-first-arduino-project
## 실습

```cpp
const int LED = 9, LIGHT = A0;
unsigned long last = 0;
void setup() { pinMode(LED, OUTPUT); Serial.begin(9600); }
void loop() {
  if (millis() - last >= 500) {
    last = millis();
    int v = analogRead(LIGHT);
    digitalWrite(LED, v < 400 ? HIGH : LOW);
    Serial.println(v);
  }
}
```

기준값 근처에서 깜빡이지 않도록 켜짐/꺼짐 기준을 분리하세요(히스테리시스).

## 확인 문제

1. `millis()`를 쓰는 이유는?

   <details><summary>정답 보기</summary>delay 없이 다른 작업을 함께 할 수 있습니다.</details>
2. 히스테리시스란?

   <details><summary>정답 보기</summary>켜는 기준과 끄는 기준을 다르게 두는 것입니다.</details>
