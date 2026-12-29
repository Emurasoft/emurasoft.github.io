# 临时文档中的文本 (教程)

插件可以为不是文件的文本打开新标签页，例如用于报告，或用于包含多行的设置。用户可以在其中使用编辑器的所有功能。 {{win}}

## 显示报告

下面的示例显示所有打开的文档的列表。EmEditor 将该标签页视为新文档，因此用户可以将其保存为文件。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str = L"Name\tLines\r\n";
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		WCHAR szTitle[MAX_PATH] = { 0 };
		Editor_DocInfoEx( hwndView, hDoc, EI_GET_SHORT_TITLEW, (LPARAM)szTitle );
		str += szTitle;
		str += L"\t";
		str += std::to_wstring( Editor_DocGetLines( hwndView, hDoc, POS_LOGICAL_W ) );
		str += L"\r\n";
	}
	Editor_EditTemp( hwndView, str.c_str(), L"Report", L"", L"Text", CODEPAGE_UTF8, NULL, TEMP_INFO_NO_ID );
}
```

标题和图标的路径不能为 NULL。要使用默认值，请指定 `L""`。

## 编辑设置

如果没有指定 `TEMP_INFO_NO_ID`，文本就属于该插件。用户选择 **保存** 时，EmEditor 不会写入文件，而是发送带有新文本的 `EVENT_TEMP_SAVING`。

下面的示例在标签页中编辑插件的一项设置。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nTempID != 0 && Editor_ActivateTemp( hwndView, m_nTempID ) != 0 )  return;   // 仍处于打开状态

	std::wstring str = L"// Copyright (c)\r\n";
	const DWORD cb = (DWORD)GetProfileInt( L"HeaderSize", 0 );   // 大小（字节）
	std::vector<WCHAR> buf( cb / sizeof( WCHAR ) + 1 );
	if( cb != 0 && GetProfileBinary( L"Header", (LPBYTE)buf.data(), cb ) == cb )  str = buf.data();
	POINT_PTR pt = { 0, 0 };
	m_nTempID = Editor_EditTemp( hwndView, str.c_str(), L"Header Text", L"", L"C++", CODEPAGE_UTF8, &pt );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_TEMP_SAVING ) )  return;

	const TEMP_INFO* pInfo = (const TEMP_INFO*)lParam;
	if( m_nTempID == 0 || pInfo->nID != m_nTempID )  return;   // 其他插件的文档
	if( pInfo->nFlags & TEMP_INFO_QUIT ){
		m_nTempID = 0;   // 正在关闭文档
	}
	else if( pInfo->pszTempText != NULL ){
		const DWORD cb = (DWORD)( ( wcslen( pInfo->pszTempText ) + 1 ) * sizeof( WCHAR ) );
		WriteProfileBinary( L"Header", (LPBYTE)pInfo->pszTempText, cb, false );
		WriteProfileInt( L"HeaderSize", (int)cb );
	}
}
```

将以下行添加到类中：

```cpp
UINT m_nTempID = 0;
```

ID 只属于一个窗口，因此它是类的成员，而不是静态变量。

- `Editor_EditTemp` 返回文档的 ID。所有插件都会收到 `EVENT_TEMP_SAVING`，因此请将该 ID 与此事件中的 ID 进行比较。
- `TEMP_INFO_QUIT` 表示正在关闭该文档。此后，该 ID 不再有效。
- `pszTempText` 仅在事件期间有效。如果以后还需要，请将其复制。

## 另请参阅

- [Editor\_EditTemp](../macro/editor_edittemp)
- [TEMP\_INFO](../structure/temp_info)
- [保存设置 (教程)](settings)
- [处理文档和文件 (教程)](documents)
