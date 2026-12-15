# 억음 삽입 명령

## 요약

a, e, i, o, u, A, E, I, O, U, \` 또는 "를 입력하여 그레이브 악센트가 붙은 문자를 삽입합니다.

## 설명

이 명령을 선택한 후 a, e, i, o, u, n, y, A, E, I, O, U, N 또는 Y를 입력하면 커서 위치에 그레이브 악센트가 붙은 문자(à, è, ì, ò, ù, ǹ, ỳ, À, È, Ì, Ò, Ù, Ǹ 또는 Ỳ)가 삽입되고, \`를 입력하면 여는 작은따옴표(‘)가, "를 입력하면 여는 큰따옴표(“)가 삽입됩니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **분음 부호** \> **억음 부호**
- [모든 명령](../tools/all_commands): **삽입** \> **분음 부호** \> **억음 부호**
- 도구 모음: ![억음 삽입](../../images/insert_grave.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+\`
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_INSERT_GRAVE (4303)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4303);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4303
```
