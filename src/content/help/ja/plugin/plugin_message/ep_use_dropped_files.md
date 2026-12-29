# EP\_USE\_DROPPED\_FILES

プラグインがドロップされたファイルを使用したいかどうかを取得します。

```
EP_USE_DROPPED_FILES
hwnd = hwndView;
wParam = 0;
lParam = 0;
```

## パラメーター

`hwndView`

EmEditor ビューのウィンドウ ハンドルが格納されています。

## 戻り値

TRUE を返すと、EmEditor はドロップされたファイルを開きません。

[フレームワーク](../framework/index)を使用する場合は、このメッセージが届くと、クラスの関数 `UseDroppedFiles` が呼び出されます。例については、[ドロップされたファイルを処理する (チュートリアル)](../tutorial/dropped_files)を参照してください。

## バージョン

Version 8.00 以上で利用できます。
