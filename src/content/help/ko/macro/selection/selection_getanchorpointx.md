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

## 버전

EmEditor Professional 버전 4.03 이상에서 지원됩니다.
