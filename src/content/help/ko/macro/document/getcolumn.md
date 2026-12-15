# GetColumn 메서드 (Document 개체)

CSV 모드에서 텍스트의 열을 검색합니다.

### \[JavaScript\]

```javascript
str = document.GetColumn( iColumn, strDelimiter, flags, yTop, yLines );
```

### \[VBScript\]

```vbscript
str = document.GetColumn( iColumn, strDelimiter, flags, yTop, yLines )
```

## 매개 변수

`iColumn`

열의 인덱스를 1부터 시작하는 값으로 지정합니다.

`strDelimiter`

출력할 문자열을 구분할 구분 기호를 지정합니다. 이 매개 변수는 비워 둘 수 없습니다.

`flags`

다음 값 중 하나를 지정합니다. 생략하면 eeCellIncludeNone이 지정됩니다. eeCellDontCheckDelimiter는 다른 플래그 중 하나와 함께 사용할 수 있습니다.

|     |     |
| --- | --- |
| eeCellIncludeNone | 반환되는 텍스트에는 둘러싼 큰따옴표와 구분 기호가 포함되지 않습니다. |
| eeCellIncludeQuotes | 반환되는 텍스트에는 둘러싼 큰따옴표(있는 경우)가 포함되지만 구분 기호는 포함되지 않습니다. |
| eeCellIncludeQuotesAndDelimiter | 반환되는 텍스트에는 둘러싼 큰따옴표와 구분 기호(있는 경우)가 포함됩니다. |
| eeCellDontCheckDelimiter | 메서드가 각 셀에 구분 기호가 포함되어 있는지 확인하지 않도록 지정합니다. 지정하지 않으면 구분 기호가 포함된 셀이 하나라도 있을 때 메서드가 실패합니다. |

`yTop`

검색할 첫 줄의 줄 번호를 1부터 시작하는 값으로 지정합니다. 0이거나 생략하면 첫 번째 줄이 지정됩니다.

`yLines`

검색할 줄 수의 한도를 지정합니다. 0이거나 생략하면 한도가 지정되지 않습니다.

## 예시

다음 예시는 첫 번째 열을 검색하고, 각 셀의 길이를 담은 새 열을 두 번째 열로 삽입합니다. 이 매크로를 실행하기 전에 CSV 문서가 활성 상태여야 합니다. 줄 바꿈 문자(\\n, Chr(10))를 구분 기호로 사용하므로 각 셀에 줄 바꿈 문자가 포함되어 있지 않다고 가정합니다.

### \[JavaScript\]

```javascript
s1 = document.GetColumn( 1, "\n", eeCellIncludeNone );
sLines = s1.split("\n");
s2 = "";
nTotal = sLines.length;
for( y = 0; y < nTotal; y++ ) {
count = sLines[y].length;
s2 += count + "\n";
}
x = s2.length;
if( x > 0 ) s2 = s2.substr( 0, x - 1 );
document.InsertColumn( 2, s2, "\n", eeDontQuote );
```

### \[VBScript\]

```vbscript
s1 = document.GetColumn( 1, Chr(10), eeCellIncludeNone )
sLines = Split( s1, Chr(10) )
s2 = ""
For Each s In sLines
count = Len(s)
s2 = s2 & CStr( count ) & Chr(10)
Next
x = Len( s2 )
If x > 0 Then s2 = Left( s2, x - 1 )
document.InsertColumn 2, s2, Chr(10), eeDontQuote
```

## 버전

EmEditor Professional 버전 16.8 이상에서 지원됩니다.
