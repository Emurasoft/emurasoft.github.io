# GetCell 메서드 (Document 개체)

CSV 모드에서 지정한 셀의 텍스트를 검색합니다.

### \[JavaScript\]

```javascript
str = document.GetCell( yLine, iColumn, flags );
```

### \[VBScript\]

```vbscript
str = document.GetCell( yLine, iColumn, flags )
```

## 매개 변수

`yLine`

검색할 텍스트의 줄 번호를 1부터 시작하는 값으로 지정합니다.

`iColumn`

검색할 텍스트의 열 인덱스를 1부터 시작하는 값으로 지정합니다.

`flags`

다음 값 중 하나를 지정합니다. 생략하면 eeCellIncludeNone이 지정됩니다.

|     |     |
| --- | --- |
| eeCellIncludeNone | 반환되는 텍스트에는 둘러싼 큰따옴표와 구분 기호가 포함되지 않습니다. |
| eeCellIncludeQuotes | 반환되는 텍스트에는 둘러싼 큰따옴표(있는 경우)가 포함되지만 구분 기호는 포함되지 않습니다. |
| eeCellIncludeQuotesAndDelimiter | 반환되는 텍스트에는 둘러싼 큰따옴표와 구분 기호(있는 경우)가 포함됩니다. |

## 예시

### \[JavaScript\]

다음 예시는 줄 2, 열 1의 셀을 표시합니다.

```javascript
str = document.GetCell( 2, 1, eeCellIncludeNone );
alert( str );
```

## 버전

EmEditor Professional 버전 14.7 이상에서 지원됩니다.
