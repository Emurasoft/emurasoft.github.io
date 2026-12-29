# Editor\_DocInfoEx

檢索或設定用於 EmEditor 的資訊參數之一的值。您能直接用該內嵌函式或明確地傳送
[EE\_INFO\_EX 訊息](../message/ee_info_ex)。

```cpp
LRESULT Editor_DocInfoEx( HWND hwnd, HEEDOC hDoc, UINT nCmd, LPARAM lParam );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nCmd`

指定要檢索或設定的參數。命令條目請參考 [EE\_INFO](../message/ee_info) 訊息。

`hDoc`

指定目標文件的控制代碼。如果指定 NULL，則目前使用中的文件將成為目標。根據 nCmd，也有可能不使用此參數。文件必須仍在框架視窗中開啟。

`lParam`

取決於指定的參數。

## 返回值

取決於指定的參數。

## 範例

以下範例會顯示所有開啟的文件的路徑。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		WCHAR szPath[MAX_PATH] = { 0 };
		Editor_DocInfoEx( hwndView, hDoc, EI_GET_FILE_NAMEW, (LPARAM)szPath );
		str += szPath;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional v21.8 或之後的版本。
