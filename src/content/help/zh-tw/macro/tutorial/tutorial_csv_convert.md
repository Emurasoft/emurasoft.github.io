# 將 CSV 文件轉換為其他格式 (教學)

下列巨集會讀取 CSV 文件的儲存格，並以其他格式寫入新文件。執行之前，請以正確的 CSV 模式開啟 CSV 文件。第一行必須是欄的名稱。

## 建立 HTML 表格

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

指定 eeCellIncludeNone 時，[`GetCell`](../document/getcell) 會傳回不含引號的儲存格文字。`escapeHtml` 會轉換在 HTML 中具有特殊意義的字元。

## 建立 Markdown 表格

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

## 建立 JSON

此巨集會為每一行寫入一個物件，並使用第一行中的名稱：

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

所有值都是字串。若要將某一欄寫成數字，請使用 `parseFloat`。

## 提示

- 如果儲存格包含換行字元，一個儲存格就會占用多行，這些巨集將無法正確運作。
- 如果只要變更分隔符號，例如從逗號變更為 Tab，就不需要巨集。請使用[轉換為 CSV (多個項目) 命令](../../cmd/csv/convert_to_sv)。

## 另請參閱

- [處理 CSV (教學)](tutorial_csv)
