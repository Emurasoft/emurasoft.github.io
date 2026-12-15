# 책갈피 설정/해제 명령

## 요약

현재 줄의 책갈피를 설정/해제 합니다.

## 설명

현재 줄에 책갈피가 설정되어 있지 않으면 책갈피를 설정하고, 설정되어 있으면 책갈피를 해제합니다.

텍스트가 선택되어 있으면 이 명령은 다중 선택의 모든 선택 영역과 선택한 셀의 줄을 포함하여 선택한 각 줄의 책갈피를 개별적으로 설정/해제합니다. 필터로 숨겨진 줄은 변경되지 않습니다.

## 실행하는 방법

- 기본 메뉴: **책갈피** \> **책갈피 설정/해제**
- [모든 명령](../tools/all_commands): **책갈피** \> **책갈피 설정/해제**
- 도구 모음: ![책갈피 설정/해제](../../images/bookmarktoggle.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+F2 or Ctrl+K, K
- 기본 바로 가기 키 (Mac): ⌘F2

## 플러그인 명령 ID

```
EEID_BOOKMARK_TOGGLE (4320)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4320);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4320
```
