# TOOLBAR\_INFO

[Editor\_ToolbarOpen インライン関数](../macro/editor_toolbaropen) （ [EE\_TOOLBAR\_OPEN メッセージ](../message/ee_toolbar_open)） とカスタム ツール バーに関連したイベントで使用します。

```cpp
typedef struct _TOOLBAR_INFO {
	size_t cbSize;
	HWND hwndRebar;
	HWND hwndClient;
	LPCWSTR pszTitle;
	UINT nMask;
	UINT nID;
	UINT nFlags;
	UINT fStyle;
	UINT cxMinChild;
	UINT cyMinChild;
	UINT cx;
	UINT cxIdeal;
	UINT nBand;
	WORD wPlugInCmdID;
} TOOLBAR_INFO;
```

## フィールド

`cbSize`

このデータ構造体のサイズをバイト数で指定します。[EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open) メッセージを送信する前に、このフィールドに sizeof(TOOLBAR\_INFO) を設定します。

`hwndRebar`

EmEditor は、ツール バーが EE\_TOOLBAR\_OPEN メッセージ ハンドラー内で作成されたとき、リバー ウィンドウへのハンドルを保存します。

`hwndClient`

クライアントのツール バー ウィンドウへのハンドルを指定します。

`pszTitle`

ツール バーのタイトル文字列を指定します。

`nMask`

以下の値の組み合わせを指定します。

| 値 | 説明 |
| --- | --- |
| TIM\_REBAR | hwndRebar パラメーターは有効です。 |
| TIM\_CLIENT | hwndClient パラメーターは有効です。 |
| TIM\_TITLE | pszTitle パラメーターは有効です。 |
| TIM\_ID | nID パラメーターは有効です。 |
| TIM\_FLAGS | nFlags パラメーターは有効です。 |
| TIM\_STYLE | fStyle パラメーターは有効です。 |
| TIM\_MINCHILD | cxMinChild と cyMinChild パラメーターは有効です。 |
| TIM\_CX | cx パラメーターは有効です。 |
| TIM\_CXIDEAL | cxIdeal パラメーターは有効です。 |
| TIM\_BAND | nBand パラメーターは有効です。 |
| TIM\_PLUG\_IN\_CMD\_ID | wPlugInCmdID パラメーターは有効です。 |

`nID`

ツールバーを開くと、EmEditor がこのフィールドに新しいツールバーの ID を設定します。イベントでは、このフィールドはツールバーの ID です。

`nFlags`

[EE\_TOOLBAR\_OPEN](../message/ee_toolbar_open) メッセージでは使用されません。EVENT\_TOOLBAR\_CLOSED イベントでは、このフィールドはツールバーが閉じた原因を含みます。

| 値 | 説明 |
| --- | --- |
| 0 | ユーザーによって閉じられます。 |
| CLOSED\_FRAME\_WINDOW | フレーム ウィンドウが閉じられます。 |

`fStyle`

バンドのスタイルを指定するフラグです。ツール バーを非表示にするには RBBS\_HIDDEN を含めます。このパラメーターは REBARBANDINFO 構造体の fStyle パラメーターと同一です。

`cxMinChild`

子ウィンドウの最小幅をピクセル単位で指定します。このパラメーターは REBARBANDINFO 構造体の cxMinChild パラメーターと同一です。

`cyMinChild`

子ウィンドウの最小の高さをピクセル単位で指定します。このパラメーターは REBARBANDINFO 構造体の cyMinChild パラメーターと同一です。

`cx`

バンドの長さをピクセル単位で指定します。このパラメーターは REBARBANDINFO 構造体の cx パラメーターと同一です。

`cxIdeal`

バンドの理想の幅をピクセル単位で指定します。このパラメーターは REBARBANDINFO 構造体の cxIdeal パラメーターと同一です。

`nBand`

バンドを挿入する位置の 0 を基底とするインデックスを指定します。このパラメーターに -1 を指定すると、リバー コントロールは最後の位置に新しいバンドを追加します。Version 26.5.3 以前では、バンドの数以上のインデックスを指定すると、最後のバンドの前に挿入されます。

`wPlugInCmdID`

プラグインのコマンド ID を指定します。

## バージョン

Version 7.00 以上で利用できます。
