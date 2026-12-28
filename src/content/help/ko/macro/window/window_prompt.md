# prompt 메서드 (Window 개체)

문자열을 입력하는 대화 상자를 표시합니다.

### \[JavaScript\]

```javascript
strAnswer = prompt( strMessage, strDefault[, flags] );
```

### \[VBScript\]

```vbscript
strAnswer = prompt( strMessage, strDefault[, flags] )
```

## 매개 변수

`strMessage`

표시할 메시지를 지정합니다.

`strDefault`

텍스트 상자에 표시할 기본 문자열을 지정합니다.

`flags`

선택 사항입니다. 다음 값 중 하나를 지정합니다. 생략하면 0이 지정됩니다.

|     |     |
| --- | --- |
| 0 | 한 줄 텍스트 상자를 표시합니다. |
| eePromptMultiline | 여러 줄 텍스트 상자를 표시합니다. |

## 반환 값

확인 버튼을 선택하면 사용자가 텍스트 상자에 입력한 문자열을, 취소 버튼을 선택하면 빈 문자열을 반환합니다.

## 예시

### \[JavaScript\]

다음 예시는 줄 번호를 입력받고 커서를 그 줄로 이동합니다.

```javascript
str = prompt( "Line number", "1" );
if( str != "" ) {
	document.selection.SetActivePoint( eePosLogical, 1, parseInt( str, 10 ) );
}
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다. `flags` 매개 변수는 버전 20.3에서 추가되었습니다.
