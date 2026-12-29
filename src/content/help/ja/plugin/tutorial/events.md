# イベントに応答する (チュートリアル)

EmEditor は、ユーザーがカーソルを移動した時、文書の内容を変更した時、ファイルを開いた時などに、`OnEvents` を呼び出します。 {{win}}

## 情報を常に表示する

次のプラグインは、選択した文字の数をステータス バーに表示します。同じコマンドで、オンとオフを切り替えます。

```cpp
static bool s_bOn = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bOn = !s_bOn;
	if( !s_bOn )  Editor_SetStatusW( hwndView, L"" );
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = s_bOn;
	return TRUE;
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( s_bOn && ( nEvent & ( EVENT_SEL_CHANGED | EVENT_DOC_SEL_CHANGED ) ) ){
		const UINT_PTR nLen = Editor_GetSelLength( hwndView );
		WCHAR sz[80];
		swprintf_s( sz, L"%Iu characters are selected.", nLen );
		Editor_SetStatusW( hwndView, sz );
	}
}
```

1 回の呼び出しで複数のイベントが通知される場合があります。各イベントは、`==` ではなく `&` を使用して調べてください。すべてのイベントについては、[イベント](../event/index)を参照してください。

## ファイルが保存される前に処理する

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_SAVING ){
		HEEDOC hDoc = (HEEDOC)lParam;
		WCHAR szPath[MAX_PATH] = { 0 };
		Editor_DocInfoEx( hwndView, hDoc, EI_GET_FILE_NAMEW, (LPARAM)szPath );
		WCHAR sz[MAX_PATH + 40];
		swprintf_s( sz, L"Saving %s\r\n", szPath );
		Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
	}
}
```

## 使用するイベント

| 発生する時 | イベント |
| --- | --- |
| 文書の内容が変更された時 | `EVENT_CHANGE` |
| ユーザーが文字を入力した時 | `EVENT_CHAR` |
| カーソルが移動した時 | `EVENT_CARET_MOVED` |
| ユーザーが別のタブを選択した時 | `EVENT_DOC_SEL_CHANGED` |
| ファイルを開いた時 | `EVENT_FILE_OPENED` |
| ファイルが保存される直前 | `EVENT_SAVING` |
| タブが閉じられる直前 | `EVENT_DOC_CLOSE` |
| 構成が変更された時 | `EVENT_CONFIG_CHANGED` |
| ウィンドウが作成された時、閉じられる時 | `EVENT_CREATE_FRAME`、`EVENT_CLOSE_FRAME` |
| EmEditor が何も処理していない時 | `EVENT_IDLE` |

## エディターの速度を保つ

`EVENT_CHANGE` と `EVENT_CARET_MOVED` は、ユーザーがキーを押すたびに発生します。ここでは、短い処理だけを行ってください。時間のかかる処理の場合は、フラグを設定しておき、`EVENT_IDLE` が発生した時に処理します。[カスタム バーを作成する (チュートリアル)](custom_bar)に例があります。

`EVENT_CREATE` と `EVENT_CLOSE` はフレームワーク自体が使用するため、作成したクラスには送られません。代わりに `EVENT_CREATE_FRAME` と `EVENT_CLOSE_FRAME` を使用してください。

## 関連項目

- [イベント](../event/index)
- [Editor\_GetSelLength](../macro/editor_getsellength)
- [入力された文字に応答する (チュートリアル)](typing)
- [キー操作を処理する (チュートリアル)](keys)
- [安定したプラグインを作成する (チュートリアル)](reliable)
- [イベントの順序を確認する (チュートリアル)](event_order)
- [タイマーで処理を遅らせる、繰り返す (チュートリアル)](timer)
