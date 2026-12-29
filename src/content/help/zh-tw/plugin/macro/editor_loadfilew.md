# Editor\_LoadFileW

把一個指定檔案載入到 EmEditor 中。檔案名稱由一個 Unicode 字串指定。您能直接用該內嵌函式或明確地傳送
[EE\_LOAD\_FILEW](../message/ee_load_filew) 訊息。

```cpp
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX* plfi, LPCWSTR szFileName
);
BOOL Editor_LoadFileW( HWND hwnd, LOAD_FILE_INFO_EX_V2* plfi, LPCWSTR szFileName
);
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`plfi`

指標至一個 [LOAD\_FILE\_INFO\_EX 或 LOAD\_FILE\_INFO\_EX\_V2](../structure/load_file_info) 結構。使用 LOAD\_FILE\_INFO\_EX\_V2 可以指定初始游標位置。如果該參數為空 (NULL)，Editor\_LoadFileW 會透過屬性中預設的方式開啟一個檔案。

`szFileName`

指定一個完整路徑檔案名稱。如果指定了一個不存在的檔案，Editor\_LoadFileW 會失敗。

## 返回值

如果檔案成功開啟，返回值就不是零。如果無法開啟檔案，返回值是零。

## 範例

以下範例會偵測編碼，並以 UTF-8 開啟 Windows 的 `hosts` 檔案。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	GetSystemDirectoryW( szPath, _countof( szPath ) );
	wcscat_s( szPath, L"\\drivers\\etc\\hosts" );

	LOAD_FILE_INFO_EX lfi = { 0 };
	lfi.cbSize = sizeof( lfi );
	lfi.nCP = CODEPAGE_UTF8;
	lfi.bDetectUnicode = TRUE;
	lfi.bDetectUTF8 = TRUE;
	lfi.nFlags = LFI_ALLOW_NEW_WINDOW;   // 必要時在新的索引標籤或視窗中開啟檔案
	if( !Editor_LoadFileW( hwndView, &lfi, szPath ) ){
		MessageBoxW( hwndView, L"The file could not be opened.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
