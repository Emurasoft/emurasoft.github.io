# 各行を処理する (チュートリアル)

マクロでは、文書の各行に同じ処理を行うことがよくあります。[`GetLines` メソッド](../document/getlines)は行数を返し、[`GetLine` メソッド](../document/getline)は指定した行の文字列を返します。最初の行は 1 です。

次のマクロは、空でない各行の先頭に番号を付けます。

```javascript
nLines = document.GetLines();
list = [];
n = 0;
for( y = 1; y <= nLines; y++ ) {
	str = document.GetLine( y );
	if( str != "" ) {
		n++;
		str = n + ". " + str;
	}
	list.push( str );
}
document.selection.SelectAll();
document.selection.Text = list.join( "\r\n" );
```

このマクロは、先に新しい文字列を配列に作成し、最後に文書全体を一度で置き換えます。1 行ずつ変更するよりも、はるかに高速です。[マクロを高速化する (チュートリアル)](tutorial_speed)を参照してください。

## 選択した行だけを処理するには

[`GetTopPointY`](../selection/selection_gettoppointy) メソッドと [`GetBottomPointY`](../selection/selection_getbottompointy) メソッドは、選択範囲の最初の行と最後の行を返します。

```javascript
yTop = document.selection.GetTopPointY( eePosLogical );
yBottom = document.selection.GetBottomPointY( eePosLogical );
nChars = 0;
for( y = yTop; y <= yBottom; y++ ) {
	nChars += document.GetLine( y ).length;
}
alert( ( yBottom - yTop + 1 ) + " 行、" + nChars + " 文字" );
```

## 1 行だけを変更するには

```javascript
y = document.selection.GetActivePointY( eePosLogical );
document.selection.SetActivePoint( eePosLogical, 1, y );
document.selection.EndOfLine( true, eeLineLogical );
document.selection.Text = document.selection.Text.toUpperCase();
```

このマクロは、カーソルのある行を改行コードを除いて選択し、英字を大文字に変換します。

## ヒント

[正規表現](../../howto/search/search_regexp)で処理できる場合は、ループの代わりに [`Replace` メソッド](../selection/selection_replace)を使用します。次の 1 行で、各行の先頭に「- 」を付けることができます。

```javascript
document.selection.Replace( "^", "- ", eeReplaceAll | eeFindReplaceRegExp );
```
