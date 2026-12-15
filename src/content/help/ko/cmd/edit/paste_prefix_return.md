# 따옴표 및 개행 문자와 함께 붙여넣기 명령
## 요약

클립보드 내용을 따옴표로 묶고 개행 문자를 추가하여 삽입합니다.

## 설명

클립보드 내용을 인용 부호와 함께 커서 위치에 붙여넣고 개행 문자를 삽입합니다. 이 명령을 실행하기 전에 [**복사** 명령](edit_copy) 또는 [**자르기** 명령](edit_cut)을 사용하여 텍스트를 클립보드에 넣으십시오. 속성 대화 상자의 [**일반** 페이지](../../dlg/properties/general/index)에서 **항상 ANSI로 붙여넣기** 체크 박스가 선택되어 있으면 이 명령은 [**시스템 기본 인코딩**](../../glossary/systemdefaultencoding)을 사용하고, 선택되어 있지 않으면 유니코드를 사용합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **붙여넣기** \> **따옴표 내 붙여넣기 및 개행 문자**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_PASTE_PREFIX_RETURN (4134)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.Paste(eeCopyQuotes | eeCopyNL);
```

### \[VBScript\]

```vbscript
document.selection.Paste eeCopyQuotes Or eeCopyNL
```
