# 자르기 명령

## 요약

선택 시 선택 영역을 자르거나 또는 줄을 자른 후 클립보드로 이동합니다.

## 설명

선택한 텍스트를 잘라내어 클립보드로 이동합니다. 텍스트가 선택되어 있지 않으면 이 명령은 현재 줄을 잘라냅니다. 이 명령을 실행한 후 커서를 다른 위치로 옮기고 [**붙여넣기** 명령](edit_paste)을 실행하여 선택한 내용을 넣을 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **자르기**
- [모든 명령](../tools/all_commands): **편집** \> **자르기** \> **자르기**
- 도구 모음: ![자르기 버튼](../../images/cut.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+X or SHIFT+DELETE
- 기본 바로 가기 키 (Mac): ⌘X

## 플러그인 명령 ID

```
EEID_EDIT_CUT (4126)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Cut();
```

### \[VBScript\]

```vbscript
document.selection.Cut
```
