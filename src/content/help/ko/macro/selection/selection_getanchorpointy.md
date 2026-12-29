# GetAnchorPointY 메서드 (Selection 개체)

선택 영역의 기준 지점의 줄 번호를 반환합니다.

### \[JavaScript\]

```javascript
yPos = document.selection.GetAnchorPointY( nFlags );
```

### \[VBScript\]

```vbscript
yPos = document.selection.GetAnchorPointY( nFlags )
```

## 매개 변수

`nFlags`

다음 값 중 하나를 지정합니다.

|     |     |
| --- | --- |
| eePosView | 보기의 줄 번호를 반환합니다. |
| eePosLogical | 문서의 처음부터의 개행 수로 결정되는 논리 줄 번호를 반환합니다. |
| eePosCellLogical | 논리 좌표의 CSV 셀 단위입니다. |
| eePosCellView | 보기 좌표의 CSV 셀 단위입니다. |

## 예시

### \[JavaScript\]

다음 예시는 선택한 줄의 수를 표시합니다.

```javascript
s = document.selection;
n = Math.abs( s.GetActivePointY( eePosLogical ) - s.GetAnchorPointY( eePosLogical ) ) + 1;
alert( n );
```

## 버전

EmEditor Professional 버전 4.03 이상에서 지원됩니다.
