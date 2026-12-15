# 페이지 아래로 명령

## 요약

커서를 한 페이지 아래로 이동합니다.

## 설명

커서를 한 번에 한 페이지씩 아래로 이동합니다. 구성 속성 대화 상자의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에서 **1/2 페이지 스크롤** 체크 박스가 선택되어 있으면 커서는 반 페이지 아래로 이동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **세로로 커서 이동** \> **페이지 아래로**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: PAGE DOWN
- 기본 바로 가기 키 (Mac): ⌥Page Down

## 플러그인 명령 ID

```
EEID_PAGEDOWN (4163)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.PageDown(false,1);
```

### \[VBScript\]

```vbscript
document.selection.PageDown false,1
```
