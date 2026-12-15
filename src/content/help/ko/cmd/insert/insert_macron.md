# 장음 삽입 명령

## 요약

지금 문자를 입력하여 장음 악센트 문자를 삽입합니다.

## 설명

이 명령을 선택한 후 a, e, i, o, u, A, E, I, O 또는 U를 입력하면 커서 위치에 장음 부호가 붙은 문자(ā, ē, ī, ō, ū, Ā, Ē, Ī, Ō 또는 Ū)가 삽입됩니다.

## 실행하는 방법

- 기본 메뉴: **삽입** \> **분음 부호** \> **장음**
- [모든 명령](../tools/all_commands): **삽입** \> **분음 부호** \> **장음**
- 도구 모음: ![장음 삽입](../../images/insert_macron.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: ALT + -
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_INSERT_MACRON (3861)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3861);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3861
```
