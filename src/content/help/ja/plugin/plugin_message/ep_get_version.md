# EP\_GET\_VERSION

プラグインのバージョンを取得します。

```
EP_GET_VERSION
hwnd = hwndParent;
wParam = cb;
lParam = szVersion;
```

## パラメーター

`hwndParent`

プラグインの設定ダイアログ ボックスのウィンドウ ハンドルが格納されています。

`cb`

文字列の終端ヌル文字を含むバッファーのサイズが文字数で格納されています。

`szVersion`

文字列のバッファーへのポインターが格納されています。

## 戻り値

文字列を格納するのに必要な終端ヌル文字を含むバッファーのサイズを文字数で返します。

## 解説

\_UNICODE が定義されている場合、EP\_GET\_VERSION は EP\_GET\_VERSIONW (szVersion は LPWSTR) として、それ以外の場合は EP\_GET\_VERSIONA (szVersion は LPSTR) として定義されます。EmEditor は、まず EP\_GET\_VERSIONW を送信し、プラグインがバージョンを返さない場合は EP\_GET\_VERSIONA を送信します。どちらもバージョンを返さない場合、EmEditor はプラグイン DLL のファイル バージョンを表示します。

[フレームワーク](../framework/index)を使用する場合は、このメッセージを処理する必要はありません。代わりに、クラスで `_IDS_VER` を設定します。[CETLFrame 内部で必要なメンバー変数](../member_variables/index)を参照してください。

フレームワークを使用しない例については、[フレームワークを使用せずにプラグインを作成する (チュートリアル)](../tutorial/no_framework)を参照してください。
