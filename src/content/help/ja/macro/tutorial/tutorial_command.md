# EmEditor のコマンドを実行する (チュートリアル)

コマンドの中には、対応するメソッドがないものがあります。そのようなコマンドも、ID を指定してマクロから実行できます。

```javascript
document.selection.SelectAll();
editor.ExecuteCommandByID( 4278 );   // 末尾の空白を削除
```

ID と例を調べるには、[コマンド リファレンス](../../cmd/index)でコマンドのページを開き、「マクロ」の項目を参照します。

コマンドを選択する操作を[マクロに記録](tutorial_record)してから、\[マクロ\] メニューの [\[編集\]](../../cmd/macros/macro_edit) を選択して、記録された行を確認することもできます。

## コマンドをオンまたはオフにするには

\[折り返さない\] などのコマンドには、オンとオフの状態があります。確実にオンにするには、先に状態を調べます。

```javascript
if( !( editor.QueryStatusByID( 4208 ) & eeStatusLatched ) ) {
	editor.ExecuteCommandByID( 4208 );   // 折り返さない
}
```

[`QueryStatusByID` メソッド](../editor/editor_querystatusbyid)の戻り値には、コマンドがオンの場合は `eeStatusLatched`、現在使用できる場合は `eeStatusEnabled` が含まれます。

## 別のマクロやプログラムを実行するには

```javascript
editor.ExecuteMacro( "C:\\Macros\\Trim.jsee" );
shell.Run( "notepad.exe" );
```

[`ExecuteMacro` メソッド](../editor/editor_executemacro)と [`Run` メソッド](../shell/run)を参照してください。
