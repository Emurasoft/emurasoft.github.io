# 이전 찾기 명령

## 요약

이전 항목을 찾습니다.

## 설명

이전에 검색한 문자열의 이전 항목을 같은 옵션으로 찾습니다.

## 실행하는 방법

- 기본 메뉴: **검색** \> **이전**
- [모든 명령](../tools/all_commands): **검색** \> **찾기/바꾸기** \> **이전**
- 도구 모음: ![이전 찾기](../../images/editrepeatback.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: SHIFT+F3
- 기본 바로 가기 키 (Mac): ⇧⌘G, ⇧F3

## 플러그인 명령 ID

```
EEID_EDIT_REPEAT_BACK (4203)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.FindRepeat(eeFindRepeatPrevious);
```

### \[VBScript\]

```vbscript
document.selection.FindRepeat eeFindRepeatPrevious
```
