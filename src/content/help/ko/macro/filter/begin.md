# Begin 속성 (Filter 개체)

각 줄에서 검색할 부분의 첫 번째 문자를 지정합니다. 줄의 첫 번째 문자는 1입니다. 값이 0이면 각 줄의 마지막 몇 글자만 검색하며, [`End`](end)에는 그 글자 수에 1을 더한 값을 지정합니다. [`Column`](column) 속성이 -1일 때만 사용됩니다.

### \[JavaScript\]

```javascript
n = item.Begin;
item.Begin = n;
```

### \[VBScript\]

```vbscript
n = item.Begin
item.Begin = n
```

## 예시

### \[JavaScript\]

다음 예시는 처음 5글자에 "an"이 포함된 줄만 표시합니다.

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "an", true );
fs.Item( 1 ).Column = -1;
fs.Item( 1 ).Begin = 1;
fs.Item( 1 ).End = 6;
document.filters = fs;
```

## 버전

EmEditor Professional 버전 16.0 이상에서 지원됩니다.
