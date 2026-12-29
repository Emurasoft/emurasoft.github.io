# Editor\_IsCharHalfOrFull

指定する (1) UTF-16 で表現された、または (2) スカラー値で表現された文字が半角か全角かを調べます。(3) また、指定した文字列の幅の合計を数えることもできます。このインライン関数を使うか、または
[EE\_IS\_CHAR\_HALF\_OR\_FULL メッセージ](../message/ee_is_char_half_or_full) を直接送ることができます。

```cpp
(1) int Editor_IsCharHalfOrFull( HWND hwnd, WCHAR ch );
(2) int Editor_IsCharHalfOrFull( HWND hwnd, UINT nScalar );
(3) INT_PTR Editor_IsCharHalfOrFull( HWND hwnd, LPCWSTR pStr, INT_PTR cchStr );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`ch`

(1) 調べたい文字を UTF-16 の値で指定します。

`nScalar`

(2) 調べたい文字をスカラー値で指定します。

`pStr`

(3) 調べたい文字列を UTF-16 で指定します。タブは 1 と数えます。

`cchStr`

(3) 調べたい文字列の長さを UTF-16 の文字単位で指定します。

## 戻り値

(1) 全角の場合、または上位または下位サロゲート文字の場合は 2、半角の場合は 1、位置を移動しない文字の場合は 0 を返します。

(2) 全角の場合は 2、半角の場合は 1、位置を移動しない文字の場合は 0 を返します。

(3) 指定した文字列の幅の合計を返します。

## 例

次の例では、カーソル位置の文字の幅を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = pt.y;
	gli.cch = Editor_GetLineW( hwndView, &gli, NULL );
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwndView, &gli, buf.data() );
	if( (UINT_PTR)pt.x + 1 >= gli.cch )  return;   // 行末、またはその後ろ (仮想空間)

	WCHAR sz[80];
	swprintf_s( sz, L"The width is %d.", Editor_IsCharHalfOrFull( hwndView, buf[pt.x] ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
