# EP\_PRE\_TRANSLATE\_MSG

Windows メッセージを変換する前に呼び出されます。

```
EP_PRE_TRANSLATE_MSG
hwnd = hwndView;
wParam = 0;
lParam = (LPARAM) (MSG*) pMsg;
```

## パラメーター

`hwndView`

EmEditor ビューのウィンドウ ハンドルが格納されています。

`pMsg`

変換前の Windows メッセージへのポインターが格納されています。

## 戻り値

プラグインでメッセージを処理した場合は TRUE を返します。TRUE を返すと、メッセージの変換やディスパッチは行われず、残りのプラグインにも送られません。FALSE を返すと、メッセージの処理が継続されます。

## バージョン

Version 6.00 以上で利用できます。
