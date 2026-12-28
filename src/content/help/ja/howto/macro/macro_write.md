# マクロを書くには

必要な操作を[記録](macro_record)できない場合は、マクロを自分で書くことができます。マクロは、JavaScript で書かれた小さなプログラムです。 {{pro}}

1. 新しい文書を作成し、次の行を入力します。

   ```javascript
   document.selection.Text = "Hello!";
   ```

2. `Hello.jsee` のように、拡張子を `.jsee` にしてファイルを保存します。
3. \[マクロ\] メニューの [\[これを選択\]](../../cmd/macros/macro_select_this) を選択します。
4. 別の文書に切り替え、\[マクロ\] メニューの [\[実行\]](../../cmd/macros/quick_macro_run) を選択します。

マクロが、カーソル位置に「Hello!」と入力します。

## 例

次のマクロは、選択した文字列をタグで囲みます。

```javascript
document.selection.Text = "<b>" + document.selection.Text + "</b>";
```

次のマクロは、すべての「cat」を「dog」に置換した後、連続する空白を 1 つにします。

```javascript
document.selection.Replace( "cat", "dog", eeFindReplaceCase | eeReplaceAll );
document.selection.Replace( " +", " ", eeFindReplaceRegExp | eeReplaceAll );
```

次のマクロは、空行以外の各行の先頭にハイフンを追加します。

```javascript
nLines = document.GetLines();
for( y = 1; y <= nLines; y++ ) {
	if( document.GetLine( y ) != "" ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.Text = "- ";
	}
}
```

## マクロの書き方を学ぶには

- マクロを記録し、\[マクロ\] メニューの [\[編集\]](../../cmd/macros/macro_edit) を選択すると、マクロがどのように書かれているかを確認できます。
- このヘルプの各[コマンド](../../cmd/index)のページには、マクロからそのコマンドを実行する方法が記載されています。
- [チュートリアル](../../macro/tutorial/index)と[マクロ リファレンス](../../macro/index)を参照してください。

## マクロにエラーがある場合は

エラーのある行の番号が表示されます。その行を修正し、マクロを保存してから、もう一度実行します。

## 関連項目

- [マクロ ファイルを実行するには](macro_run)
- [Mac のマクロ](../mac/mac_macros)
