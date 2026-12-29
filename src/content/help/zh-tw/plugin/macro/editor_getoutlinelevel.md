# Editor\_GetOutlineLevel

檢索指定邏輯行的大綱級別。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_OUTLINE\_LEVEL](../message/ee_get_outline_level) 訊息。

```cpp
int Editor_GetOutlineLevel( HWND hwnd, INT_PTR nLogicalLine );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nLogicalLine`

指定邏輯行，從零開始。

## 返回值

返回值是指定邏輯行的大綱級別。如果發生錯誤，返回值是 -1。如果文件以磁碟式模式開啟 (EI\_IS\_LARGE\_DOC 返回 TRUE) 或處於快速檢視模式，也會發生錯誤。

## 範例

以下範例會顯示目前的行的大綱級別。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"Level: %d", Editor_GetOutlineLevel( hwndView, pt.y ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 6.00 或之後的版本。
