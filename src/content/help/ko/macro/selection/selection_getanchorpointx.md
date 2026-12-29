# GetAnchorPointX 메서드 (Selection 개체)

선택 영역의 기준 지점의 열 번호를 반환합니다.

### \[JavaScript\]

```javascript
xPos = document.selection.GetAnchorPointX( nFlags );
```

### \[VBScript\]

```vbscript
xPos = document.selection.GetAnchorPointX( nFlags )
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

## 예시

### \[JavaScript\]

다음 예시는 선택 영역이 시작되는 위치와 끝나는 위치를 표시합니다. 기준 지점은 선택을 시작한 위치입니다.

```javascript
s = document.selection;
alert( "From " + s.GetAnchorPointX( eePosLogical ) + " to " + s.GetActivePointX( eePosLogical ) );
```

## 버전

EmEditor Professional 버전 4.03 이상에서 지원됩니다.
