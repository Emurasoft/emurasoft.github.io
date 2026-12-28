# GetLine 메서드 (Document 개체)

지정한 줄의 텍스트를 검색합니다.

### \[JavaScript\]

```javascript
str = document.GetLine( yLine [, nFlags ] );
```

### \[VBScript\]

```vbscript
str = document.GetLine( yLine [, nFlags ] )
```

## 매개 변수

`yLine`

검색할 텍스트의 줄 번호를 1부터 시작하는 값으로 지정합니다.

`nFlags`

선택 사항입니다. 다음 값의 조합을 지정할 수 있습니다. 값을 지정하지 않으면 개행 코드가 없는 논리 좌표가 지정됩니다.

|     |     |
| --- | --- |
| eeGetLineView | 보기 좌표를 지정합니다. |
| eeGetLineWithNewLines | 텍스트에 개행 코드를 추가합니다. |

## 예시

### \[JavaScript\]

다음 예시는 처음 세 줄을 표시합니다.

```javascript
str = "";
nLines = document.GetLines();
for( y = 1; y <= nLines && y <= 3; y++ ) {
	str += document.GetLine( y ) + "\r\n";
}
alert( str );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
