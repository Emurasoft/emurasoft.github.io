# Editor\_GetCell

指定するセルのUnicodeテキストを取得します。このインライン関数を使うか、または [EE\_GET\_CELL](../message/ee_get_cell) メッセージを直接送ることができます。

```cpp
UINT_PTR Editor_GetCell( HWND hwnd, GET_CELL_INFO* pGetCellInfo, LPWSTR szString );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pGetCellInfo`

[GET\_CELL\_INFO 構造体](../structure/get_cell_info) へのポインターを指定します。

`szString`

テキストを取得するバッファーへのポインターを指定します。

## 戻り値

_pGetCellInfo->cch_ が 0 かどうかにかかわらず、テキストを取得するバッファーに必要なサイズを文字単位で返します。 _pGetCellInfo->iColumn_
に -1 を指定した場合、列の数を返します。文書が CSV モードでない場合は 0 を返します。行または列が存在しない場合も 0 を返します。高速ビュー モードでは、それまでに表示された列のみが数えられ、それ以外の列は取得できません。バッファーが小さすぎる場合、テキストは途中で切り捨てられます。Version 26.5.3 以前では、CELL\_INCLUDE\_QUOTES または CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER を指定すると、この場合のテキストは空になります。

## 例

次の例では、CSV 文書の 2 行目、3 列目のセルの文字列を表示します。行と列の番号は 0 から始まります。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.yLine = 1;
	gci.iColumn = 2;
	gci.cch = Editor_GetCell( hwndView, &gci, NULL );   // バッファーのサイズ
	if( gci.cch == 0 )  return;   // セルが存在しない
	std::vector<WCHAR> buf( gci.cch );
	Editor_GetCell( hwndView, &gci, buf.data() );
	MessageBoxW( hwndView, buf.data(), L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 14.7 以上で利用できます。
