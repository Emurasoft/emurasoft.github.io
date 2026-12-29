# Begin 屬性 (Filter 物件)

指定每一行中要搜尋的部分的第一個字元。一行的第一個字元是 1。如果值為 0，則只搜尋每一行的最後幾個字元，此時 [`End`](end) 是這些字元的數目加 1。僅當 [`Column`](column) 屬性為 -1 時才會使用。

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

## 範例

### \[JavaScript\]

以下範例只顯示前 5 個字元中包含「an」的行。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "an", true );
fs.Item( 1 ).Column = -1;
fs.Item( 1 ).Begin = 1;
fs.Item( 1 ).End = 6;
document.filters = fs;
```

## 版本

支援 EmEditor Professional Version 16.0 或之後的版本。
