# 다음 찾기 명령

## 요약

다음 항목을 찾습니다.

## 설명

이전에 검색한 문자열의 다음 항목을 같은 옵션으로 찾습니다.

## 실행하는 방법

- 기본 메뉴: **검색** \> **다음**
- [모든 명령](../tools/all_commands): **검색** \> **찾기/바꾸기** \> **다음**
- 도구 모음: ![다음 찾기](../../images/editrepeat.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: F3
- 기본 바로 가기 키 (Mac): ⌘G, F3

## 플러그인 명령 ID

```
EEID_EDIT_REPEAT (4202)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.FindRepeat(eeFindRepeatNext);
```

### \[VBScript\]

```vbscript
document.selection.FindRepeat eeFindRepeatNext
```
