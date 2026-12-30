# Editor\_GetColumn

CSV モードで指定する列の文字列を取得します。このインライン関数を使うか、または [EE\_GET\_COLUMN](../message/ee_get_column) メッセージを直接送ることができます。

```cpp
HRESULT Editor_GetColumn( HWND hwnd, COLUMN_STRUCT* pColumnStruct );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pColumnStruct`

[COLUMN\_STRUCT](../structure/column_struct) 構造体へのポインターを指定します。

## 戻り値

成功すると、テキストを取得するのに必要なバッファーのサイズを終端 Null 文字を含めて文字単位で返します。失敗すると負の値になります。戻り値は、テキストを取得するのに必要な正確な値より大きくなることがあります。高速ビュー モードでは、それまでに表示された列のみを取得できます。また、テキストが 67,108,864 文字より長い場合も失敗します。Version 26.5.3 以前では、それ以外の列に対して、エラーではなく空の文字列が返されます。

## 例

次の例では、CSV 文書の最初の列のセルを表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	COLUMN_STRUCT cs = { 0 };
	cs.cbSize = sizeof( cs );
	cs.iColumn = 0;   // 最初の列
	cs.pszDelimiter = L"\n";
	cs.flags = CELL_INCLUDE_NONE | USE_HGLOBAL;
	if( FAILED( Editor_GetColumn( hwndView, &cs ) ) || cs.hGlobalData == NULL )  return;

	LPCWSTR pszText = (LPCWSTR)GlobalLock( cs.hGlobalData );
	if( pszText != NULL ){
		MessageBoxW( hwndView, pszText, L"My Plug-in", MB_OK );
		GlobalUnlock( cs.hGlobalData );
	}
	GlobalFree( cs.hGlobalData );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 16.8 以上で利用できます。
