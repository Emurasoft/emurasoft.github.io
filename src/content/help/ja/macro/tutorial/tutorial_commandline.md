# コマンド ラインからマクロを実行する (チュートリアル) {{win}}

バッチ ファイルやタスク スケジューラから、EmEditor を起動してマクロを実行できます。

```
EmEditor.exe /sp "C:\Test\list.txt" /mf "C:\Macros\convert.jsee"
```

- `/sp` は、既に開いているウィンドウとは別に EmEditor を起動します。
- `/mf` は、マクロを指定します。マクロは、ファイルが開かれた後に実行されます。

次のマクロは、ファイルを変更して保存し、EmEditor を終了します。

```javascript
document.selection.Replace( "apple", "orange", eeReplaceAll );
document.Save( document.FullName );
editor.ExecuteCommandByID( 4119 );   // すべて閉じる
```

最後の行は、[\[すべて閉じる\] コマンド](../../cmd/file/exit_all)を実行します。この行がないと、EmEditor のウィンドウは開いたままになります。

## マクロに値を渡すには

バッチ ファイルで環境変数を設定します。

```
set NEW_NAME=orange
EmEditor.exe /sp "C:\Test\list.txt" /mf "C:\Macros\convert.jsee"
```

マクロでは、[`GetEnv` メソッド](../shell/get_env)でその値を取得します。

```javascript
strNew = shell.GetEnv( "NEW_NAME" );
document.selection.Replace( "apple", strNew, eeReplaceAll );
```

## 注意

- このようなマクロでは、`alert`、`prompt`、`confirm` を使用しないでください。マクロがクリックを待って停止します。
- バッチ ファイルに問題を知らせるには、[`Stderr` メソッド](../editor/stderr)を使用します。

すべてのオプションについては、[コマンド ラインを指定するには](../../howto/file/file_commandline)を参照してください。
