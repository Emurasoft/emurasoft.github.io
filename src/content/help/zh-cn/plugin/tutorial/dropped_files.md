# 处理拖放的文件 (教程)

用户将文件拖放到窗口中时，EmEditor 会打开这些文件。插件可以对这些文件进行其他处理，例如插入它们的路径。 {{win}}

## 代替 EmEditor 接收文件

这需要两个函数配合使用：

1. EmEditor 用 `UseDroppedFiles` 询问每个插件。只要有一个插件返回 TRUE，EmEditor 就不会打开这些文件。
2. 然后，EmEditor 会发送 `EVENT_DROPPED`。`Editor_GetDroppedFile` 返回各个路径。

下面的示例在插件打开期间插入文件的路径。用户可以用菜单将插件打开或关闭。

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
	return s_bInsertPaths;   // TRUE：EmEditor 不打开这些文件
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

将以下行添加到类中，以替换返回 FALSE 的函数 `UseDroppedFiles`：

```cpp
BOOL UseDroppedFiles( HWND hwndView );
```

即使 `UseDroppedFiles` 返回 FALSE，也会发生 `EVENT_DROPPED`。在这种情况下，EmEditor 也会打开这些文件。

## 只接收部分文件

`UseDroppedFiles` 无法获取路径，因此只能对所有文件统一作出决定。如果你的插件只需要其中的一部分，请自行打开其他文件。

下面的示例将图像作为 Markdown 链接插入，并打开所有其他文件。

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
	for( const std::wstring& str : aOthers ){   // 插件必须自行打开其他文件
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

## 另请参阅

- [Editor\_GetDroppedFile](../macro/editor_getdroppedfile)
- [EP\_USE\_DROPPED\_FILES](../plugin_message/ep_use_dropped_files)
- [响应事件 (教程)](events)
