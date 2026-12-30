# Editor\_GetColumn

在 CSV 模式中取得一欄文字。您能用該內嵌函式或明確地傳送 [EE\_GET\_COLUMN](../message/ee_get_column) 訊息。

```cpp
HRESULT Editor_GetColumn( HWND hwnd, COLUMN_STRUCT* pColumnStruct );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pColumnStruct`

指標指向 [COLUMN\_STRUCT](../structure/column_struct) 結構。

## 返回值

如果成功，返回值是檢索文字所需的緩衝區大小 (字元數，包括終止 NULL)；如果失敗，返回值是負值。返回值可以大於檢索文字的確切大小。在快速檢視模式中，只能檢索到目前為止已顯示過的欄；如果文字超過 67,108,864 個字元，訊息也會失敗。在 26.5.3 和更早的版本中，對於其他欄，傳回的是空字串，而不是錯誤。

## 範例

以下範例會顯示 CSV 文件第一欄的儲存格。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	COLUMN_STRUCT cs = { 0 };
	cs.cbSize = sizeof( cs );
	cs.iColumn = 0;   // 第一欄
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

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 Version 16.8 或之後的版本。
