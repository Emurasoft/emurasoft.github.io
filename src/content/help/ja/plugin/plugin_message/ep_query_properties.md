# EP\_QUERY\_PROPERTIES

プロパティが利用可能かどうかを調べます。

```
EP_QUERY_PROPERTIES
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## パラメーター

`hwndParent`

プラグインの設定ダイアログ ボックスのウィンドウ ハンドル、またはメニューからプロパティを開いた場合は EmEditor ビューのウィンドウ ハンドルが格納されています。

## 戻り値

プロパティが利用可能の場合は TRUE を、利用不可能の場合は FALSE を返します。

[フレームワーク](../framework/index)を使用する場合は、このメッセージが届くと、クラスの関数 `QueryProperties` が呼び出されます。例については、[プロパティのダイアログ ボックスを作成する (チュートリアル)](../tutorial/dialog)を参照してください。
