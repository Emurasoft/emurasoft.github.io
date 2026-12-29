# エラーを調べて対処する (チュートリアル)

## マクロがエラーで停止した場合

エラーの原因、行、ファイルを示すメッセージが表示されます。\[編集\] をクリックすると、マクロが開き、その行が表示されます。

| メッセージ | よくある原因 |
| --- | --- |
| 「オブジェクトでサポートされていないプロパティまたはメソッドです。」 | 名前が間違っているか、JScript にない新しい JavaScript のメソッドを使用しています。 |
| 「構文エラーです。」または「';' がありません。」 | 括弧や引用符が足りないか、`#language = "V8"` を書かずに `let` や `=>` を使用しています。 |
| 「Unexpected token」、「Unexpected end of input」または「missing ) after argument list」 (V8) | 括弧、波括弧、引用符が足りないか、多すぎます。 |
| 「'...' は宣言されていません。」または「... is not defined」 | 値が設定されていない変数を使用しています。大文字と小文字は区別されます。 |

Version 26.5.3 以前では、V8 のマクロは、構文に間違いがあると、メッセージを表示せずに終了します。[JScript と V8 (特長)](../features/engines)を参照してください。

## エラーの後も続行するには

`try` と `catch` を使用すると、エラーが発生してもマクロは停止しません。

```javascript
try {
	str = document.GetCell( 1, 1, eeCellIncludeNone );
	alert( str );
}
catch( e ) {
	alert( "エラー: " + e.message );
}
```

この例では、文書が CSV モードでない場合にエラーが発生します。

## エラーを防ぐには

処理を始める前に、状態を確認します。

```javascript
if( document.ReadOnly ) {
	alert( "この文書は書き換え禁止です。" );
	Quit();
}
```

[`Quit` メソッド](../window/quit)は、マクロを終了します。

## マクロの動作を確認するには

値をアウトプット バーに出力します。

```javascript
OutputBar.Visible = true;
OutputBar.writeln( "行数: " + document.GetLines() );
```

## マクロが終了しない場合

\[マクロ\] メニューの [\[停止\]](../../cmd/macros/macro_stop) を選択します。原因の多くは、終わらないループです。ループを終了する条件の値が、ループの中で変わることを確認してください。
