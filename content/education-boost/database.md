=== ch01-database-concepts-and-architecture
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE student(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept TEXT, score INTEGER);
INSERT INTO student VALUES (1,'김하늘','컴퓨터',91),(2,'이바다','컴퓨터',78),(3,'박산','전자',85),(4,'최들','전자',NULL);
CREATE VIEW cs_student AS SELECT id, name FROM student WHERE dept='컴퓨터';
SELECT * FROM cs_student;
```

테이블은 개념 스키마, 뷰는 외부 스키마에 해당합니다. 뷰에 `score`가 보이지 않는 것을 확인하세요.

## 확인 문제

1. 파일 시스템의 '데이터 종속성'이란?

   <details><summary>정답 보기</summary>데이터 저장 구조가 바뀌면 그 파일을 읽는 프로그램도 함께 고쳐야 하는 성질입니다.</details>
2. 내부 스키마를 바꿔도 개념 스키마가 그대로인 성질은?

   <details><summary>정답 보기</summary>물리적 데이터 독립성입니다.</details>

=== ch02-relational-data-model-and-keys
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE student(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept TEXT, score INTEGER);
INSERT INTO student VALUES (1,'김하늘','컴퓨터',91),(2,'이바다','컴퓨터',78),(3,'박산','전자',85),(4,'최들','전자',NULL);
SELECT COUNT(*) AS 튜플수, COUNT(DISTINCT id) AS id종류, COUNT(DISTINCT dept) AS 학과종류 FROM student;
```

`id`는 튜플 수와 종류 수가 같아 후보키가 될 수 있고, `dept`는 될 수 없습니다.

## 확인 문제

1. 후보키의 두 조건은?

   <details><summary>정답 보기</summary>유일성과 최소성입니다.</details>
2. 기본키로 선택되지 않은 후보키를 무엇이라 하나요?

   <details><summary>정답 보기</summary>대체키입니다.</details>

=== ch03-integrity-constraints-and-rules
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
PRAGMA foreign_keys=ON;
CREATE TABLE dept(code TEXT PRIMARY KEY);
CREATE TABLE emp(id INTEGER PRIMARY KEY, dept TEXT REFERENCES dept(code) ON DELETE SET NULL, age INTEGER CHECK(age>=18));
INSERT INTO dept VALUES ('D1');
INSERT INTO emp VALUES (1,'D1',30);
DELETE FROM dept WHERE code='D1';
SELECT id, dept IS NULL AS dept_is_null FROM emp;
```

부서를 지우면 사원의 `dept`가 NULL이 됩니다. `INSERT INTO emp VALUES (2,NULL,10);`을 추가해 CHECK 위반 메시지도 확인하세요.

## 확인 문제

1. 기본키에 NULL을 허용하지 않는 규칙은?

   <details><summary>정답 보기</summary>개체 무결성입니다.</details>
2. `ON DELETE CASCADE`와 `SET NULL`의 차이는?

   <details><summary>정답 보기</summary>CASCADE는 참조하는 행을 함께 삭제하고, SET NULL은 행은 두고 외래키만 NULL로 바꿉니다.</details>

=== ch04-relational-algebra-fundamental-operators
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE student(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept TEXT, score INTEGER);
INSERT INTO student VALUES (1,'김하늘','컴퓨터',91),(2,'이바다','컴퓨터',78),(3,'박산','전자',85),(4,'최들','전자',NULL);
SELECT name FROM student WHERE dept='컴퓨터';
SELECT dept FROM student WHERE score>=80 UNION SELECT dept FROM student WHERE score IS NULL;
```

첫 질의는 셀렉트(σ) 뒤 프로젝트(π), 둘째는 합집합(∪)입니다.

## 확인 문제

1. σ와 π는 각각 무엇을 줄이나요?

   <details><summary>정답 보기</summary>σ는 행(튜플), π는 열(속성)을 줄입니다.</details>
2. 합집합이 가능하려면?

   <details><summary>정답 보기</summary>두 릴레이션의 속성 수가 같고 대응하는 도메인이 호환되어야 합니다.</details>

