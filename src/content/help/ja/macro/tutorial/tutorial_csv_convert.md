# CSV 文書をほかの形式に変換する (チュートリアル)

以下のマクロは、CSV 文書のセルの内容を取得し、別の形式で新しい文書に書き込みます。実行する前に、CSV 文書を正しい CSV モードで開いてください。最初の行には、列の名前が必要です。

## HTML の表を作成するには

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

[`GetCell`](../document/getcell) に eeCellIncludeNone を指定すると、引用符を除いたセルの内容が返されます。`escapeHtml` は、HTML で特別な意味を持つ文字を変換します。

## Markdown の表を作成するには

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

## JSON を作成するには

次のマクロは、最初の行の名前を使用して、1 行ごとに 1 つのオブジェクトを書き込みます。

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

値はすべて文字列になります。列を数値として書き込むには、`parseFloat` を使用します。

## ヒント

- セルに改行コードが含まれていると、1 つのセルが複数の行になるため、これらのマクロは正しく動作しません。
- カンマからタブへの変更など、区切り文字だけを変更する場合、マクロは必要ありません。[\[CSVに変換 (複数項目)\] コマンド](../../cmd/csv/convert_to_sv)を使用してください。

## 関連項目

- [CSV を処理する (チュートリアル)](tutorial_csv)
