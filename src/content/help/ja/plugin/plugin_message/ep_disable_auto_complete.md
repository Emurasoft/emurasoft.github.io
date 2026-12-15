# EP\_DISABLE\_AUTO\_COMPLETE

括弧/引用符機能の自動完了を無効にするかどうかを尋ねます。この機能は、設定プロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) にある \[括弧/引用符の自動補完\] チェック ボックスによって定義されます。

```
EP_DISABLE_AUTO_COMPLETE
hwnd = hwndView;
wParam = 0;
lParam = 0;
```

## パラメーター

`hwndView`

EmEditor ビューのウィンドウ ハンドルが格納されています。

## 戻り値

自動完了機能が無効なら TRUE を、有効なら FALSE を返します。

## バージョン

Version 9.00 以上で利用できます。
