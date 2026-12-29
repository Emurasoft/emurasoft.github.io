# Editor\_GetCmdID

獲得外掛程式命令 ID。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_CMD\_ID](../message/ee_get_cmd_id)
訊息。

```cpp
UINT Editor_GetCmdID( HWND hwnd, HINSTANCE hInstance );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`hInstance`

指定外掛程式的執行個體控制代碼。

## 返回值

返回用於執行該外掛程式的命令 ID。

## 範例

以下範例會顯示外掛程式在 **外掛程式** 功能表中的位置。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nID = Editor_GetCmdID( hwndView, EEGetInstanceHandle() );
	WCHAR sz[80];
	swprintf_s( sz, L"The command ID is %u. This is plug-in %u.", nID, nID - EEID_PLUG_IN1 + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
