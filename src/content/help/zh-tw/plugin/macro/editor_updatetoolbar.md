# Editor\_UpdateToolbar

在工具列中更新一個按鈕的狀態。您能直接用該內嵌函式或明確地傳送 [EE\_UPDATE\_TOOLBAR](../message/ee_update_toolbar) 訊息。

```cpp
void Editor_UpdateToolbar( HWND hwnd, UINT nCmdID );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nCmdID`

指定按鈕的命令 ID。不論此值為何，EmEditor 都會更新所有工具列按鈕的狀態。

## 返回值

不使用返回值。

## 範例

以下範例會將外掛程式變成可開啟和關閉的命令。狀態變更之後，EmEditor 會再次呼叫 `QueryStatus` 來更新按鈕。

```cpp
static bool s_bOn = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bOn = !s_bOn;
	Editor_UpdateToolbar( hwndView, EEGetCmdID() );
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = s_bOn;
	return TRUE;
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
