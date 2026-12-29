# 处理 CSV (教程)

宏可以读取和更改 [CSV 文档的单元格](../../howto/edit/edit_csv)。请先进入 CSV 模式：可以在运行宏之前选择，也可以在宏中选择。下面这一行代码选择列表中的第一个 CSV 格式，默认为 **逗号分隔**：

```javascript
editor.ExecuteCommandByID( 22528 );
```

以下示例使用这个文档：

```
Name,City,Sales
Anna,Berlin,120
Marco,Rome,80
John,London,95
```

## 读取单元格

[`GetCell` 方法](../document/getcell)的第一个参数是行，第二个参数是列。下面的宏计算第 3 列中数字的总和：

```javascript
nTotal = 0;
nLines = document.GetLines();
for( y = 2; y <= nLines; y++ ) {
	if( document.GetLine( y ) != "" ) {
		nTotal += Number( document.GetCell( y, 3, eeCellIncludeNone ) );
	}
}
alert( nTotal );
```

使用 `eeCellIncludeNone` 时，返回的单元格内容不包括引号和分隔符。

## 更改单元格

```javascript
document.SetCell( 3, 2, "Rome, Italy", eeAutoQuote );
```

使用 `eeAutoQuote` 时，如果新文本需要引号，[`SetCell` 方法](../document/setcell)会自动添加。

## 读取或添加整列

一次处理整列比逐个处理单元格更快。下面的宏在第 3 列的右侧添加一列，其内容为销售额的 10%：

```javascript
list = document.GetColumn( 3, "\n", eeCellIncludeNone ).split( "\n" );
list[0] = "Tax";
for( i = 1; i < list.length; i++ ) {
	if( list[i] != "" ) {
		list[i] = Number( list[i] ) / 10;
	}
}
document.InsertColumn( 4, list.join( "\n" ), "\n", eeAutoQuote );
```

## 排序和筛选

```javascript
document.HeadingLines = 1;
document.Sort( "3>N-", 0 );
document.Filter( "Berlin", 2, eeFindWholeString );
```

这个宏将第一行固定在顶部，按第 3 列的数字从大到小对行进行排序，并且只显示 Berlin 的行。

有关 `Join`、`SplitColumn` 和 `PivotTable` 等其他方法，请参阅 [`Document` 对象](../document/index)和 [`Editor` 对象](../editor/index)。

要将 CSV 文档转换为 HTML 表格、Markdown 表格或 JSON，请参阅[将 CSV 文档转换为其他格式 (教程)](tutorial_csv_convert)。