=== ch05-relational-algebra-advanced-join-and-division
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE student(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept TEXT, score INTEGER);
INSERT INTO student VALUES (1,'김하늘','컴퓨터',91),(2,'이바다','컴퓨터',78),(3,'박산','전자',85),(4,'최들','전자',NULL);
CREATE TABLE enroll(student_id INTEGER, course TEXT);
INSERT INTO enroll VALUES (1,'DB'),(1,'OS'),(2,'DB'),(3,'OS');
CREATE TABLE req(course TEXT);
INSERT INTO req VALUES ('DB'),('OS');
SELECT s.name FROM student s WHERE NOT EXISTS (SELECT 1 FROM req r WHERE NOT EXISTS (SELECT 1 FROM enroll e WHERE e.student_id=s.id AND e.course=r.course));
```

디비전(÷)을 '듣지 않은 필수 과목이 없는 학생'으로 표현한 질의입니다. 결과는 김하늘 한 명입니다.

## 확인 문제

1. 자연 조인이 동등 조인과 다른 점은?

   <details><summary>정답 보기</summary>같은 이름의 조인 속성이 결과에 한 번만 나타납니다.</details>
2. 왼쪽 외부 조인에서 짝이 없는 오른쪽 속성 값은?

   <details><summary>정답 보기</summary>NULL입니다.</details>

=== ch06-sql-ddl-schema-definition
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE book(isbn TEXT PRIMARY KEY, title TEXT NOT NULL, price INTEGER DEFAULT 0 CHECK(price>=0));
ALTER TABLE book ADD COLUMN author TEXT;
INSERT INTO book(isbn,title) VALUES ('978','SQL 입문');
SELECT * FROM book;
```

`price`는 기본값 0, 새 열 `author`는 NULL로 채워집니다.

## 확인 문제

1. DROP, TRUNCATE, DELETE의 차이는?

   <details><summary>정답 보기</summary>DROP은 구조까지, TRUNCATE는 구조를 남기고 모든 행을, DELETE는 조건에 맞는 행을 지웁니다.</details>
2. DEFAULT는 언제 적용되나요?

   <details><summary>정답 보기</summary>INSERT에서 그 열을 생략했을 때 적용됩니다.</details>

=== ch07-sql-dml-basic-queries-and-filtering
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE student(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept TEXT, score INTEGER);
INSERT INTO student VALUES (1,'김하늘','컴퓨터',91),(2,'이바다','컴퓨터',78),(3,'박산','전자',85),(4,'최들','전자',NULL);
SELECT name, score FROM student WHERE score BETWEEN 80 AND 95 ORDER BY score DESC;
SELECT name FROM student WHERE score IS NULL;
SELECT name FROM student WHERE name LIKE '김%';
```

`score = NULL`로 바꾸면 아무 행도 나오지 않는 것을 확인하세요.

## 확인 문제

1. `BETWEEN 80 AND 95`는 경계를 포함하나요?

   <details><summary>정답 보기</summary>양쪽 모두 포함합니다.</details>
2. NULL 비교에 `=`를 쓸 수 없는 이유는?

   <details><summary>정답 보기</summary>비교 결과가 UNKNOWN이 되어 WHERE를 통과하지 못하기 때문입니다.</details>

=== ch08-sql-aggregation-and-grouping
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE student(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept TEXT, score INTEGER);
INSERT INTO student VALUES (1,'김하늘','컴퓨터',91),(2,'이바다','컴퓨터',78),(3,'박산','전자',85),(4,'최들','전자',NULL);
SELECT dept, COUNT(*) AS n, COUNT(score) AS scored, ROUND(AVG(score),1) AS avg FROM student GROUP BY dept HAVING COUNT(*)>=2 ORDER BY avg DESC;
```

전자과의 `n`은 2, `scored`는 1입니다. 집계 함수는 NULL을 건너뜁니다.

## 확인 문제

1. WHERE와 HAVING의 차이는?

   <details><summary>정답 보기</summary>WHERE는 그룹을 만들기 전 행을, HAVING은 만든 뒤 그룹을 거릅니다.</details>
