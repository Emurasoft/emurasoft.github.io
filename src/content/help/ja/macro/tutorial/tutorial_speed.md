# マクロを高速化する (チュートリアル)

文書を変更するたびに、EmEditor はウィンドウを描画し、\[元に戻す\] のために変更を記録するため、時間がかかります。文書を変更する回数を減らすと、マクロは速くなります。

次の表は、20,000 行の各行の先頭に「- 」を付けるのにかかった時間です。1 台のコンピューターで測定しました。

| 方法 | 時間 |
| --- | --- |
| 各行に移動して文字列を挿入する | 9.9 秒 |
| 同じ方法で、`Redraw = false` を指定する | 2.0 秒 |
| `GetLine` で各行を取得し、文字列全体を一度に書き込む | 0.09 秒 |
| `document.Text` で文字列全体を取得し、一度に書き込む | 0.02 秒 |
| 正規表現で置換する | 0.006 秒 |

## 文書を一度だけ変更するには

1. [`Replace`](../selection/selection_replace)、[`Sort`](../document/sort)、[`DeleteDuplicates`](../document/delete_duplicates)、[`BatchReplace`](../selection/batch_replace) など、すべての処理を一度に行うメソッドがないかを調べます。
2. ない場合は、新しい文字列を変数に作成し、一度に書き込みます。[各行を処理する (チュートリアル)](tutorial_lines)を参照してください。
3. CSV 文書では、`GetCell` と `SetCell` の代わりに、[`GetColumn`](../document/getcolumn) と [`SetColumn`](../document/setcolumn) を使用します。

## 何度も変更する必要がある場合

```javascript
Redraw = false;
CombineHistory = true;
for( y = document.GetLines(); y >= 1; y-- ) {
	if( document.GetLine( y ).indexOf( "TODO" ) != -1 ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.Text = "* ";
	}
}
CombineHistory = false;
Redraw = true;
```

- [`Redraw`](../window/window_redraw) を false に設定すると、ウィンドウの描画が停止します。最後に true に戻してください。
- [`CombineHistory`](../window/combine_history) を true に設定すると、すべての変更が 1 つにまとめられ、\[元に戻す\] を 1 回実行するだけで元に戻ります。
- [`DiscardUndo`](../window/discard_undo) を true に設定すると、巨大な文書で使用するメモリを節約できますが、変更を元に戻すことはできません。

このループは、最後の行から始まります。マクロで行を挿入または削除しても、それより上の行の番号は変わらないためです。
