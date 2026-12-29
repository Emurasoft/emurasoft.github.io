# SetActivePoint 메서드 (Selection 개체)

커서 위치를 설정합니다.

### \[JavaScript\]

```javascript
document.selection.SetActivePoint( nFlags, xPos, yPos [, bExtend [, iSel ] ] );
```

### \[VBScript\]

```vbscript
document.selection.SetActivePoint nFlags, xPos, yPos [, bExtend [, iSel ] ]
```

## 매개 변수

`nFlags`

다음 값 중 하나를 지정합니다.

|     |     |
| --- | --- |
| eePosView | 보기의 열 위치와 줄 번호로 지정합니다. |
| eePosLogical | 이전 개행 문자(첫 줄이면 문서의 처음)부터의 문자 수와 줄 수로 지정합니다. |
| eePosLogicalA | eePosLogical과 같지만 전각 문자를 2로 셉니다. |
| eePosCellLogical | 논리 좌표의 CSV 셀 단위입니다. |
| eePosCellView | 보기 좌표의 CSV 셀 단위입니다. |

`xPos`

커서 위치의 열 번호를 지정합니다.

`yPos`

커서 위치의 줄 번호를 지정합니다.

`bExtend`

선택 사항입니다. 현재 선택 영역을 확장할지 여부를 결정합니다. `bExtend`가 true이면 선택 영역의 기준 끝은 그대로 두고 활성 끝만 해당 위치로 이동합니다. 그렇지 않으면 양쪽 끝이 모두 지정한 위치로 이동합니다.

`iSel`

선택 사항입니다. 선택 영역의 1부터 시작하는 인덱스를 지정합니다. 0을 지정하거나 생략하면 일반 선택 영역이 지정됩니다. 1 이상을 지정하면 `nFlags` 매개 변수는 eePosLogical이어야 합니다.

## 참고

`xPos`가 줄의 길이보다 크면 커서는 줄의 끝으로 이동합니다. 줄이 없으면 커서는 이동하지 않습니다.

## 예시

### \[JavaScript\]

다음 예시는 커서를 줄 3의 시작 부분으로 이동합니다.

```javascript
document.selection.SetActivePoint( eePosLogical, 1, 3 );
```

다음 예시는 줄 2의 시작 부분부터 줄 4의 시작 부분까지 선택합니다.

```javascript
document.selection.SetActivePoint( eePosLogical, 1, 2 );
document.selection.SetActivePoint( eePosLogical, 1, 4, true );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
