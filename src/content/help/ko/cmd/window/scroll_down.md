# 줄 스크롤 아래 명령
## 요약

문서를 한 줄씩 아래로 스크롤합니다.

## 설명

문서를 한 줄 아래로 스크롤합니다. 단, 구성 속성 대화 상자의
[**스크롤** 페이지](../../dlg/properties/scroll/index)에서 **2줄 스크롤** 체크 박스가
선택되어 있으면 창이 두 줄씩 스크롤됩니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **창** \> **스크롤** \> **줄 아래로**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+DOWN ARROW
- 기본 바로 가기 키 (Mac): ⌥⌘↓

## 플러그인 명령 ID

```
EEID_SCROLL_DOWN (4171)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4171);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4171
```
