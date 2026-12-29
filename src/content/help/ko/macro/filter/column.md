# Column 속성 (Filter 개체)

검색할 위치를 지정합니다. CSV 열을 검색하려면 열 번호를, 줄 전체를 검색하려면 0을, [`Begin`](begin) 속성과 [`End`](end) 속성 사이의 부분을 검색하려면 -1을 지정합니다.

### \[JavaScript\]

```javascript
n = item.Column;
item.Column = n;
```

### \[VBScript\]

```vbscript
n = item.Column
item.Column = n
```

## 예시

### \[JavaScript\]

다음 예시는 CSV 문서에서 열 2에 "Rome"이 포함된 줄만 표시합니다.

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "Rome", true );
fs.Item( 1 ).Column = 2;
document.filters = fs;
```

## 버전

EmEditor Professional 버전 16.0 이상에서 지원됩니다.
