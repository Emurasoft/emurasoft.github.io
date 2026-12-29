# Editor\_GetMultiSel

複数選択が利用可能な場合、指定する選択の情報を取得します。このインライン関数を使うか、または [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) メッセージを直接送ることができます。

```cpp
UINT_PTR Editor_GetMultiSel( HWND hwnd, UINT_PTR iSel, SEL_INFO* pSelInfo );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iSel`

情報を取得する選択の 0 を基底とするインデックスを指定します。選択は、文書の先頭から順に並んでいます。-1 を指定すると、選択の個数を返します。複数選択でない場合は、テキストが選択されていても個数は 0 になります。この場合は、[Editor\_GetSelStart](editor_getselstart) と [Editor\_GetSelEnd](editor_getselend) を使用してください。

`pSelInfo`

[SEL\_INFO 構造体](../structure/sel_info) へのポインターを指定します。

## 戻り値

iSel に -1 を指定した場合、選択の個数を返します。そうでなければ、指定した選択に関する情報を返したら TRUE を返します。選択が複数選択モードでない場合、またはエラーが発生すると、FALSE を返します。

## 例

次の例では、選択範囲の数と、最初の選択範囲が始まる行を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
	if( nCount == 0 )  return;   // 複数選択ではない
	SEL_INFO si = { 0 };
	si.cbSize = sizeof( si );
	Editor_GetMultiSel( hwndView, 0, &si );
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu selections. The first one begins on line %Id.", nCount, si.ptStart.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 13.00 以上で利用できます。
