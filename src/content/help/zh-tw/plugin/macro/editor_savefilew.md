# Editor\_SaveFileW

儲存文字到一個指定的檔案中。檔案名稱被指定為一個 Unicode 字串。您能直接用該內嵌函式或明確地傳送
[EE\_SAVE\_FILEW](../message/ee_save_filew) 訊息。

```cpp
BOOL Editor_SaveFileW( HWND hwnd, BOOL bReplace, LPWSTR szFileName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`bReplace`

如果要以指定的名稱儲存文字，請指定 TRUE。EmEditor 所保留的檔案名稱以及顯示在 EmEditor 視窗上的標題會被改變。如果要儲存文字的副本，請指定 FALSE。EmEditor 所保留的檔案名稱不會被改變。

`szFileName`

指定一個完整的路徑檔案名稱。如果此參數為 NULL，會顯示 **另存新檔** 對話方塊，提示使用者輸入檔案名稱。

## 返回值

如果訊息成功，返回值不是零。如果訊息不成功，返回值是零。

## 範例

以下範例會將文件的複本儲存到 `Temp` 資料夾。文件的名稱不會變更。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH];
	GetTempPathW( _countof( szPath ), szPath );
	wcscat_s( szPath, L"copy.txt" );   // GetTempPathW() 會在結尾加上反斜線
	if( !Editor_SaveFileW( hwndView, FALSE, szPath ) ){
		MessageBoxW( hwndView, L"The copy could not be saved.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
