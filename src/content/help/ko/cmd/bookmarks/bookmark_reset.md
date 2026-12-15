# 책갈피 초기화 명령

## 요약

현재 줄에서 책갈피를 정리합니다.

## 설명

현재 줄의 책갈피를 지웁니다.

텍스트가 선택되어 있으면 이 명령은 다중 선택의 모든 선택 영역과 선택한 셀의 줄을 포함하여 선택한 모든 줄의 책갈피를 지웁니다. 필터로 숨겨진 줄은 변경되지 않습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **책갈피** \> **책갈피 해제**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_BOOKMARK_RESET (4354)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.ClearBookmark();
```

### \[VBScript\]

```vbscript
document.selection.ClearBookmark
```
