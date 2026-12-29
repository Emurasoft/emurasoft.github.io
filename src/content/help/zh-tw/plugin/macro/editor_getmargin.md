# Editor\_GetMargin

檢索邊距大小。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_MARGIN](../message/ee_get_margin)
訊息。

```cpp
UINT_PTR Editor_GetMargin( HWND hwnd );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

## 返回值

返回目前的被選取的邊距大小。如果標準行邊距大小以及引用行邊距大小不同，更大的邊距值會被返回。如果換行方式是按視窗大小換行，返回值取決於目前的視窗大小。

如果沒有換行，返回值就不是邊距，而是取決於到目前為止顯示過的最寬的行。

## 範例

以下範例會顯示行在多少個字元之後換行顯示。請在行換行顯示時使用。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"The margin is %Iu characters.", Editor_GetMargin( hwndView ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
