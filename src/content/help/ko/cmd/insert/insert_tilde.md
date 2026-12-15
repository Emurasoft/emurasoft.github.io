# 비음 삽입 명령

## 요약

비음 문자를 a, n, o, A, N 또는 O를 입력하여 삽입합니다.

## 설명

이 명령을 선택한 후 a, n, o, e, u, i, v, y, A, N, O, E, U, I, V 또는 Y를 입력하면 커서 위치에 물결표가 붙은 문자(ã, ñ, õ, ẽ, ũ, ĩ, ṽ, ỹ, Ã, Ñ, Õ, Ẽ, Ũ, Ĩ, Ṽ 또는 Ỹ)가 삽입됩니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **분음 부호** \> **물결표**
- [모든 명령](../tools/all_commands): **삽입** \> **분음 부호** \> **물결표**
- 도구 모음: ![비음 삽입](../../images/insert_tilde.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+SHIFT+\`
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_INSERT_TILDE (4306)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4306);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4306
```
