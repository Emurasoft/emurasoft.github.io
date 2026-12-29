# Editor\_DocGetModified

檢索指定文件的文字的修改狀態。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_MODIFIED](../message/ee_get_modified) 訊息。

```cpp
BOOL Editor_DocGetModified( HWND hwnd, int iDoc );
BOOL Editor_DocGetModified( HWND hwnd, HEEDOC hDoc );
```

帶有 `hDoc` 的多載僅可在 C++ 中使用。

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iDoc`

指定目標文件的索引標籤的索引，從零開始。如果該索引標籤在分割視窗中有兩個文件，則以使用中的文件為目標文件。如果指定值為 -1，目前的使用中的文件會被設為目標文件。

`hDoc`

指定目標文件的控制代碼。如果指定 NULL，則目前使用中的文件將成為目標。

## 返回值

如果文字被修改，返回值是 TRUE。如果文字沒有被修改，返回值是 FALSE。

## 範例

以下範例會顯示已修改的文件數目。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	int nModified = 0;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		if( Editor_DocGetModified( hwndView, hDoc ) )  nModified++;
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%d of %d documents are modified.", nModified, nDocs );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 5.00 或之後的版本。
