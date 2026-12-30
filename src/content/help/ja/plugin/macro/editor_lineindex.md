# Editor\_LineIndex

指定した行の最初の文字のシリアル位置を返します。シリアル位置は、テキスト全体の先頭からの文字の位置で、0 を基底とします。このインライン関数を使うか、または [EE\_LINE\_INDEX メッセージ](../message/ee_line_index) を直接送ることができます。

```cpp
UINT_PTR Editor_LineIndex( HWND hwnd, BOOL bLogical, UINT_PTR yLine );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`bLogical`

論理座標を指定する場合は TRUE を、表示座標を指定する場合は FALSE を指定します。

`yLine`

0 を基底とする行番号を指定します。このパラメーターに (UINT)(-1) を指定すると、現在行 (カーソル位置の行) の番号を指定することになります。-1 を指定した場合、`bLogical` に関係なく、カーソルを含む論理行が使用されます。

## 戻り値

シリアル位置を返します。Version 26.5.3 以前では、高速ビュー モードの場合、表示座標でもフィルターで隠された行が数えられます。

## 例

次の例では、カーソルの位置を、文書の先頭からの文字数で表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	const UINT_PTR nLineStart = Editor_LineIndex( hwndView, TRUE, pt.y );

	WCHAR sz[80];
	swprintf_s( sz, L"The line begins at %Iu, and the cursor is at %Iu.", nLineStart, nLineStart + pt.x );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
