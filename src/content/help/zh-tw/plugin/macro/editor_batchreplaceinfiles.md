# Editor\_BatchReplaceInFiles

在指定位置取代多個檔案中的多個字串。您能直接用該內嵌函式或明確地傳送 [EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) 訊息。

```cpp
BOOL Editor_BatchReplaceInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pGrepInfo );
```

只有在包含 plugin.h 之前定義了 `EE_STRICT` 時，此內嵌函式才可用。

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pBatchArray`

指標指向 [FIND\_REPLACE\_INFO 結構](../structure/find_replace_info) 的陣列。

`pGrepInfo`

指定指標指向 [BATCH\_GREP\_INFO 結構](../structure/batch_grep_info)。

## 返回值

如果使用者中止，返回 FALSE，否則返回 TRUE。

## 範例

以下範例會在資料夾的 `*.txt` 檔案中取代兩個單字。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR aPairs[][2] = { { L"colour", L"color" }, { L"grey", L"gray" } };
	FIND_REPLACE_INFO aInfo[_countof( aPairs )] = { 0 };
	for( int i = 0; i < _countof( aPairs ); i++ ){
		aInfo[i].cbSize = sizeof( FIND_REPLACE_INFO );
		aInfo[i].nFlags = FLAG_FIND_CASE | FLAG_FIND_ONLY_WORD;
		aInfo[i].pszFind = aPairs[i][0];
		aInfo[i].pszReplace = aPairs[i][1];
	}
	BATCH_GREP_INFO bgi = { 0 };
	bgi.cbSize = sizeof( bgi );
	bgi.nBatchCount = _countof( aInfo );
	bgi.nBatchFlags = FLAG_FIND_IGNORE_BINARY | FLAG_REPLACE_BACKUP;
	bgi.pszPath = L"C:\\Projects\\*.txt";
	bgi.pszBackupPath = L"C:\\Projects\\Backup";
	bgi.nCP = CODEPAGE_UTF8;
	if( Editor_BatchReplaceInFiles( hwndView, aInfo, &bgi ) ){
		WCHAR sz[80];
		swprintf_s( sz, L"%llu strings were replaced.", bgi.nTotalCount );
		MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
	}
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 20.0 或之後的版本。
