# 複数の選択範囲を処理する (チュートリアル)

EmEditor では、同時に[複数の範囲を選択](../../howto/edit/edit_multiple)できます。マクロでは、複数の選択範囲を作成したり、その文字列を取得したり、すべてを一度に変更したりできます。

次のマクロは、大文字で始まる単語をすべて選択し、大文字に変換します。

```javascript
document.selection.Find( "\\b[A-Z]\\w+", eeFindSelectAll | eeFindReplaceRegExp | eeFindReplaceCase );
document.selection.ChangeCase( eeCaseUpperCase );
```

[`Count` プロパティ](../selection/selection_count)は、選択範囲の数を返します。通常の選択範囲だけの場合は 0 です。選択範囲が 2 つ以上ある場合、[`Text` プロパティ](../selection/selection_text)は、すべての選択範囲の文字列を 1 行に 1 つずつ返します。

```javascript
if( document.selection.Count > 1 ) {
	list = document.selection.Text.split( "\r\n" );
	alert( list[0] );
}
```

## 箱型選択

次のマクロは、最初の 4 行の 1 桁目から 3 桁目までを選択し、削除します。

```javascript
document.selection.SetActivePoint( eePosLogical, 1, 1 );
document.selection.Mode = eeModeBox;
document.selection.SetActivePoint( eePosLogical, 4, 4, true );
document.selection.Delete();
```

[`Mode` プロパティ](../selection/selection_mode)は、選択の種類を変更します。[文書の一部を選択するには](../../howto/edit/edit_select)も参照してください。
