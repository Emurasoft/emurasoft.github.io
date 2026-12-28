# 一致する文字列を抽出、変更する (チュートリアル)

[正規表現](../../howto/search/search_regexp)に一致する文字列を集めるには、JavaScript の `match` メソッドを使用します。次のマクロは、文書内のすべてのメール アドレスの一覧を、新しい文書に作成します。

```javascript
list = document.Text.match( /[\w.+-]+@[\w-]+(\.[\w-]+)+/g );
if( list ) {
	editor.NewFile();
	document.write( list.join( "\r\n" ) );
}
else {
	alert( "見つかりませんでした。" );
}
```

## 一致した文字列を計算して変更するには

JavaScript の `replace` メソッドでは、一致した文字列ごとに関数を呼び出すことができます。この関数は、新しい文字列を返します。次のマクロは、選択範囲内のすべての数値を 2 倍にします。

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( strNumber ) {
	return parseInt( strNumber, 10 ) * 2;
} );
```

EmEditor では、マクロを使用しなくても同じことができます。[置換表現構文](../../howto/search/replacement_expression_syntax)を参照してください。

## EmEditor の正規表現を使用するには

JavaScript の正規表現は、EmEditor の正規表現とは異なります。EmEditor の正規表現を使用するには、[`Regex` オブジェクト](../regex/index)を使用します。

```javascript
re = editor.regex;
re.Pattern = "(\\w+) (\\d+)";
m = re.Find( document.GetLine( 1 ) );
if( m ) {
	alert( m.Item( 1 ).Value + " = " + m.Item( 2 ).Value );
}
```

`Item( 0 )` は一致した文字列全体、`Item( 1 )` は 1 番目の括弧に一致した文字列です。2 番目以降の括弧も同様です。

## ヒント

`document.Text` は、文書全体をメモリに読み込みます。巨大ファイルの場合は、[`Find` メソッド](../selection/selection_find)に `eeFindExtract` を指定すると、一致した文字列が新しい文書に出力されます。

```javascript
document.selection.Find( "\\d+", eeFindExtract | eeFindMatchedOnly | eeFindReplaceRegExp );
```