2. `COUNT(*)`와 `COUNT(score)`의 차이는?

   <details><summary>정답 보기</summary>후자는 score가 NULL인 행을 세지 않습니다.</details>

=== ch09-sql-multi-table-joins
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE student(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept TEXT, score INTEGER);
INSERT INTO student VALUES (1,'김하늘','컴퓨터',91),(2,'이바다','컴퓨터',78),(3,'박산','전자',85),(4,'최들','전자',NULL);
CREATE TABLE enroll(student_id INTEGER, course TEXT);
INSERT INTO enroll VALUES (1,'DB'),(1,'OS'),(2,'DB'),(3,'OS');
SELECT s.name, e.course FROM student s LEFT JOIN enroll e ON e.student_id=s.id ORDER BY s.id;
SELECT s.name FROM student s LEFT JOIN enroll e ON e.student_id=s.id WHERE e.course IS NULL;
```

두 번째 질의는 수강이 없는 학생(최들)을 찾습니다.

## 확인 문제

1. LEFT JOIN에서 오른쪽 조건을 WHERE에 쓰면?

   <details><summary>정답 보기</summary>NULL 행이 걸러져 사실상 INNER JOIN이 됩니다. 조건은 ON에 둡니다.</details>
2. 조인 조건을 빠뜨리면?

   <details><summary>정답 보기</summary>카티션 곱이 됩니다.</details>

=== ch10-sql-subqueries-nested-and-correlated
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE student(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept TEXT, score INTEGER);
INSERT INTO student VALUES (1,'김하늘','컴퓨터',91),(2,'이바다','컴퓨터',78),(3,'박산','전자',85),(4,'최들','전자',NULL);
SELECT name FROM student WHERE score > (SELECT AVG(score) FROM student);
SELECT s.name, s.dept FROM student s WHERE s.score = (SELECT MAX(score) FROM student t WHERE t.dept=s.dept);
```

둘째 질의는 바깥 행을 참조하는 상관 서브쿼리로, 학과별 1등을 찾습니다.

## 확인 문제

1. 상관 서브쿼리의 특징은?

   <details><summary>정답 보기</summary>바깥 질의의 값을 참조해 개념상 바깥 행마다 평가됩니다.</details>
2. `NOT IN` 서브쿼리 결과에 NULL이 있으면?

   <details><summary>정답 보기</summary>전체가 UNKNOWN이 되어 결과가 비기 때문에 `NOT EXISTS`가 안전합니다.</details>

=== ch11-sql-dml-data-mutation-insert-update-delete
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE student(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept TEXT, score INTEGER);
INSERT INTO student VALUES (1,'김하늘','컴퓨터',91),(2,'이바다','컴퓨터',78),(3,'박산','전자',85),(4,'최들','전자',NULL);
BEGIN;
UPDATE student SET score=COALESCE(score,0)+5 WHERE dept='전자';
SELECT name, score FROM student;
ROLLBACK;
SELECT name, score FROM student;
```

ROLLBACK 뒤에는 원래 값으로 돌아옵니다. 운영 DB에서는 실행 전에 같은 WHERE로 SELECT부터 하세요.

## 확인 문제

1. WHERE 없는 DELETE는?

   <details><summary>정답 보기</summary>테이블의 모든 행을 삭제합니다.</details>
2. `COALESCE(score,0)`가 필요한 이유는?

   <details><summary>정답 보기</summary>NULL에 5를 더하면 NULL이기 때문입니다.</details>

=== ch12-sql-advanced-analytic-window-functions
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE student(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept TEXT, score INTEGER);
INSERT INTO student VALUES (1,'김하늘','컴퓨터',91),(2,'이바다','컴퓨터',78),(3,'박산','전자',85),(4,'최들','전자',NULL);
SELECT name, dept, score, RANK() OVER (PARTITION BY dept ORDER BY score DESC) AS rnk, SUM(score) OVER (ORDER BY id) AS running FROM student;
```

GROUP BY와 달리 행 수가 줄지 않습니다.

## 확인 문제

1. RANK와 DENSE_RANK의 차이는?

   <details><summary>정답 보기</summary>동점 뒤 순위를 RANK는 건너뛰고 DENSE_RANK는 이어서 매깁니다.</details>
