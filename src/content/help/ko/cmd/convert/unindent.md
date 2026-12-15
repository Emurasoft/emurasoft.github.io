# 줄 내어쓰기 명령

## 요약

선택 영역의 줄 내어쓰기를 합니다.

## 설명

선택 영역에서 각 줄의 시작 부분에 있는 탭 문자 하나 또는 탭 너비만큼의 공백을 제거하여 줄 들여쓰기를 줄입니다. 선택 영역이 없으면 이 명령은 현재 줄의 들여쓰기를 줄입니다. 이 명령은 CSV 셀 선택 모드에서는 사용할 수 없습니다. 여러 줄이 선택되어 있으면 이 명령은 [**탭 왼쪽 또는 라인 내어쓰기** 명령](../edit/shift_tab)과 같습니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **줄 내어쓰기**
- [모든 명령](../tools/all_commands): **변환** \> **줄 내어쓰기**
- 도구 모음: ![줄 내어쓰기](../../images/unindent.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: SHIFT + TAB
- 기본 바로 가기 키 (Mac): ⌘[

## 플러그인 명령 ID

```
EEID_UNINDENT (4359)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.UnIndent();
```

### \[VBScript\]

```vbscript
document.selection.UnIndent
```
