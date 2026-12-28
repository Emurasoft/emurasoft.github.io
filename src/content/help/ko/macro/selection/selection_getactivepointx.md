# GetActivePointX 메서드 (Selection 개체)

커서 위치의 열 번호를 반환합니다.

### \[JavaScript\]

```javascript
xPos = document.selection.GetActivePointX( nFlags [, iSel ] );
```

### \[VBScript\]

```vbscript
xPos = document.selection.GetActivePointX( nFlags [, iSel ] )
```

## 매개 변수

`nFlags`

다음 값 중 하나를 지정합니다.

|     |     |
| --- | --- |
| eePosView | 열 위치를 반환합니다. |
| eePosLogical | 이전 개행 문자(첫 줄이면 문서의 처음)부터의 문자 수를 반환합니다. |
| eePosLogicalA | eePosLogical과 같지만 전각 문자를 2로 셉니다. |
| eePosCell | CSV 셀 단위입니다. |

`iSel`

선택 사항입니다. 선택 영역의 1부터 시작하는 인덱스를 지정합니다. 0을 지정하거나 생략하면 일반 선택 영역이 지정됩니다. 1 이상을 지정하면 `nFlags` 매개 변수는 eePosLogical이어야 합니다.

## 예시

### \[JavaScript\]

다음 예시는 커서의 위치를 표시합니다.

```javascript
x = document.selection.GetActivePointX( eePosLogical );
y = document.selection.GetActivePointY( eePosLogical );
alert( "Line " + y + ", Column " + x );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
