# EP\_SET\_PROPERTIES

プロパティの表示を指示します。

```
EP_SET_PROPERTIES
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## パラメーター

`hwndParent`

プラグインの設定ダイアログ ボックスのウィンドウ ハンドル、またはメニューからプロパティを開いた場合は EmEditor ビューのウィンドウ ハンドルが格納されています。

## 戻り値

プロパティを表示した場合は TRUE を、表示しなかった場合は FALSE を返します。

[フレームワーク](../framework/index)を使用する場合は、このメッセージが届くと、クラスの関数 `SetProperties` が呼び出されます。例については、[プロパティのダイアログ ボックスを作成する (チュートリアル)](../tutorial/dialog)を参照してください。