2. PARTITION BY의 역할은?

   <details><summary>정답 보기</summary>윈도우 계산 범위를 그룹으로 나눕니다.</details>

=== ch13-views-and-indexes-b-tree-architecture
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE student(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept TEXT, score INTEGER);
INSERT INTO student VALUES (1,'김하늘','컴퓨터',91),(2,'이바다','컴퓨터',78),(3,'박산','전자',85),(4,'최들','전자',NULL);
EXPLAIN QUERY PLAN SELECT * FROM student WHERE dept='컴퓨터';
CREATE INDEX idx_student_dept ON student(dept);
EXPLAIN QUERY PLAN SELECT * FROM student WHERE dept='컴퓨터';
```

실행 계획이 `SCAN`에서 `SEARCH ... USING INDEX`로 바뀝니다.

## 확인 문제

1. 인덱스의 비용은?

   <details><summary>정답 보기</summary>저장 공간이 늘고 INSERT·UPDATE·DELETE마다 인덱스도 갱신해야 합니다.</details>
2. 복합 인덱스 (a,b)는 b 조건만으로 잘 쓰이나요?

   <details><summary>정답 보기</summary>일반적으로 선두 열 a 조건이 있어야 효율적입니다.</details>

=== ch14-database-design-erd-modeling
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE student(id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE course(code TEXT PRIMARY KEY, title TEXT);
CREATE TABLE enroll(student_id INTEGER REFERENCES student(id), code TEXT REFERENCES course(code), grade TEXT, PRIMARY KEY(student_id, code));
SELECT name FROM sqlite_master WHERE type='table' ORDER BY name;
```

학생–과목의 다대다 관계를 연결 테이블 `enroll`로 풀었습니다. `grade`는 관계의 속성입니다.

## 확인 문제

1. 다대다 관계를 테이블로 바꾸는 방법은?

   <details><summary>정답 보기</summary>양쪽 기본키를 외래키로 갖는 연결 테이블을 만듭니다.</details>
2. 약한 개체란?

   <details><summary>정답 보기</summary>자체 키만으로 식별할 수 없어 소유 개체의 키가 필요한 개체입니다.</details>

=== ch15-normalization-anomalies-1nf-2nf-3nf-bcnf
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE bad(student_id INTEGER, course TEXT, prof TEXT, office TEXT);
INSERT INTO bad VALUES (1,'DB','정교수','301'),(2,'DB','정교수','301'),(3,'OS','한교수','402');
CREATE TABLE prof AS SELECT DISTINCT prof, office FROM bad;
CREATE TABLE course AS SELECT DISTINCT course, prof FROM bad;
SELECT * FROM course NATURAL JOIN prof;
```

중복되던 연구실 번호가 `prof` 테이블에 한 번만 저장되고, 조인으로 원래 정보를 복원합니다.

## 확인 문제

1. 2NF가 없애는 종속은?

   <details><summary>정답 보기</summary>부분 함수 종속입니다.</details>
2. 3NF가 없애는 종속은?

   <details><summary>정답 보기</summary>이행적 함수 종속입니다.</details>
3. BCNF의 조건은?

   <details><summary>정답 보기</summary>모든 자명하지 않은 함수 종속의 결정자가 슈퍼키여야 합니다.</details>

=== ch16-database-security-dcl-and-access-control
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE student(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept TEXT, score INTEGER);
INSERT INTO student VALUES (1,'김하늘','컴퓨터',91),(2,'이바다','컴퓨터',78),(3,'박산','전자',85),(4,'최들','전자',NULL);
CREATE VIEW public_student AS SELECT id, name, dept FROM student;
SELECT * FROM public_student;
```

SQLite에는 GRANT가 없어 뷰로 열 노출을 제한하는 부분만 실습합니다. PostgreSQL이라면 `GRANT SELECT ON public_student TO reader;`를 이어서 실행합니다.

## 확인 문제

1. 최소 권한 원칙이란?

   <details><summary>정답 보기</summary>업무에 필요한 만큼의 권한만 주는 것입니다.</details>
