# 붙여넣기 명령

## 요약

클립보드의 내용을 커서 위치에 삽입합니다.

## 설명

클립보드의 내용을 커서 위치에 삽입합니다. 이 명령을 실행하기 전에 [**복사** 명령](edit_copy) 또는 [**잘라내기** 명령](edit_cut)을 사용하여 텍스트를 클립보드에 넣으십시오. 속성 대화 상자의 [**일반** 페이지](../../dlg/properties/general/index)에서 **항상 시스템 기본 인코딩으로 붙여넣기** 체크 박스가 선택되어 있으면 이 명령은 [**시스템 기본 인코딩**](../../glossary/systemdefaultencoding)을 사용하고, 선택되어 있지 않으면 유니코드를 사용합니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **붙여넣기**
- [모든 명령](../tools/all_commands): **편집** \> **붙여넣기** \> **붙여넣기**
- 도구 모음: ![붙여넣기 버튼](../../images/paste.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+V 또는 Shift+Insert
- 기본 바로 가기 키 (Mac): ⌘V

## 플러그인 명령 ID

```
EEID_EDIT_PASTE (4129)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Paste(eeCopyUnicode);
```

### \[VBScript\]

```vbscript
document.selection.Paste eeCopyUnicode
```
