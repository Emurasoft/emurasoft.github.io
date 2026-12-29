# Copy 메서드 (Selection 개체)

선택 영역을 클립보드에 복사합니다.

### \[JavaScript\]

```javascript
document.selection.Copy( [ nFlags ] );
```

### \[VBScript\]

```vbscript
document.selection.Copy [ nFlags ]
```

## 매개 변수

`nFlags`

선택 사항입니다. 다음 값 중 하나를 지정합니다.

|     |     |
| --- | --- |
| eeCopyUnicode | 유니코드로 복사합니다(기본값). |
| eeCopyQuotes | 따옴표로 묶어 복사합니다. |

## 예시

### \[JavaScript\]

다음 예시는 문서 전체를 클립보드에 복사합니다.

```javascript
document.selection.SelectAll();
document.selection.Copy();
document.selection.Collapse();
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
