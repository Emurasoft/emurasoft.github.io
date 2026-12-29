# Editor\_SetCell

在指定的儲存格中設定文字。您能用該內嵌函式或明確地傳送
[EE\_SET\_CELL](../message/ee_set_cell) 訊息。

```cpp
HRESULT Editor_SetCell( HWND hwnd, GET_CELL_INFO* pCellInfo, LPCWSTR szString );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pCellInfo`

指標指向 [GET\_CELL\_INFO](../structure/get_cell_info) 結構。

`szString`

指定要設定的字串。

## 返回值

如果成功，返回值為零或正數值，如果失敗，返回負數值。

在快速檢視模式中，除非已啟用編輯，否則返回值為 E\_NOTIMPL。

## 範例

以下範例會將目前的日期寫入第二行的第一個儲存格。必要時，EmEditor 會加上引號。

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

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 Version 16.7 或之後的版本。
