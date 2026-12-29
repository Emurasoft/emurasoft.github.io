# Editor\_SetScrollPosEx

指定捲軸位置。您能直接用該內嵌函式或明確地傳送 [EE\_SET\_SCROLL\_POS](../message/ee_set_scroll_pos) 訊息。

```cpp
void Editor_SetScrollPosEx( HWND hwnd, POINT_PTR* pptPos, BOOL bCanMoveCursor );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pptPos`

指標至一個指定捲軸位置的 [POINT\_PTR](../structure/point_ptr)。

`bCanMoveCursor`

如果該參數是 TRUE 並且 [**透過捲動來移動游標** 核取方塊](../../dlg/properties/scroll/index) 被勾選，游標位置也會被移動。選取文字時或在快速檢視模式中，游標位置不會被移動。如果該參數是 FALSE，游標位置則不會被移動。

## 返回值

不使用返回值。

## 範例

以下範例會向下捲動一頁。如果 **透過捲動來移動游標** 核取方塊被勾選，游標會移動相同的行數。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	SIZE_PTR sizePage;
	Editor_GetScrollPos( hwndView, &pt );
	Editor_GetPageSize( hwndView, &sizePage );
	pt.y += sizePage.cy;
	Editor_SetScrollPosEx( hwndView, &pt, TRUE );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 5.00 或之後的版本。
