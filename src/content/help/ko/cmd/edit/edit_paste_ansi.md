# 시스템 기본 인코딩으로 붙여넣기 명령

## 요약

[시스템 기본 인코딩](../../glossary/systemdefaultencoding)을 사용하여 클립보드의 내용을 붙여넣습니다.

## 설명

[**시스템 기본 인코딩**](../../glossary/systemdefaultencoding)을 사용하여 클립보드의 내용을 커서 위치에 붙여넣습니다. 이 명령을 실행하기 전에 [**복사** 명령](edit_copy) 또는 [**잘라내기** 명령](edit_cut)을 사용하여 텍스트를 클립보드에 넣으십시오. 속성 대화 상자의 [**일반** 페이지](../../dlg/properties/general/index)에서 **항상 시스템 기본 인코딩으로 붙여넣기** 체크 박스가 선택되어 있으면 이 명령은 [**붙여넣기** 명령](edit_paste)과 같습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **붙여넣기** \> **시스템 기본 인코딩으로 붙여넣기**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: ALT+CTRL+V
- 기본 바로 가기 키 (Mac): 없음

## 플러그인 명령 ID

```
EEID_EDIT_PASTE_ANSI (4262)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Paste(eeCopySystemDefault);
```

### \[VBScript\]

```vbscript
document.selection.Paste eeCopySystemDefault
```
