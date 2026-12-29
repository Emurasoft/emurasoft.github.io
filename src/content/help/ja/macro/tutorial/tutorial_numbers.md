# 数値を処理する (チュートリアル)

## 文字列と数値

文書から取得した内容は、数字だけの場合でも、常に文字列です。`+` は文字列を連結するため、`"10" + 5` は `"105"` になります。先に、文字列を数値に変換してください。

```javascript
str = "10";
alert( parseInt( str, 10 ) + 5 );
```

小数点を含む数値には、`parseFloat` を使用します。文字列が数値でない場合、結果は `NaN` になります。これを調べるには、`isNaN` を使用します。

## 番号を挿入するには

次のマクロは、最初の 10 行の行頭に、1 から 10 までの番号を付けます。

```javascript
document.selection.StartOfDocument();
document.Numbering( "1. ", "1", 10 );
```

2 番目の値は、1 行ごとに増やす数です。ほかのオプションについては、[`Numbering` メソッド](../document/numbering)を参照してください。

## すべての数値を変更するには

次のマクロは、選択した文字列に含まれる数値を変更します。関数は、数値を 1 つずつ受け取り、新しい文字列を返します。最初の 3 つのマクロは整数用です。小数点より後の数字も、別の数値として変更されます。

各数値に 1 を加えるには、次のように書きます。

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( n ) {
	return parseInt( n, 10 ) + 1;
} );
```

007 のように、各数値を 3 桁以上にそろえるには、次のように書きます。

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( n ) {
	while( n.length < 3 ) {
		n = "0" + n;
	}
	return n;
} );
```

1,234,567 のように、3 桁ごとにカンマを入れるには、次のように書きます。

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+/g, function( n ) {
	return n.replace( /(\d)(?=(\d{3})+$)/g, "$1," );
} );
```

価格などの数値を小数点以下 2 桁に丸めるには、次のように書きます。

```javascript
str = document.selection.Text;
document.selection.Text = str.replace( /\d+\.\d+/g, function( n ) {
	return parseFloat( n ).toFixed( 2 );
} );
```

## 10 進数と 16 進数を変換するには

```javascript
alert( ( 255 ).toString( 16 ) );
alert( parseInt( "ff", 16 ) );
```

## 最大の数値を調べるには

```javascript
list = document.Text.match( /\d+/g );
if( list ) {
	max = 0;
	for( i = 0; i < list.length; i++ ) {
		max = Math.max( max, parseInt( list[i], 10 ) );
	}
	alert( max );
}
```

## ランダムな数値を挿入するには

次のマクロは、1 から 100 までのいずれかの数値を挿入します。

```javascript
document.write( Math.floor( Math.random() * 100 ) + 1 );
```

## 関連項目

- [一致する文字列を抽出、変更する (チュートリアル)](tutorial_matches)
- [置換表現構文](../../howto/search/replacement_expression_syntax)
