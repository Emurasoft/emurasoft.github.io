# Editor\_GetScrollPos

檢索捲軸的目前的游標位置。您能直接用該內嵌函式或明確地傳送
[EE\_GET\_SCROLL\_POS](../message/ee_get_scroll_pos)
訊息。

```cpp
void Editor_GetScrollPos( HWND hwnd, POINT_PTR* pptPos );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pptPos`

指標至一個會接收捲軸位置的 [POINT\_PTR 結構](../structure/point_ptr)。

## 返回值

不使用返回值。

## 範例

以下範例會將文件向下捲動 10 行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetScrollPos( hwndView, &pt );
	pt.y += 10;
	Editor_SetScrollPos( hwndView, &pt );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
