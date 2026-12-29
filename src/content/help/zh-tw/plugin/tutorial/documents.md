# 處理文件和檔案 (教學)

EmEditor 的一個視窗可以包含多個文件，每個索引標籤對應一個文件。使用 `hwndView` 的函式會處理使用中的文件。名稱中包含「Doc」的函式則可以處理任何文件。 {{win}}

## 視窗的所有文件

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

指定文件的方式有兩種：索引和控制代碼 (`HEEDOC`)。使用者移動或關閉索引標籤時，索引會變更。控制代碼在文件關閉之前都不會變更，因此如果稍後還需要使用該文件，請保留控制代碼。

## 文件的資訊

以下範例會顯示文件的路徑、編碼和換行類型。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH] = { 0 };
	Editor_Info( hwndView, EI_GET_FILE_NAMEW, (LPARAM)szPath );
	const int nCP = (int)Editor_Info( hwndView, EI_GET_ENCODE, 0 );
	const int nNewline = (int)Editor_Info( hwndView, EI_GET_NEWLINE_CODE, 0 );

	LPCWSTR pszNewline = L"mixed";
	if( nNewline == FLAG_CR_AND_LF )  pszNewline = L"CR+LF";
	if( nNewline == FLAG_CR_ONLY )  pszNewline = L"CR";
	if( nNewline == FLAG_LF_ONLY )  pszNewline = L"LF";

	WCHAR sz[MAX_PATH + 100];
	swprintf_s( sz, L"Path: %s\nEncoding: %d\nNewline: %s", szPath, nCP, pszNewline );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

`Editor_Info` 和 `Editor_DocInfoEx` 還有許多其他命令。例如，這些命令可以讀取和設定文件的編碼，也可以讀取換行方式和唯讀狀態。如需所有命令的清單，請參閱[EE\_INFO](../message/ee_info)。

## 開啟和儲存檔案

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

以下範例會將文件的複本儲存到 `Temp` 資料夾。文件的名稱不會變更。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	GetTempPathW( _countof( szPath ), szPath );
	wcscat_s( szPath, L"copy.txt" );   // GetTempPathW() 會在結尾加上反斜線
	if( !Editor_SaveFileW( hwndView, FALSE, szPath ) ){
		MessageBoxW( hwndView, L"The copy could not be saved.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

## 另請參閱

- [Editor\_DocInfoEx](../macro/editor_docinfoex)
- [Editor\_EditTemp](../macro/editor_edittemp)
- [回應事件 (教學)](events)
- [編碼和換行字元 (教學)](encoding)
