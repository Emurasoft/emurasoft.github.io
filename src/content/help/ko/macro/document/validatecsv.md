# ValidateCsv 메서드 (Document 개체)

CSV 문서의 유효성을 검사하여 오류를 출력하고, 필요에 따라 구분 기호 위치를 조정합니다.

### \[JavaScript\]

```javascript
nResults = document.ValidateCsv( nFlags );
```

### \[VBScript\]

```vbscript
nResults = document.ValidateCsv( nFlags )
```

## 매개 변수

`nFlags`

다음 값의 조합을 지정합니다. 생략하면 플래그가 지정되지 않습니다.

|     |     |
| --- | --- |
| eeValidateAdjustColumns | 열 너비를 조정합니다. |
| eeValidateAdjustEnlargeOnly | `eeValidateAdjustColumns`와 함께 사용하면 열 너비를 줄이지 않고 늘리기만 합니다. |
| eeValidateAdjustVisibleOnly | `eeValidateAdjustColumns`와 함께 사용하면 보이는 줄에서만 구분 기호 위치를 조정합니다. |
| eeValidateDetectNL | 현재 [CSV 형식](../../dlg/customize/csv/index)에 **따옴표 안의 개행 문자 허용**이 사용으로 설정되어 있으면, 이 플래그는 짝이 맞지 않는 큰따옴표가 하나씩 있는 두 줄을 찾아 그 큰따옴표 사이의 개행 문자를 셀에 포함된 개행 문자로 바꿉니다. |
| eeValidateDontClearOutput | 사용되지 않습니다. |
| eeValidateQuiet | 출력 모음에 정보나 오류를 표시하지 않습니다. |
| eeValidateQuietIfNoError | 오류가 없으면 출력 모음에 정보를 표시하지 않습니다. |

## 반환 값

반환 값은 다음 값의 조합입니다. 반환 값 0은 오류가 없었음을 의미합니다.

|     |     |
| --- | --- |
| eeCsvAbort | 사용자가 작업을 중단했습니다. |
| eeCsvAdjusted | 구분 기호 위치가 조정되었습니다. |
| eeCsvInconsistentColumns | 일치하지 않는 열 수가 감지되었습니다. |
| eeCsvInvalidQuotes | 잘못된 따옴표가 감지되었습니다. |
| eeCsvNLEmbedded | 개행 코드가 셀에 포함되었습니다. |
| eeCsvNotCsv | CSV 모드가 선택되지 않았습니다. |

## 예시

### \[JavaScript\]

```javascript
nResults = document.ValidateCsv( eeValidateQuiet );
if( nResults != 0 ) {
    if( nResults & eeCsvAbort ) {
        alert( "The operation was aborted by the user." );
    }
    if( nResults & eeCsvAdjusted ) {
        alert( "Separator positions were adjusted." );
    }
    if( nResults & eeCsvInconsistentColumns ) {
        alert( "The inconsistent number of columns was detected." );
    }
    if( nResults & eeCsvInvalidQuotes ) {
        alert( "An invalid quotation mark was detected." );
    }
    if( nResults & eeCsvNLEmbedded ) {
        alert( "A newline code was embedded into a cell." );
    }
    if( nResults & eeCsvNotCsv ) {
        alert( "A CSV mode was not selected." );
    }
}
else {
    alert( "There were no errors" );
}
```

### \[VBScript\]

```vbscript
nResults = document.ValidateCsv( eeValidateQuiet )
If nResults <> 0 Then
If nResults And eeCsvAbort Then
alert( "The operation was aborted by the user." )
End If
If nResults And eeCsvAdjusted Then
alert( "Separator positions were adjusted." )
End If
If nResults And eeCsvInconsistentColumns Then
alert( "The inconsistent number of columns was detected." )
End If
If nResults And eeCsvInvalidQuotes Then
alert( "An invalid quotation mark was detected." )
End If
If nResults And eeCsvNLEmbedded Then
alert( "A newline code was embedded into a cell." )
End If
If nResults And eeCsvNotCsv Then
alert( "A CSV mode was not selected." )
End If
Else
alert( "There were no errors" )
End If
```

## 버전

EmEditor Professional 버전 17.2 이상에서 지원됩니다.
