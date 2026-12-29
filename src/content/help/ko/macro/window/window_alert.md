# alert 메서드 (Window 개체)

확인 버튼이 있는 간단한 대화 상자에 메시지를 표시합니다.

### \[JavaScript\]

```javascript
alert( strMessage[, strMessage2] );
```

### \[VBScript\]

```vbscript
alert strMessage[, strMessage2]
```

## 매개 변수

`strMessage`

표시할 메시지를 지정합니다.

`strMessage2`

선택 사항입니다. 첫 번째 메시지 아래에 표시할 추가 메시지를 지정합니다.

## 참고

대화 상자에는 **매크로 중지** 체크 박스가 있습니다. 사용자가 이 체크 박스를 선택하면 매크로가 중지됩니다.

## 예시

### \[JavaScript\]

다음 예시는 줄 수를 표시합니다.

```javascript
alert( document.GetLines() + " lines" );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다. `strMessage2` 매개 변수는 버전 20.2에서 추가되었습니다.
