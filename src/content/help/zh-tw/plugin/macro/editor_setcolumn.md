# Editor\_SetColumn

設定一欄文字。您能用該內嵌函式或明確地傳送
[EE\_SET\_COLUMN](../message/ee_set_column) 訊息。

```cpp
HRESULT Editor_SetColumn( HWND hwnd, COLUMN_STRUCT* pColumnStruct );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pColumnStruct`

指標指向 [COLUMN\_STRUCT](../structure/column_struct) 結構。

## 返回值

如果成功，返回值為零或正數值，如果失敗，返回負數值。

在快速檢視模式中，除非已啟用編輯，否則返回值為 E\_NOTIMPL。

## 範例

以下範例會在 CSV 文件的第一欄之前插入一欄行號。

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
	cs.flags = CELL_AUTO_QUOTE | SET_COLUMN_INSERT | SET_COLUMN_IGNORE_INCONSISTENT;   // 最後一行可能是空的
	Editor_SetColumn( hwndView, &cs );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 Version 16.7 或之後的版本。
