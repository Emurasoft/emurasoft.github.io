# EP\_QUERY\_UNINSTALL

アンインストールが利用可能かどうかを調べます。

```
EP_QUERY_UNINSTALL
hwnd = hwndParent;
wParam = 0;
lParam = 0;
```

## パラメーター

`hwndParent`

プラグインの設定ダイアログ ボックスのウィンドウ ハンドルが格納されています。

## 戻り値

アンインストールが利用可能の場合は TRUE を、利用不可能の場合は FALSE を返します。

[フレームワーク](../framework/index)を使用する場合は、このメッセージが届くと、クラスの関数 `QueryUninstall` が呼び出されます。例については、[EP\_SET\_UNINSTALL](ep_set_uninstall)を参照してください。
