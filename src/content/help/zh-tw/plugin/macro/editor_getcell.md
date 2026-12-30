# Editor\_GetCell

在指定的儲存格內檢索 Unicode 文字。您能用該內嵌函式或明確地傳送
[EE\_GET\_CELL](../message/ee_get_cell) 訊息。

```cpp
UINT_PTR Editor_GetCell( HWND hwnd, GET_CELL_INFO* pGetCellInfo, LPWSTR szString );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pGetCellInfo`

指標指向 [GET\_CELL\_INFO](../structure/get_cell_info) 結構。

`szString`

指標指向要接收文字的緩衝區。

## 返回值

無論 _pGetCellInfo->cch_ 是否為零，返回值都是一個緩衝區能接收文字的必需的大小，以字元為單位。如果 _pGetCellInfo->iColumn_ 是 -1，返回值是欄數，如果文件不是 CSV 模式，則為 0。如果行或欄不存在，返回值為 0。在快速檢視模式中，只會計算到目前為止已顯示過的欄，而無法檢索其他欄。如果緩衝區太小，文字會被截斷。在 26.5.3 和更早的版本中，如果指定了 CELL\_INCLUDE\_QUOTES 或 CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER，此時文字為空。

## 範例

以下範例會顯示 CSV 文件中第二行第三欄的儲存格文字。行和欄的編號從 0 開始。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.yLine = 1;
	gci.iColumn = 2;
	gci.cch = Editor_GetCell( hwndView, &gci, NULL );   // 緩衝區的大小
	if( gci.cch == 0 )  return;   // 儲存格不存在
	std::vector<WCHAR> buf( gci.cch );
	Editor_GetCell( hwndView, &gci, buf.data() );
	MessageBoxW( hwndView, buf.data(), L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 Version 14.7 或之後的版本。
