# Editor\_SetColumn

CSV モードで指定する列に文字列を設定または挿入します。このインライン関数を使うか、または [EE\_SET\_COLUMN](../message/ee_set_column) メッセージを直接送ることができます。

```cpp
HRESULT Editor_SetColumn( HWND hwnd, COLUMN_STRUCT* pColumnStruct );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pColumnStruct`

[COLUMN\_STRUCT 構造体](../structure/column_struct) へのポインターを指定します。

## 戻り値

成功すると 0 または正の値を返します。失敗すると負の値を返します。

高速ビュー モードでは、編集が有効でない限り E\_NOTIMPL を返します。

## 例

次の例では、CSV 文書の最初の列の前に、行番号の列を挿入します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	std::wstring str;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		if( y > 0 )  str += L"\n";
		str += ( y == 0 ) ? std::wstring( L"No" ) : std::to_wstring( y );
	}
	COLUMN_STRUCT cs = { 0 };
	cs.cbSize = sizeof( cs );
	cs.iColumn = 0;
	cs.yLineTop = 0;
	cs.yLines = nLines;
	cs.pBuf = &str[0];
	cs.cchBuf = str.size() + 1;
	cs.pszDelimiter = L"\n";
	cs.flags = CELL_AUTO_QUOTE | SET_COLUMN_INSERT | SET_COLUMN_IGNORE_INCONSISTENT;   // 最後の行が空の場合があるため
	Editor_SetColumn( hwndView, &cs );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 16.7 以上で利用できます。
