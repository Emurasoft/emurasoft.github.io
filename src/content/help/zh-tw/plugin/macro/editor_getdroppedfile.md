# Editor\_GetDroppedFile

檢索最近拖放的檔案。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_DROPPED\_FILE](../message/ee_get_dropped_file)
訊息。

```cpp
UINT Editor_GetDroppedFile( HWND hwnd, int nIndex, LPWSTR pszBuf );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nIndex`

指定拖放檔案的索引。應指定從 0 開始的索引。如果指定 -1，那拖放檔案的總數會被返回。

`pszBuf`

指定接收拖放檔案名稱的一個緩衝區。緩衝區大小必須至少是 MAX\_PATH 個字元。這個參數可以為空 (NULL)，如果 -1 在 nIndex 中被指定的話。

## 返回值

返回值為非零值如果拖放檔案存在在指定的索引中。如果在 nIndex 中指定 -1，返回值是拖放檔案的總數。

## 範例

以下範例會插入拖放到視窗中的檔案的路徑。EmEditor 也會開啟這些檔案。若要避免這種情況，請讓 `UseDroppedFiles` 傳回 TRUE。請參閱[拖放的檔案 (教學)](../tutorial/dropped_files)。

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_DROPPED ){
		const UINT nCount = Editor_GetDroppedFile( hwndView, -1, NULL );
		for( UINT i = 0; i < nCount; i++ ){
			WCHAR szPath[MAX_PATH] = { 0 };
			Editor_GetDroppedFile( hwndView, i, szPath );
			Editor_InsertW( hwndView, szPath );
			Editor_InsertW( hwndView, L"\r\n" );
		}
	}
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 8.00 或之後的版本。
