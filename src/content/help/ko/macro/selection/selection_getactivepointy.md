# GetActivePointY 메서드 (Selection 개체)

커서 위치의 줄 번호를 반환합니다.

### \[JavaScript\]

```javascript
yPos = document.selection.GetActivePointY( nFlags [, iSel ] );
```

### \[VBScript\]

```vbscript
yPos = document.selection.GetActivePointY( nFlags [, iSel ] )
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

`iSel`

선택 사항입니다. 선택 영역의 1부터 시작하는 인덱스를 지정합니다. 0을 지정하거나 생략하면 일반 선택 영역이 지정됩니다. 1 이상을 지정하면 `nFlags` 매개 변수는 eePosLogical이어야 합니다.

## 예시

### \[JavaScript\]

다음 예시는 커서의 줄 번호와 열 번호를 표시합니다.

```javascript
y = document.selection.GetActivePointY( eePosLogical );
x = document.selection.GetActivePointX( eePosLogical );
alert( y + ", " + x );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
