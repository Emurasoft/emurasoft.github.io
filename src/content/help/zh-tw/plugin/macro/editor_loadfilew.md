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

指標指向一個 [LOAD\_FILE\_INFO\_EX 或 LOAD\_FILE\_INFO\_EX\_V2](../structure/load_file_info) 結構。使用 LOAD\_FILE\_INFO\_EX\_V2 可以指定初始游標位置。如果該參數為空 (NULL)，Editor\_LoadFileW 會使用組態的設定，而且該檔案會取代使用中的文件。

`szFileName`

指定一個完整路徑檔案名稱。如果檔案不存在，EmEditor 會以此名稱建立一個空的檔案。如果 `plfi` 不是 NULL，EmEditor 會先詢問使用者，如果使用者取消，Editor\_LoadFileW 會失敗。如果您不希望如此，請先檢查檔案是否存在。

## 返回值

如果檔案成功開啟，返回值就不是零。如果無法開啟檔案，返回值是零。

如果 `plfi` 為 NULL，而且檔案已經開啟，EmEditor 會啟用其文件，但返回值是零。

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
