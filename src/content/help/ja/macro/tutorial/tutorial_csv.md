# CSV を処理する (チュートリアル)

マクロでは、[CSV 文書のセル](../../howto/edit/edit_csv)の内容を取得したり、変更したりできます。そのためには、文書を CSV モードにしておく必要があります。マクロを実行する前に CSV モードを選択するか、マクロの中で選択します。次の行は、一覧の最初の CSV フォーマットを選択します。既定では \[カンマ区切り\] です。

```javascript
editor.ExecuteCommandByID( 22528 );
```

以下の例では、次の文書を使用します。

```
Name,City,Sales
Anna,Berlin,120
Marco,Rome,80
John,London,95
```

## セルの内容を取得するには

[`GetCell` メソッド](../document/getcell)には、行、列の順に指定します。次のマクロは、3 列目の数値を合計します。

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

`eeCellIncludeNone` を指定すると、引用符と区切り文字を除いたセルの内容が返されます。

## セルを変更するには

```javascript
document.SetCell( 3, 2, "Rome, Italy", eeAutoQuote );
```

`eeAutoQuote` を指定すると、新しい文字列に引用符が必要な場合に、[`SetCell` メソッド](../document/setcell)が引用符を追加します。

## 列全体を取得または追加するには

1 つずつセルを処理するよりも、列全体を一度に処理する方が高速です。次のマクロは、3 列目の右に、売上の 10% を計算した列を追加します。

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

## 並べ替えとフィルターを使用するには

```javascript
document.HeadingLines = 1;
document.Sort( "3>N-", 0 );
document.Filter( "Berlin", 2, eeFindWholeString );
```

このマクロは、最初の行を一番上に固定し、3 列目の数値の大きい順に行を並べ替えて、Berlin の行だけを表示します。

`Join`、`SplitColumn`、`PivotTable` など、そのほかのメソッドについては、[`Document` オブジェクト](../document/index)と [`Editor` オブジェクト](../editor/index)を参照してください。

CSV 文書から HTML の表、Markdown の表、または JSON を作成するには、[CSV 文書をほかの形式に変換する (チュートリアル)](tutorial_csv_convert)を参照してください。
