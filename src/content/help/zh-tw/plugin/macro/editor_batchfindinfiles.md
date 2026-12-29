# Editor\_BatchFindInFiles

在指定位置的多個檔案中搜尋多個字串。搜尋檔案清單將顯示在目前的視窗中。如果目前的文件被修改，則會出現一條訊息提示，要求將變更儲存到目前的檔案。您能直接用該內嵌函式或明確地傳送 [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 訊息。

如果指定了 FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OPEN\_FILTER，目前的文件不會變更。

```cpp
BOOL Editor_BatchFindInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pBatchGrepInfo );
```

此內嵌函式僅可在 C++ 中使用。

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pBatchArray`

指標指向 [FIND\_REPLACE\_INFO 結構](../structure/find_replace_info) 的陣列。

`pBatchGrepInfo`

指定指標指向 [BATCH\_GREP\_INFO 結構](../structure/batch_grep_info)。

## 返回值

如果成功，返回 TRUE。如果使用者中止或發生錯誤，返回 FALSE。

## 範例

以下範例會在資料夾的 `*.txt` 檔案中一次搜尋兩個字串。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR aFind[] = { L"TODO", L"FIXME" };
	FIND_REPLACE_INFO aInfo[_countof( aFind )] = { 0 };
	for( int i = 0; i < _countof( aFind ); i++ ){
		aInfo[i].cbSize = sizeof( FIND_REPLACE_INFO );
		aInfo[i].nFlags = FLAG_FIND_CASE;
		aInfo[i].pszFind = aFind[i];
	}
	BATCH_GREP_INFO bgi = { 0 };
	bgi.cbSize = sizeof( bgi );
	bgi.nBatchCount = _countof( aInfo );
	bgi.nBatchFlags = FLAG_FIND_RECURSIVE | FLAG_FIND_IGNORE_BINARY;
	bgi.pszPath = L"C:\\Projects\\*.txt";
	bgi.nCP = CODEPAGE_UTF8;
	Editor_BatchFindInFiles( hwndView, aInfo, &bgi );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 20.0 或之後的版本。
