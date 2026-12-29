# Paste 메서드 (Selection 개체)

커서 위치에 클립보드의 내용을 삽입합니다.

### \[JavaScript\]

```javascript
document.selection.Paste( [ nFlags ] );
```

### \[VBScript\]

```vbscript
document.selection.Paste [ nFlags ]
```

## 매개 변수

`nFlags`

선택 사항입니다. 다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| eeCopyUnicode | 유니코드로 붙여 넣습니다(기본값). |
| eeCopyQuotes | 따옴표로 묶어 붙여 넣습니다. |
| eeCopyNL | 개행 문자와 함께 붙여 넣습니다. |
| eeCopySystemDefault | [시스템 기본 인코딩](../../glossary/systemdefaultencoding)으로 붙여 넣습니다. 다른 값과 함께 사용할 수 없습니다. |

## 예시

### \[JavaScript\]

다음 예시는 문서의 끝에 텍스트를 붙여 넣습니다.

```javascript
document.selection.EndOfDocument();
document.selection.Paste();
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
