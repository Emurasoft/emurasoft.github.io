# マクロのツール バー ボタンを作成する (チュートリアル)

[マクロ ツール バー](../../cmd/view/show_macros_bar)には、\[マイ マクロ\] の各マクロのボタンが表示されます。 マクロの先頭に数行を書くと、ボタンの外観を指定できます。

```javascript
#title = "空白を削除"
#tooltip = "行末の空白を削除します"
#icon = "trim.ico"
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
```

- [`#title`](../directive/title) は、ボタンに表示する文字列です。空の文字列を指定すると、アイコンだけが表示されます。
- [`#tooltip`](../directive/tooltip) は、マウス ポインターをボタンに置いた時に表示される文字列です。
- [`#icon`](../directive/icon) は、マクロと同じフォルダーにあるアイコンのファイルです。

これらの行は、マクロの最初に書く必要があります。これらの行より上にコメントを書かないでください。

## ボタンを表示するには

1. マクロを [\[マイ マクロ\]](../../dlg/macro_customize/my_macros/index) に追加します。
2. マクロ ツール バーを表示します。[ツール バーの表示を変更するには](../../howto/view/view_toolbar)を参照してください。

## マクロがオンの状態であることを示すには

コマンドのオンとオフを切り替えるマクロでは、ボタンにコマンドの状態を表示できます。[`#status`](../directive/status) の後に、コマンドの ID を書きます。

```javascript
#status = 3979
#title = "自動コピー"
editor.ExecuteCommandByID( 3979 );
```
