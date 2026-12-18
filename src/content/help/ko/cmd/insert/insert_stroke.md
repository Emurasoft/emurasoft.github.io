# 획 삽입 명령

## 요약

o, l, e, O, L, E, A 또는 C를 입력하여 획이 그어진 문자를, c를 입력하여 센트 기호를 삽입합니다..

## 설명

이 명령을 선택한 후 o, l, e, O, L, E, A 또는 C를 입력하면 커서 위치에 사선이 붙은 문자(ø, ł, ɇ, Ø, Ł, Ɇ, Ⱥ 또는 Ȼ)가 삽입되고, c를 입력하면 센트 기호(¢)가 삽입됩니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **분음 부호** \> **획**
- [모든 명령](../tools/all_commands): **삽입** \> **분음 부호** \> **획**
- 도구 모음: ![한 획 삽입](../../images/insert_stroke.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+/
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_INSERT_STROKE (4311)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4311);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4311
```
