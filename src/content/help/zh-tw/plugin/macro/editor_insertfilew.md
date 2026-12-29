# Editor\_InsertFileW

在游標處插入指定檔案內容。檔案名用一個 Unicode 字串指定。您能直接用該內嵌函式或明確地傳送
[EE\_INSERT\_FILEW 訊息](../message/ee_insert_filew)。

如果選取了文字，檔案的內容會取代選取範圍。

```cpp
BOOL Editor_InsertFileW( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCWSTR
szFileName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`plfi`

指標指向一個 [LOAD\_FILE\_INFO\_EX](../structure/load_file_info) 結構。如果該參數為 NULL，Editor\_InsertFileW 會以目前組態的編碼插入檔案。

`szFileName`

指定一個完整路徑的檔案名稱。如果指定了一個不存在的檔案，Editor\_InsertFileW 會失敗。

## 返回值

如果檔案不存在，返回值是零。否則，即使 EmEditor 無法讀取檔案，返回值通常也不是零。

## 範例

以下範例會在文件的游標位置插入檔案的文字。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	ExpandEnvironmentStringsW( L"%APPDATA%\\signature.txt", szPath, _countof( szPath ) );

	LOAD_FILE_INFO_EX lfi = { 0 };
	lfi.cbSize = sizeof( lfi );
	lfi.nCP = CODEPAGE_UTF8;
	lfi.bDetectUnicode = TRUE;
	lfi.bDetectUTF8 = TRUE;
	if( !Editor_InsertFileW( hwndView, &lfi, szPath ) ){
		MessageBoxW( hwndView, L"The file could not be inserted.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