2. 역할(Role)을 쓰는 이유는?

   <details><summary>정답 보기</summary>권한 묶음을 한 번에 부여·회수해 관리 실수를 줄입니다.</details>

=== ch17-transactions-acid-properties
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE account(id TEXT PRIMARY KEY, bal INTEGER CHECK(bal>=0));
INSERT INTO account VALUES ('A',100),('B',0);
BEGIN;
UPDATE account SET bal=bal-30 WHERE id='A';
UPDATE account SET bal=bal+30 WHERE id='B';
COMMIT;
SELECT * FROM account;
```

30을 150으로 바꾸면 첫 UPDATE가 CHECK 제약에 걸립니다. 그때는 ROLLBACK해야 두 계좌가 함께 보존됩니다.

## 확인 문제

1. 원자성이란?

   <details><summary>정답 보기</summary>트랜잭션의 작업이 모두 반영되거나 전혀 반영되지 않는 성질입니다.</details>
2. 지속성은 무엇으로 보장하나요?

   <details><summary>정답 보기</summary>주로 로그(WAL)와 복구 절차입니다.</details>

=== ch18-concurrency-control-locking-and-isolation-levels
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE item(id INTEGER PRIMARY KEY, stock INTEGER, ver INTEGER);
INSERT INTO item VALUES (1,10,1);
UPDATE item SET stock=9, ver=2 WHERE id=1 AND ver=1;
SELECT changes() AS 첫번째;
UPDATE item SET stock=9, ver=2 WHERE id=1 AND ver=1;
SELECT changes() AS 두번째;
```

두 번째 갱신은 0건입니다. 버전 열을 이용한 낙관적 잠금이 갱신 손실을 막는 방식입니다.

## 확인 문제

1. Dirty Read란?

   <details><summary>정답 보기</summary>다른 트랜잭션이 아직 커밋하지 않은 값을 읽는 것입니다.</details>
2. 2단계 잠금의 두 단계는?

   <details><summary>정답 보기</summary>잠금을 얻기만 하는 확장 단계와 풀기만 하는 축소 단계입니다.</details>
3. 교착 상태를 줄이는 방법은?

   <details><summary>정답 보기</summary>자원을 항상 같은 순서로 잠그고 트랜잭션을 짧게 유지합니다.</details>

=== ch19-database-application-development-and-security
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE student(id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept TEXT, score INTEGER);
INSERT INTO student VALUES (1,'김하늘','컴퓨터',91),(2,'이바다','컴퓨터',78),(3,'박산','전자',85),(4,'최들','전자',NULL);
.parameter set :name "'x'' OR ''1''=''1'"
SELECT COUNT(*) AS 결과수 FROM student WHERE name = :name;
```

`sqlite3` 셸에서 실행하세요. 주입 문자열이 값으로만 취급되어 결과는 0건입니다.

## 확인 문제

1. SQL 인젝션의 기본 방어책은?

   <details><summary>정답 보기</summary>매개변수화 쿼리(Prepared Statement)입니다.</details>
2. 커넥션 풀을 쓰는 이유는?

   <details><summary>정답 보기</summary>연결 생성 비용을 줄이고 동시 연결 수를 제한합니다.</details>

=== ch20-modern-database-trends-nosql-and-newsql
## 실습: 직접 실행해 보기

`sqlite3` 셸에 그대로 붙여 넣으면 됩니다.

```sql
CREATE TABLE doc(id INTEGER PRIMARY KEY, body TEXT);
INSERT INTO doc(body) VALUES ('{"name":"센서A","tags":["온도","실내"]}'),('{"name":"센서B"}');
SELECT json_extract(body,'$.name') AS name, json_array_length(body,'$.tags') AS tags FROM doc;
```

관계형 DB 안에서 문서형 데이터를 다뤄 봅니다. 없는 키는 NULL입니다.

## 확인 문제

1. CAP 정리의 세 요소는?

   <details><summary>정답 보기</summary>일관성, 가용성, 분할 내성입니다.</details>
2. NewSQL이 지향하는 것은?

   <details><summary>정답 보기</summary>SQL과 ACID를 유지하면서 수평 확장하는 것입니다.</details>
