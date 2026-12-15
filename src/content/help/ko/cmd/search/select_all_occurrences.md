# 모든 항목 선택 명령

## 요약

지정한 문자열과 일치하는 모든 항목을 선택합니다.

## 설명

현재 문서에서 지정한 텍스트의 모든 항목을 선택합니다. 지정한 텍스트는 선택한 텍스트이며, 선택한 텍스트가 없으면 커서 위치의 단어입니다. 이 명령은 다중 선택이 사용 가능할 때만 사용할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **검색** \> **모든 항목 선택**
- [모든 명령](../tools/all_commands): **검색** \> **찾기/바꾸기** \> **모든 항목 선택**
- 도구 모음: ![모든 항목 선택](../../images/select_all_occurrences.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+Shift+A
- 기본 바로 가기 키 (Mac): ⇧⌘A

## 플러그인 명령 ID

```
EEID_SELECT_ALL_OCCURRENCES (4603)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4603);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4603
```
