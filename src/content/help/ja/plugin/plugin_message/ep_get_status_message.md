# EP\_GET\_STATUS\_MESSAGE

ステータス バーのテキストとツール バーのツール チップ用テキストを \\n で結合した文字列を取得します。

```
EP_GET_STATUS_MESSAGE
hwnd = hwndParent;
wParam = cch;
lParam = (LPARAM) (LPWSTR) szText;
```

## パラメーター

`hwndParent`

EmEditor ビューのウィンドウ ハンドルが格納されています。この値は NULL の場合もあります。

`cch`

文字列の終端ヌル文字を含むバッファーのサイズが文字数で格納されています。

`szText`

文字列のバッファーへのポインターが格納されています。

## 戻り値

文字列を格納するのに必要な終端ヌル文字を含むバッファーのサイズを文字数で返します。

## 解説

[GetStatusMessageID](../exports/index) エクスポート関数が 0 を返した場合に、EmEditor はこのメッセージを送信します。

[フレームワーク](../framework/index)を使用する場合は、このメッセージを処理する必要はありません。代わりに、クラスで `_IDS_STATUS` を設定します。[CETLFrame 内部で必要なメンバー変数](../member_variables/index)を参照してください。

フレームワークを使用しない例については、[フレームワークを使用せずにプラグインを作成する (チュートリアル)](../tutorial/no_framework)を参照してください。
