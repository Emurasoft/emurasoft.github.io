# AutoFill 메서드 (Document 개체)

CSV 문서에서 자동 채우기 또는 빠른 채우기 작업을 수행합니다.

### \[JavaScript\]

```javascript
nResults = document.AutoFill( xSrcCellStart, ySrcCellStart, xSrcCellEnd, ySrcCellEnd, xDestCellStart, yDestCellStart, xDestCellEnd, yDestCellEnd, nFlags, nIncrement );
```

### \[VBScript\]

```vbscript
nResults = document.AutoFill( xSrcCellStart, ySrcCellStart, xSrcCellEnd, ySrcCellEnd, xDestCellStart, yDestCellStart, xDestCellEnd, yDestCellEnd, nFlags, nIncrement )
```

## 매개 변수

`xSrcCellStart`

원본 셀의 시작 위치의 열 번호를 지정합니다.

`ySrcCellStart`

원본 셀의 시작 위치의 줄 번호를 지정합니다.

`xSrcCellEnd`

원본 셀의 끝 위치의 열 번호를 지정합니다.

`ySrcCellEnd`

원본 셀의 끝 위치의 줄 번호를 지정합니다.

`xDestCellStart`

대상 셀의 시작 위치의 열 번호를 지정합니다.

`yDestCellStart`

대상 셀의 시작 위치의 줄 번호를 지정합니다.

`xDestCellEnd`

대상 셀의 끝 위치의 열 번호를 지정합니다.

`yDestCellEnd`

대상 셀의 끝 위치의 줄 번호를 지정합니다.

`nFlags`

다음 값의 조합을 지정합니다. 생략하면 `eeFillDefault`가 지정됩니다.

|     |     |
| --- | --- |
| eeFillDefault | EmEditor가 대상 셀에 채울 값을 결정합니다. |
| eeFillCopy | 원본 범위의 값을 대상 범위에 복사하며, 필요하면 반복합니다. |
| eeFillSeries | 원본 범위의 값을 연속 데이터로 대상 범위까지 확장합니다. |
| eeFlashFill | 빠른 채우기 작업을 수행합니다. 즉, 감지된 패턴에 따라 원본 범위의 값을 대상 범위까지 확장합니다. 이 플래그는 세로 방향에서만 유효합니다. |
| eeFillDontOverwrite | 자동 채우기 작업이 대상 범위의 기존 셀을 덮어쓰지 않습니다. eeFlashFill과 함께 사용할 수 없습니다. |
| eeFillRepeat | 비어 있지 않은 셀에서 새 값으로 자동 채우기 작업을 반복합니다. eeFlashFill과 함께 사용할 수 없습니다. |
| eeFillExpandSelection | 자동 채우기 작업 후 대상 셀을 선택합니다. |

`nIncrement`

원본 범위에 셀이 하나만 지정되고 `nFlags` 매개 변수에 `eeFillSeries`가 지정된 경우 연속 데이터의 증가값을 지정합니다. 생략하면 1이 지정됩니다.

## 반환 값

메서드가 성공하면 반환 값은 다음 값의 조합이 될 수 있습니다. 반환 값 0은 자동 채우기 또는 빠른 채우기 작업을 완료할 패턴을 메서드가 감지하지 못했음을 의미합니다. 메서드가 실패하면 오류가 발생합니다.

|     |     |
| --- | --- |
| eeFillCopy | 원본 범위의 값을 대상 범위에 복사하며, 필요하면 반복합니다. |
| eeFillSeries | 원본 범위의 값을 연속 데이터로 대상 범위까지 확장합니다. |
| eeFlashFill | 빠른 채우기 작업을 수행합니다. 즉, 감지된 패턴에 따라 원본 범위의 값을 대상 범위까지 확장합니다. 이 플래그는 세로 방향에서만 유효합니다. |

## 예시

### \[JavaScript\]

```javascript
nResults = document.AutoFill( 1, 1, 2, 3, 1, 1, 5, 3, eeFillSeries | eeFillDontOverwrite );
if( nResults != 0 ) {
alert( "Success" );
}
```

### \[VBScript\]

```vbscript
nResults = document.AutoFill( 1, 1, 2, 3, 1, 1, 5, 3, eeFillSeries Or eeFillDontOverwrite )
If nResults <> 0 Then
alert "Success"
End If
```

## 버전

EmEditor Professional 버전 17.5 이상에서 지원됩니다.
