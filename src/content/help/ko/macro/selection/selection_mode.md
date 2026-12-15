# Mode 속성 (Selection 개체)

선택 모드를 나타내는 플래그를 설정하거나 검색합니다.

### \[JavaScript\]

```javascript
nMode = document.selection.Mode;
document.selection.Mode = nMode;
```

### \[VBScript\]

```vbscript
nMode = document.selection.Mode
document.selection.Mode = nMode
```

## 매개 변수

`nMode`

다음 값의 조합을 지정합니다. 단, eeModeStream, eeModeLine, eeModeBox는 함께 사용할 수 없습니다. eeModeKeyboard와 eeModeKeep만 eeModeStream, eeModeLine 또는 eeModeBox와 함께 사용할 수 있습니다. 속성을 설정할 때 eeModeSelected는 무시됩니다.

|     |     |
| --- | --- |
| eeModeStream | 스트림 선택 모드입니다. |
| eeModeLine | 줄 선택 모드입니다. |
| eeModeBox | 세로 선택 모드입니다. |
| eeModeMask | 선택 모드를 검사하기 위한 마스크입니다. 속성을 설정하는 데는 사용할 수 없습니다. Mode 속성을 검사하려면 AND 연산자를 사용하고 그 결과를 eeModeStream, eeModeLine, eeModeBox와 비교합니다. |
| eeModeKeyboard | 키보드 선택 모드를 지정합니다. 이 값은 다른 값과 함께 사용할 수 있습니다. |
| eeModeSelected | 선택 영역이 비어 있지 않습니다. 속성을 검색할 때만 유효합니다. |
| eeModeKeep | 선택 영역이 유지되며, 커서 키로 선택 영역을 변경하지 않고 커서를 이동합니다. 이 값은 다른 값과 함께 사용할 수 있습니다. |
| eeModeMulti | 여러 선택 영역이 있습니다. 속성을 검색할 때만 유효합니다. |

## 예시

### \[JavaScript\]

```javascript
nMode = document.selection.Mode;
switch( nMode & eeModeMask ) {
case eeModeStream:
alert( "Stream selection mode.");
break;
case eeModeLine:
alert( "Line selection mode." );
break;
case eeModeBox:
alert( "Vertical selection mode.");
break;
}
if( nMode & eeModeKeyboard )  alert( "And also the keyboard selection mode." );
```

### \[VBScript\]

```vbscript
nMode = document.selection.Mode
Select Case nMode And eeModeMask
Case eeModeStream
alert "Stream selection mode."
Case eeModeLine
alert "Line selection mode."
Case eeModeBox
alert "Vertical selection mode."
End Select
If nMode And eeModeKeyboard Then
alert "And also the keyboard selection mode."
End If
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다. 단, EmEditor Professional 버전 5.00 이상에서는 eeModeSelected를 지원하며, 선택 영역이 비어 있어도 이 속성은 선택 모드를 반환합니다.
