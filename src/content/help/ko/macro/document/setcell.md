# SetCell 메서드 (Document 개체)

CSV 모드에서 지정한 셀의 텍스트를 설정합니다.

### \[JavaScript\]

```javascript
document.SetCell( yLine, iColumn, str, flags );
```

### \[VBScript\]

```vbscript
document.SetCell yLine, iColumn, str, flags
```

## 매개 변수

`yLine`

설정할 텍스트의 줄 번호를 1부터 시작하는 값으로 지정합니다.

`iColumn`

설정할 텍스트의 열 인덱스를 1부터 시작하는 값으로 지정합니다.

`str`

설정할 문자열을 지정합니다.

`flags`

다음 값 중 하나를 지정합니다. 생략하면 eeAutoQuote가 지정됩니다.

|     |     |
| --- | --- |
| eeAutoQuote | 문자열에 구분 기호, 개행 문자 또는 따옴표가 포함되어 있는지 확인하고, 필요하면 해당 문자를 이스케이프 처리하고 따옴표를 추가합니다. |
| eeDontQuote | 위의 처리를 하지 않습니다. |
| eeAlwaysQuote | 항상 따옴표를 추가합니다. |

## 예시

다음 예시는 세 번째 열의 왼쪽에 빈 열을 삽입하고, 첫 번째 열과 두 번째 열을 결합하여 세 번째 열로 설정합니다. 이 매크로를 실행하기 전에 CSV 문서가 활성 상태여야 합니다.

### \[JavaScript\]

```javascript
document.InsertColumn( 3 );
nLines = document.GetLines() - 1;
for( y = 1; y <= nLines; y++ ) {
s1 = document.GetCell( y, 1, eeCellIncludeNone );
s2 = document.GetCell( y, 2, eeCellIncludeNone );
s3 = s1 + " " + s2;
document.SetCell( y, 3, s3, eeAutoQuote );
}
```

### \[VBScript\]

```vbscript
document.InsertColumn 3
nLines = document.GetLines() - 1
For y = 1 To nLines
s1 = document.GetCell( y, 1, eeCellIncludeNone )
s2 = document.GetCell( y, 2, eeCellIncludeNone )
s3 = s1 + " " + s2
document.SetCell y, 3, s3, eeAutoQuote
Next
```

## 버전

EmEditor Professional 버전 16.7 이상에서 지원됩니다.
