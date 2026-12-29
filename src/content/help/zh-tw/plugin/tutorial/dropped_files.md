# 拖放的檔案 (教學)

使用者將檔案拖放到視窗中時，EmEditor 會開啟這些檔案。外掛程式可以改為執行其他動作，例如插入檔案的路徑。 {{win}}

## 代替 EmEditor 處理檔案

這項功能需要搭配使用兩個函式：

1. EmEditor 會使用 `UseDroppedFiles` 詢問每個外掛程式。如果其中一個外掛程式傳回 TRUE，EmEditor 就不會開啟檔案。
2. 接著，EmEditor 會傳送 `EVENT_DROPPED`。`Editor_GetDroppedFile` 會傳回路徑。

以下範例會在外掛程式開啟時插入路徑。使用者可以使用功能表開啟和關閉這項功能。

```cpp
static bool s_bInsertPaths = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bInsertPaths = !s_bInsertPaths;
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = s_bInsertPaths;
	return TRUE;
}

BOOL CMyFrame::UseDroppedFiles( HWND hwndView )
{
	return s_bInsertPaths;   // TRUE：EmEditor 不會開啟檔案
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_DROPPED ) || !s_bInsertPaths )  return;

	std::wstring str;
	const UINT nCount = Editor_GetDroppedFile( hwndView, -1, NULL );
	for( UINT i = 0; i < nCount; i++ ){
		WCHAR szPath[MAX_PATH] = { 0 };
		if( Editor_GetDroppedFile( hwndView, i, szPath ) ){
			str += szPath;
			str += L"\n";
		}
	}
	Editor_InsertStringW( hwndView, str.c_str(), true );
}
```

請將這一行加入類別，取代傳回 FALSE 的 `UseDroppedFiles` 函式：

```cpp
BOOL UseDroppedFiles( HWND hwndView );
```

即使 `UseDroppedFiles` 傳回 FALSE，也會傳送 `EVENT_DROPPED`。在這種情況下，EmEditor 也會開啟檔案。

## 只處理部分檔案

`UseDroppedFiles` 無法得知路徑，因此其傳回值會套用到所有檔案。如果外掛程式只需要部分檔案，請自行開啟其他檔案。

以下範例會將圖片插入為 Markdown 的連結，並開啟所有其他檔案。

```cpp
static bool IsImage( LPCWSTR pszPath )
{
	const std::wstring str = pszPath;
	const size_t i = str.rfind( L'.' );
	return i != std::wstring::npos && ( _wcsicmp( str.c_str() + i, L".png" ) == 0 || _wcsicmp( str.c_str() + i, L".jpg" ) == 0 );
}

BOOL CMyFrame::UseDroppedFiles( HWND hwndView )
{
	return TRUE;
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_DROPPED ) )  return;

	const UINT nCount = Editor_GetDroppedFile( hwndView, -1, NULL );
	std::vector<std::wstring> aOthers;
	for( UINT i = 0; i < nCount; i++ ){
		WCHAR szPath[MAX_PATH] = { 0 };
		if( !Editor_GetDroppedFile( hwndView, i, szPath ) )  continue;
		if( IsImage( szPath ) ){
			const std::wstring str = std::wstring( L"![](" ) + szPath + L")\n";
			Editor_InsertStringW( hwndView, str.c_str(), true );
		}
		else {
			aOthers.push_back( szPath );
		}
	}
	for( const std::wstring& str : aOthers ){   // 外掛程式必須自行開啟其他檔案
		LOAD_FILE_INFO_EX lfi = { 0 };
		lfi.cbSize = sizeof( lfi );
		lfi.nCP = CODEPAGE_UTF8;
		lfi.bDetectUnicode = TRUE;
		lfi.bDetectUTF8 = TRUE;
		lfi.nFlags = LFI_ALLOW_NEW_WINDOW;
		Editor_LoadFileW( hwndView, &lfi, str.c_str() );
	}
}
```

## 另請參閱

- [Editor\_GetDroppedFile](../macro/editor_getdroppedfile)
- [EP\_USE\_DROPPED\_FILES](../plugin_message/ep_use_dropped_files)
- [回應事件 (教學)](events)
