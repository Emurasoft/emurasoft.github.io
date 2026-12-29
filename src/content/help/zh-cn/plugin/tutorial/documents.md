# 处理文档和文件 (教程)

EmEditor 的一个窗口可以有多个文档，每个标签页一个。带有 `hwndView` 的函数使用活动文档。名称中带有 "Doc" 的函数可以使用任何文档。 {{win}}

## 窗口中的所有文档

下面的示例显示所有打开的文档的路径。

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

指定文档的方法有两种：索引和句柄 (`HEEDOC`)。当用户移动或关闭标签页时，索引会改变。句柄在文档关闭之前保持不变，因此如果以后还需要该文档，请保存句柄。

## 有关文档的信息

下面的示例显示文档的路径、编码和换行符类型。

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

`Editor_Info` 和 `Editor_DocInfoEx` 还有许多其他命令。例如，它们可以读取和设置文档的编码，还可以读取换行方式和只读状态。[EE\_INFO](../message/ee_info)列出了所有命令。

## 打开和保存文件

下面的示例以 UTF-8 打开 Windows 的 `hosts` 文件，并检测编码。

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
	lfi.nFlags = LFI_ALLOW_NEW_WINDOW;   // 必要时在新标签页或新窗口中打开文件
	if( !Editor_LoadFileW( hwndView, &lfi, szPath ) ){
		MessageBoxW( hwndView, L"The file could not be opened.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

下面的示例将文档的副本保存到 `Temp` 文件夹。文档的名称保持不变。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	GetTempPathW( _countof( szPath ), szPath );
	wcscat_s( szPath, L"copy.txt" );   // GetTempPathW() 会在末尾添加反斜杠
	if( !Editor_SaveFileW( hwndView, FALSE, szPath ) ){
		MessageBoxW( hwndView, L"The copy could not be saved.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

## 另请参阅

- [Editor\_DocInfoEx](../macro/editor_docinfoex)
- [Editor\_EditTemp](../macro/editor_edittemp)
- [响应事件 (教程)](events)
- [编码和换行符 (教程)](encoding)
