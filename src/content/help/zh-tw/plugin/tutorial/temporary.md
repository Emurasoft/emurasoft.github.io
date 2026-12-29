# 臨時文件中的文字 (教學)

外掛程式可以開啟新的索引標籤來顯示不是檔案的文字，例如報告或包含多行的設定。使用者可以在其中使用編輯器的所有功能。 {{win}}

## 顯示報告

以下範例會顯示所有已開啟文件的清單。EmEditor 會將該索引標籤視為新文件，因此使用者可以將其儲存為檔案。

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

標題和圖示的路徑不能是 NULL。若要使用預設值，請使用 `L""`。

## 編輯設定

如果沒有指定 `TEMP_INFO_NO_ID`，文字就屬於外掛程式。使用者選擇 **儲存** 時，EmEditor 不會寫入檔案，而是傳送包含新文字的 `EVENT_TEMP_SAVING`。

以下範例會在索引標籤中編輯外掛程式的設定。

```cpp
static UINT s_nTempID = 0;

void CMyFrame::OnCommand( HWND hwndView )
{
	if( s_nTempID != 0 && Editor_ActivateTemp( hwndView, s_nTempID ) != 0 )  return;   // 仍然開啟

	WCHAR sz[1000];
	GetProfileString( L"Header", sz, _countof( sz ), L"// Copyright (c)\r\n" );
	POINT_PTR pt = { 0, 0 };
	s_nTempID = Editor_EditTemp( hwndView, sz, L"Header Text", L"", L"C++", CODEPAGE_UTF8, &pt );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_TEMP_SAVING ) )  return;

	const TEMP_INFO* pInfo = (const TEMP_INFO*)lParam;
	if( s_nTempID == 0 || pInfo->nID != s_nTempID )  return;   // 其他外掛程式的文件
	if( pInfo->nFlags & TEMP_INFO_QUIT ){
		s_nTempID = 0;   // 文件即將關閉
	}
	else if( pInfo->pszTempText != NULL ){
		WriteProfileString( L"Header", pInfo->pszTempText );
	}
}
```

- `Editor_EditTemp` 會傳回文件的 ID。所有外掛程式都會收到 `EVENT_TEMP_SAVING`，因此請將此 ID 與事件中的 ID 進行比較。
- `TEMP_INFO_QUIT` 表示文件即將關閉。之後該 ID 就會失效。
- `pszTempText` 只在事件期間有效。如果稍後還需要使用，請複製其內容。

## 另請參閱

- [Editor\_EditTemp](../macro/editor_edittemp)
- [TEMP\_INFO](../structure/temp_info)
- [儲存設定 (教學)](settings)
- [處理文件和檔案 (教學)](documents)
