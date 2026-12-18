# 한 페이지 아래까지 선택 명령

## 요약

선택 영역을 한 페이지 아래로 확장합니다.

## 설명

선택 영역을 한 페이지 아래로 확장합니다. 구성 속성 대화 상자의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에서 **1/2 페이지 스크롤** 옵션이 선택되어 있으면 커서는 반 페이지 이동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **선택 확장** \> **한 페이지 아래까지 선택**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: SHIFT+PAGE DOWN
- 기본 바로 가기 키 (Mac): ⇧Page Down

## 플러그인 명령 ID

```
EEID_SHIFT_PAGEDOWN (4179)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.PageDown(true,1);
```

### \[VBScript\]

```vbscript
document.selection.PageDown true,1
```
