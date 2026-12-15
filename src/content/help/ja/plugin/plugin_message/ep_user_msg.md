# EP\_USER\_MSG

プラグインへユーザー定義メッセージを送信します。

```
EP_USER_MSG
hwnd = hwndView;
wParam = wParam;
lParam = lParam;
```

## パラメーター

`hwndView`

EmEditor ビューのウィンドウ ハンドルが格納されています。

`wParam`

第1パラメーターを指定します。このパラメーターの意味は各プラグインに依存します。

`lParam`

第2パラメーターを指定します。このパラメーターの意味は各プラグインに依存します。

## 戻り値

戻り値の意味は各プラグインに依存します。

## 解説

このメッセージは、他のプラグインが PLUGIN\_FLAG\_USER\_MSG を指定して [Editor\_ExecPlugin](../macro/editor_execplugin) インライン関数を使用した場合、またはマクロが eePluginUserMessage を指定して [`ExecutePlugin`](../../macro/editor/editor_executeplugin) メソッドを使用した場合に送られます。

## バージョン

Version 15.5 以上で利用できます。
