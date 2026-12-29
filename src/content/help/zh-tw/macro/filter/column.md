# Column 屬性 (Filter 物件)

指定要搜尋的位置：CSV 的欄號、表示整行的 0，或表示 [`Begin`](begin) 和 [`End`](end) 屬性之間部分的 -1。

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

## 範例

### \[JavaScript\]

以下範例只顯示 CSV 文件中第 2 欄包含「Rome」的行。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "Rome", true );
fs.Item( 1 ).Column = 2;
document.filters = fs;
```

## 版本

支援 EmEditor Professional Version 16.0 或之後的版本。
