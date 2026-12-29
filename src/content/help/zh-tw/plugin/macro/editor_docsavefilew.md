# Editor\_DocSaveFileW

儲存指定文件中的文字到另一個指定的檔案中。檔案名稱被指定為一個 Unicode 字串。您能直接用該內嵌函式或明確地傳送
[EE\_SAVE\_FILEW](../message/ee_save_filew) 訊息。

```cpp
BOOL Editor_DocSaveFileW( HWND hwnd, int iDoc, BOOL bReplace, LPWSTR szFileName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iDoc`

指定目標文件的索引標籤的索引，從零開始。如果該索引標籤在分割視窗中有兩個文件，則以使用中的文件為目標文件。如果指定值為 -1，目前的使用中的文件會被設為目標文件。

`bReplace`

如果要以指定的名稱儲存文字，請指定 TRUE。EmEditor 所保留的檔案名稱以及顯示在 EmEditor 視窗上的標題會被改變。如果要儲存文字的副本，請指定 FALSE。EmEditor 所保留的檔案名稱不會被改變。

`szFileName`

指定一個完整的路徑檔案名稱。如果此參數為 NULL，會顯示 **另存新檔** 對話方塊，提示使用者輸入檔案名稱。

## 返回值

如果訊息成功，返回值不是零。如果訊息不成功，返回值是零。

## 範例

以下範例會將所有索引標籤的文件的複本以 `copy1.txt`、`copy2.txt` 等名稱儲存到 `Temp` 資料夾。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		WCHAR szPath[MAX_PATH], szName[40];
		GetTempPathW( _countof( szPath ), szPath );
		swprintf_s( szName, L"copy%d.txt", i + 1 );
		wcscat_s( szPath, szName );
		Editor_DocSaveFileW( hwndView, i, FALSE, szPath );
	}
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 5.00 或之後的版本。
