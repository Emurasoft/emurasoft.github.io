# EP\_GET\_NAME

プラグインの名前を取得します。

```
EP_GET_NAME
hwnd = hwndParent;
wParam = cb;
lParam = szName;
```

## パラメーター

`hwndParent`

プラグインの設定ダイアログ ボックスのウィンドウ ハンドルが格納されています。

`cb`

文字列の終端ヌル文字を含むバッファーのサイズが文字数で格納されています。

`szName`

文字列のバッファーへのポインターが格納されています。

## 戻り値

文字列を格納するのに必要な終端ヌル文字を含むバッファーのサイズを文字数で返します。

## 解説

\_UNICODE が定義されている場合、EP\_GET\_NAME は EP\_GET\_NAMEW (szName は LPWSTR) として、それ以外の場合は EP\_GET\_NAMEA (szName は LPSTR) として定義されます。EmEditor は、まず EP\_GET\_NAMEW を送信し、プラグインが名前を返さない場合は EP\_GET\_NAMEA を送信します。

[フレームワーク](../framework/index)を使用する場合は、このメッセージを処理する必要はありません。代わりに、クラスで `_IDS_NAME` を設定します。[CETLFrame 内部で必要なメンバー変数](../member_variables/index)を参照してください。

フレームワークを使用しない例については、[フレームワークを使用せずにプラグインを作成する (チュートリアル)](../tutorial/no_framework)を参照してください。
