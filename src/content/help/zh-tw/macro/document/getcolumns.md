# GetColumns 方法 (Document 物件)

在 CSV 模式中檢索欄數。如果文件不是 CSV 模式，那麼該方法會返回 0。

### \[JavaScript\]

```javascript
n = document.GetColumns();
```

### \[VBScript\]

```vbscript
n = document.GetColumns()
```

## 範例

### \[JavaScript\]

以下範例會顯示第 2 行的所有儲存格。

```javascript
str = "";
nColumns = document.GetColumns();
for( i = 1; i <= nColumns; i++ ) {
	str += document.GetCell( 2, i, eeCellIncludeNone ) + "\r\n";
}
alert( str );
```

## 版本

支援 EmEditor Professional 14.7 或之後的版本。
