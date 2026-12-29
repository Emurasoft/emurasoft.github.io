# Text in a Temporary Document (Tutorial)

A plug-in can open a new tab for a text that is not a file: for a report, or for a setting with many lines. The user has all functions of the editor there. {{win}}

## Show a Report

The following example shows a list of all open documents. EmEditor treats the tab like a new document, so the user can save it as a file.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str = L"Name\tLines\r\n";
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC, i );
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
static UINT s_nTempID = 0;

void CMyFrame::OnCommand( HWND hwndView )
{
	if( s_nTempID != 0 && Editor_ActivateTemp( hwndView, s_nTempID ) != 0 )  return;   // still open

	WCHAR sz[1000];
	GetProfileString( L"Header", sz, _countof( sz ), L"// Copyright (c)\r\n" );
	POINT_PTR pt = { 0, 0 };
	s_nTempID = Editor_EditTemp( hwndView, sz, L"Header Text", L"", L"C++", CODEPAGE_UTF8, &pt );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_TEMP_SAVING ) )  return;

	const TEMP_INFO* pInfo = (const TEMP_INFO*)lParam;
	if( s_nTempID == 0 || pInfo->nID != s_nTempID )  return;   // the document of another plug-in
	if( pInfo->nFlags & TEMP_INFO_QUIT ){
		s_nTempID = 0;   // the document is being closed
	}
	else if( pInfo->pszTempText != NULL ){
		WriteProfileString( L"Header", pInfo->pszTempText );
	}
}
```

- `Editor_EditTemp` returns the ID of the document. Compare it with the ID in `EVENT_TEMP_SAVING`, because all plug-ins receive this event.
- `TEMP_INFO_QUIT` means that the document is being closed. After that, the ID is not valid.
- `pszTempText` is valid only during the event. Copy it if you need it later.

## See Also

- [Editor\_EditTemp](../macro/editor_edittemp)
- [TEMP\_INFO](../structure/temp_info)
- [Saving Settings (Tutorial)](settings)
- [Working with Documents and Files (Tutorial)](documents)
