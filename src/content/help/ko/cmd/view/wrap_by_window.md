# 창에 맞춰 줄 바꿈 명령

## 요약

창 크기에 따라 줄을 바꿉니다.

## 설명

창 너비에 맞춰 텍스트를 줄 바꿈하여 각 줄을 표시합니다. 이 명령은
**[구성 속성](../../dlg/properties/index)** 대화 상자의
[**일반** 페이지](../../dlg/properties/general/index)에 있는
**줄 바꿈** 드롭다운 목록 상자에서 **창 너비**을(를)
선택하는 것과 같습니다.

## 실행하는 방법

- 기본 메뉴: **보기** \> **창에 맞춰 줄 바꿈**
- [모든 명령](../tools/all_commands): **보기** \> **창에 맞춰 줄 바꿈**
- 도구 모음: ![창에 맞춰 줄 바꿈](../../images/wrapbywindow.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+3
- 기본 바로 가기 키 (Mac): ⌘3

## 플러그인 명령 ID

```
EEID_WRAP_BY_WINDOW (4210)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4210);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4210
```
