# Editor\_GetModified

檢索文字的修改狀態。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_MODIFIED](../message/ee_get_modified) 訊息。

```cpp
BOOL Editor_GetModified( HWND hwnd );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

## 返回值

如果文字被修改，返回值是 TRUE。如果文字沒有被修改，返回值是 FALSE。

## 範例

如果文件已修改且有檔案名稱，以下範例會儲存文件。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( !Editor_GetModified( hwndView ) )  return;
	if( Editor_Info( hwndView, EI_GET_UNTITLED, 0 ) )  return;
	Editor_Info( hwndView, EI_SAVE_DOC, 0 );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
