# SetColumn 메서드 (Document 개체)

CSV 모드에서 텍스트의 열을 설정합니다.

### \[JavaScript\]

```javascript
document.SetColumn( iColumn, strInsert, strDelimiter, flags, yTop, yLines );
```

### \[VBScript\]

```vbscript
document.SetColumn iColumn, strInsert, strDelimiter, flags, yTop, yLines
```

## 매개 변수

`iColumn`

열의 인덱스를 1부터 시작하는 값으로 지정합니다.

`strInsert`

설정할 문자열을 지정합니다. 문자열은 strDelimiter에 지정한 구분 기호로 구분할 수 있습니다.

`strDelimiter`

strInsert에 지정한 문자열을 구분할 구분 기호를 지정합니다. 비어 있거나 생략하면 열의 모든 셀에 같은 문자열이 사용됩니다.

`flags`

다음 값 중 하나를 지정합니다. 생략하면 eeAutoQuote가 지정됩니다.

|     |     |
| --- | --- |
| eeAutoQuote | 문자열에 구분 기호, 개행 문자 또는 따옴표가 포함되어 있는지 확인하고, 필요하면 해당 문자를 이스케이프 처리하고 따옴표를 추가합니다. |
| eeDontQuote | 위의 처리를 하지 않습니다. |
| eeAlwaysQuote | 항상 따옴표를 추가합니다. |

`yTop`

설정할 첫 줄의 줄 번호를 1부터 시작하는 값으로 지정합니다. 0이거나 생략하면 첫 번째 줄이 지정됩니다.

`yLines`

설정할 줄 수의 한도를 지정합니다. 0이거나 생략하면 한도가 지정되지 않습니다.

## 예시

다음 예시는 세 번째 열의 왼쪽에 빈 열을 삽입하고, 첫 번째 열과 두 번째 열을 결합하여 세 번째 열로 설정합니다. 이 매크로를 실행하기 전에 CSV 문서가 활성 상태여야 합니다. 줄 바꿈 문자(\\n, Chr(10))를 구분 기호로 사용하므로 각 셀에 줄 바꿈 문자가 포함되어 있지 않다고 가정합니다.

### \[JavaScript\]

```javascript
document.InsertColumn( 3 );
nLines = document.GetLines() - 1;
s3 = "";
for( y = 1; y <= nLines; y++ ) {
	if( y != 1 ) {
		s3 += "\n";
	}
	s1 = document.GetCell( y, 1, eeCellIncludeNone );
	s2 = document.GetCell( y, 2, eeCellIncludeNone );
	s3 += s1 + " " + s2;
}
document.SetColumn( 3, s3, "\n", eeAutoQuote );
```

### \[VBScript\]

```vbscript
document.InsertColumn 3
nLines = document.GetLines() - 1
s3 = ""
For y = 1 To nLines
	If y <> 1 Then s3 = s3 + Chr(10)
	s1 = document.GetCell( y, 1, eeCellIncludeNone )
	s2 = document.GetCell( y, 2, eeCellIncludeNone )
	s3 = s3 + s1 + " " + s2
Next
document.SetColumn 3, s3, Chr(10), eeAutoQuote
```

## 버전

EmEditor Professional 버전 16.7 이상에서 지원됩니다.
