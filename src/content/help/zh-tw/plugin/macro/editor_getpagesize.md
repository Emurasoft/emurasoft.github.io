# Editor\_GetPageSize

檢索頁面大小。您能直接用該內嵌函式或明確地傳送
[EE\_GET\_PAGE\_SIZE](../message/ee_get_page_size)
訊息。

```cpp
void Editor_GetPageSize( HWND hwnd, SIZE_PTR* psizePage );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`psizePage`

指標指向一個會接收頁面大小的 [SIZE\_PTR 結構](../structure/size_ptr)。頁面大小是一組由在目前的 EmEditor 視窗大小中可以顯示的行數以及欄數構成的數字。

## 返回值

不使用返回值。

## 範例

以下範例會顯示視窗可容納的行數。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	SIZE_PTR size;
	Editor_GetPageSize( hwndView, &size );
	WCHAR sz[80];
	swprintf_s( sz, L"%Id lines and %Id columns fit in the window.", size.cy, size.cx );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
