# Text in a Temporary Document (Tutorial)

A plug-in can open a new tab for a text that is not a file: for a report, or for a setting with many lines. The user has all functions of the editor there. {{win}}

## Show a Report

The following example shows a list of all open documents. EmEditor treats the tab like a new document, so the user can save it as a file.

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

The title and the path of the icon must not be NULL. Use `L""` for the default.

## Edit a Setting

Without `TEMP_INFO_NO_ID`, the text belongs to the plug-in. If the user selects **Save**, EmEditor does not write a file. It sends `EVENT_TEMP_SAVING` with the new text.

The following example edits a setting of the plug-in in a tab.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nTempID != 0 && Editor_ActivateTemp( hwndView, m_nTempID ) != 0 )  return;   // still open

	std::wstring str = L"// Copyright (c)\r\n";
	const DWORD cb = (DWORD)GetProfileInt( L"HeaderSize", 0 );   // the size in bytes
	std::vector<WCHAR> buf( cb / sizeof( WCHAR ) + 1 );
	if( cb != 0 && GetProfileBinary( L"Header", (LPBYTE)buf.data(), cb ) == cb )  str = buf.data();
	POINT_PTR pt = { 0, 0 };
	m_nTempID = Editor_EditTemp( hwndView, str.c_str(), L"Header Text", L"", L"C++", CODEPAGE_UTF8, &pt );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_TEMP_SAVING ) )  return;

	const TEMP_INFO* pInfo = (const TEMP_INFO*)lParam;
	if( m_nTempID == 0 || pInfo->nID != m_nTempID )  return;   // the document of another plug-in
	if( pInfo->nFlags & TEMP_INFO_QUIT ){
		m_nTempID = 0;   // the document is being closed
	}
	else if( pInfo->pszTempText != NULL ){
		const DWORD cb = (DWORD)( ( wcslen( pInfo->pszTempText ) + 1 ) * sizeof( WCHAR ) );
		WriteProfileBinary( L"Header", (LPBYTE)pInfo->pszTempText, cb, false );
		WriteProfileInt( L"HeaderSize", (int)cb );
	}
}
```

Add this line to the class:

```cpp
UINT m_nTempID = 0;
```

The ID belongs to one window, so it is a member of the class and not a static variable.

- `Editor_EditTemp` returns the ID of the document. Compare it with the ID in `EVENT_TEMP_SAVING`, because all plug-ins receive this event.
- `TEMP_INFO_QUIT` means that the document is being closed. After that, the ID is not valid.
- `pszTempText` is valid only during the event. Copy it if you need it later.

## See Also

- [Editor\_EditTemp](../macro/editor_edittemp)
- [TEMP\_INFO](../structure/temp_info)
- [Saving Settings (Tutorial)](settings)
- [Working with Documents and Files (Tutorial)](documents)
