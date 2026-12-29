# GetTopPointX 메서드 (Selection 개체)

선택 영역의 위쪽 끝의 열 번호를 반환합니다.

### \[JavaScript\]

```javascript
xPos = document.selection.GetTopPointX( nFlags [, iSel ] );
```

### \[VBScript\]

```vbscript
xPos = document.selection.GetTopPointX( nFlags [, iSel ] )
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

다음 예시는 선택한 텍스트의 앞뒤에 "["와 "]"를 삽입합니다. 앞에 문자를 삽입하면 줄의 나머지 부분이 밀리므로 끝부터 삽입합니다.

```javascript
s = document.selection;
x1 = s.GetTopPointX( eePosLogical );
y1 = s.GetTopPointY( eePosLogical );
x2 = s.GetBottomPointX( eePosLogical );
y2 = s.GetBottomPointY( eePosLogical );
s.SetActivePoint( eePosLogical, x2, y2 );
document.write( "]" );
s.SetActivePoint( eePosLogical, x1, y1 );
document.write( "[" );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
