# GetColumns 方法 (Document 对象)

在 CSV 模式中检索列数。如果文档不是 CSV 模式，那么该方法会返回 0。

### \[JavaScript\]

```javascript
n = document.GetColumns();
```

### \[VBScript\]

```vbscript
n = document.GetColumns()
```

## 示例

### \[JavaScript\]

下面的示例显示第 2 行的所有单元格。

```javascript
str = "";
nColumns = document.GetColumns();
for( i = 1; i <= nColumns; i++ ) {
	str += document.GetCell( 2, i, eeCellIncludeNone ) + "\r\n";
}
alert( str );
```

## 版本

支持 EmEditor Professional 14.7 或之后的版本。
