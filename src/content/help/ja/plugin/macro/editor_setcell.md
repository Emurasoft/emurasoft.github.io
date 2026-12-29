# Editor\_SetCell

CSV モードで指定するセルに文字列を設定します。このインライン関数を使うか、または [EE\_SET\_CELL](../message/ee_set_cell) メッセージを直接送ることができます。

```cpp
HRESULT Editor_SetCell( HWND hwnd, GET_CELL_INFO* pCellInfo, LPCWSTR szString );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pCellInfo`

[GET\_CELL\_INFO 構造体](../structure/get_cell_info) へのポインターを指定します。

`szString`

設定する文字列を指定します。

## 戻り値

成功すると 0 または正の値を返します。失敗すると負の値を返します。

高速ビュー モードでは、編集が有効でない限り E\_NOTIMPL を返します。

## 例

次の例では、2 行目の最初のセルに今日の日付を書き込みます。必要な場合は、EmEditor が引用符を付けます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szDate[80];
	GetDateFormatEx( LOCALE_NAME_USER_DEFAULT, 0, NULL, L"yyyy-MM-dd", szDate, _countof( szDate ), NULL );
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_AUTO_QUOTE;
	gci.yLine = 1;
	gci.iColumn = 0;
	Editor_SetCell( hwndView, &gci, szDate );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 16.7 以上で利用できます。
