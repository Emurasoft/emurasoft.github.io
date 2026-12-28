# close メソッド (Window オブジェクト)

[\[閉じる\] コマンド](../../cmd/file/app_exit)を実行します。

### \[JavaScript\]

```javascript
close();
```

### \[VBScript\]

```vbscript
close
```

## 解説

このメソッドは、現在の文書を閉じます。最後の文書の場合にウィンドウも閉じるかどうかは、[\[ウィンドウ\] ページ](../../dlg/customize/window/index)の \[最後の文書を閉じる時ウィンドウを閉じない\] の設定によって決まります。

すべての文書と EmEditor を閉じるには、`editor.ExecuteCommandByID( 4119 );` で [\[すべて閉じる\] コマンド](../../cmd/file/exit_all)を実行します。

Window オブジェクトが EmEditor のウィンドウでない場合は、エラーが発生します。

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
