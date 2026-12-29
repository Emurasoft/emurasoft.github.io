# Editor\_GetConfigW

檢索所選取的組態名稱為 Unicode 字串。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_CONFIGW](../message/ee_get_configw) 訊息。

若要讀取組態的設定 (例如 Tab 間距)，請參閱[EmEditor 的設定 (教學)](../tutorial/editor_settings)。

```cpp
void Editor_GetConfigW( HWND hwnd, LPWSTR szConfigName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`szConfigName`

指定會接收組態名稱的一個緩衝區。緩衝區大小必須至少是 MAX\_CONFIG\_NAME 所標示的字元數。

## 返回值

不使用返回值。

## 範例

以下範例會顯示文件的組態名稱。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );
	MessageBoxW( hwndView, szConfig, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
