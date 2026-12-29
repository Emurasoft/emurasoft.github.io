# 将 CSV 文档转换为其他格式 (教程)

下面的宏读取 CSV 文档的单元格，并以其他格式将其写入新文档。运行这些宏之前，请以正确的 CSV 模式打开 CSV 文档。第一行必须是各列的名称。

## 生成 HTML 表格

```javascript
function escapeHtml( str ) {
	return str.replace( /&/g, "&amp;" ).replace( /</g, "&lt;" ).replace( />/g, "&gt;" );
}
rows = document.GetLines();
cols = document.GetColumns();
str = "<table>\r\n";
for( y = 1; y <= rows; y++ ) {
	if( document.GetLine( y ) == "" ) {
		continue;
	}
	tag = y == 1 ? "th" : "td";
	str += "<tr>";
	for( x = 1; x <= cols; x++ ) {
		str += "<" + tag + ">" + escapeHtml( document.GetCell( y, x, eeCellIncludeNone ) ) + "</" + tag + ">";
	}
	str += "</tr>\r\n";
}
str += "</table>\r\n";
editor.NewFile();
document.write( str );
```

使用 eeCellIncludeNone 时，[`GetCell`](../document/getcell) 返回的单元格文本不包括引号。`escapeHtml` 用于转换在 HTML 中有特殊含义的字符。

## 生成 Markdown 表格

```javascript
rows = document.GetLines();
cols = document.GetColumns();
str = "";
for( y = 1; y <= rows; y++ ) {
	if( document.GetLine( y ) == "" ) {
		continue;
	}
	str += "|";
	for( x = 1; x <= cols; x++ ) {
		str += " " + document.GetCell( y, x, eeCellIncludeNone ).replace( /\|/g, "\\|" ) + " |";
	}
	str += "\r\n";
	if( y == 1 ) {
		str += "|";
		for( x = 1; x <= cols; x++ ) {
			str += " --- |";
		}
		str += "\r\n";
	}
}
editor.NewFile();
document.write( str );
```

## 生成 JSON

下面的宏为每一行写入一个对象，并使用第一行中的名称：

```javascript
rows = document.GetLines();
cols = document.GetColumns();
list = [];
for( y = 2; y <= rows; y++ ) {
	if( document.GetLine( y ) == "" ) {
		continue;
	}
	item = {};
	for( x = 1; x <= cols; x++ ) {
		item[ document.GetCell( 1, x, eeCellIncludeNone ) ] = document.GetCell( y, x, eeCellIncludeNone );
	}
	list.push( item );
}
editor.NewFile();
document.write( JSON.stringify( list, null, 2 ) );
```

所有值都是字符串。要将某一列写成数字，请使用 `parseFloat`。

## 提示

- 如果单元格包含换行符，一个单元格就会占多行，这些宏将无法正常工作。
- 如果只需要更改分隔符，例如从逗号更改为制表符，则不需要宏。请使用[转换为 CSV (多个条目) 命令](../../cmd/csv/convert_to_sv)。

## 另请参阅

- [处理 CSV (教程)](tutorial_csv)
