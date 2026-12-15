# 양음 삽입 명령

## 요약

양음 악센트 기호 문자를 a, d, e, i, o, u, y, A, D, E, I, O, U, Y, ' 또는 "를 입력하여 삽입합니다.

## 설명

이 명령을 선택한 후 a, e, i, o, u, y, s, z, A, E, I, O, U, Y, S 또는 Z를 입력하면 커서 위치에 어큐트 악센트가 붙은 문자(á, é, í, ó, ú, ý, ś, ź, Á, É, Í, Ó, Ú, Ý, Ś 또는 Ź)가 삽입되고, \`를 입력하면 닫는 작은따옴표(’)가, "를 입력하면 닫는 큰따옴표(”)가 삽입됩니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **분음 부호** \> **양음 부호**
- [모든 명령](../tools/all_commands): **삽입** \> **분음 부호** \> **양음 부호**
- 도구 모음: ![양음 삽입](../../images/insert_acute.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+'
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_INSERT_ACUTE (4304)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID (4304);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4304
```
