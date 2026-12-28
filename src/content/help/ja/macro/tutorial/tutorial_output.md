# 結果を表示する (チュートリアル)

マクロの結果は、いくつかの方法で表示できます。

| 表示する内容 | 使用するもの |
| --- | --- |
| クリックされるまで待つ短いメッセージ | [`alert`](../window/window_alert) |
| ユーザーの操作を妨げない短いメッセージ | [`status`](../window/window_status) |
| カーソルの近くに表示する説明 | [`ShowTip`](../window/show_tip) |
| 一覧やログ | [`OutputBar`](../output_bar/index) |
| 編集または保存する文字列 | [新しい文書](../editor/editor_newfile) |

次のマクロは、長い行の一覧をアウトプット バーに表示します。

```javascript
OutputBar.Clear();
OutputBar.Visible = true;
nLines = document.GetLines();
for( y = 1; y <= nLines; y++ ) {
	n = document.GetLine( y ).length;
	if( n > 80 ) {
		OutputBar.writeln( document.FullName + "(" + y + "): " + n );
	}
}
status = "完了しました。";
```

アウトプット バーで、ファイル名と行番号が含まれている行をダブル クリックすると、その場所に移動します。

次のマクロは、結果をクリップボードにコピーします。

```javascript
clipboardData.setData( "text", document.FullName );
```
