# Editor\_DocInfo

檢索或設定用於 EmEditor 的資訊參數之一的值。您能直接用該內嵌函式或明確地傳送
[EE\_INFO](../message/ee_info) 訊息。

```cpp
LRESULT Editor_DocInfo( HWND hwnd, int iDoc, WPARAM nCmd, LPARAM lParam );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nCmd`

指定要檢索或設定的參數。命令清單請參考 [EE\_INFO](../message/ee_info) 訊息。

`iDoc`

指定目標文件的索引標籤的索引，從零開始。如果該索引標籤在分割視窗中有兩個文件，則以使用中的文件為目標文件。如果指定值為 -1，目前的使用中的文件會被設為目標文件。

`lParam`

取決於指定的參數。

## 返回值

取決於指定的參數。

## 範例

以下範例會顯示所有索引標籤的文件的標題。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		WCHAR szTitle[MAX_PATH] = { 0 };
		Editor_DocInfo( hwndView, i, EI_GET_SHORT_TITLEW, (LPARAM)szTitle );
		str += szTitle;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 5.00 或之後的版本。
