# 찾은 강조 표시 삭제 명령

## 요약

검색 용어에서 강조 표시를 삭제합니다.

## 설명

현재 문서에 있는, 이전에 실행한 검색 문자열의 강조 표시를 모두 지웁니다.

## 실행하는 방법

- 기본 메뉴: **검색** \> **찾기 강조 표시 지우기**
- [모든 명령](../tools/all_commands): **검색** \> **찾기/바꾸기** \> **찾은 강조 표시 삭제**
- 도구 모음: ![찾은 강조 표시 삭제](../../images/erasefindhilite.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: ALT+F3
- 기본 바로 가기 키 (Mac): ⌥F3

## 플러그인 명령 ID

```
EEID_ERASE_FIND_HILITE (4206)
```

## 매크로

### \[JavaScript\]

```javascript
document.HighlightFind=false;
```

### \[VBScript\]

```vbscript
document.HighlightFind=false
```
