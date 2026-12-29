# Editor\_KeyboardProp

顯示指定命令 ID 和組態的鍵盤屬性。您能直接用該內嵌函式或明確地傳送 [EE\_KEYBOARD\_PROP](../message/ee_keyboard_prop) 訊息。

```cpp
BOOL Editor_KeyboardProp( HWND hwnd, UINT nCmdID, LPCWSTR pszConfigName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nCmdID`

指定在鍵盤屬性中最初選取的命令的 ID。

`pszConfigName`

指定 EmEditor 顯示鍵盤屬性的組態。如果此值為 NULL，則會顯示所有組態的鍵盤設定。

## 返回值

如果使用者在鍵盤屬性中選擇 [確定]，返回值是 TRUE。如果使用者選擇 [取消]，返回值是 FALSE。

## 範例

以下範例會顯示組態的鍵盤設定，並選取 **儲存** 命令。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );
	Editor_KeyboardProp( hwndView, EEID_FILE_SAVE, szConfig );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor Professional 7.00 或之後的版本。
