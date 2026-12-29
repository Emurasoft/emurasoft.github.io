# Editor\_SetSelView

變更選取範圍的開始和結束位置。您能直接用該內嵌函式或明確地傳送 [EE\_SET\_SEL\_VIEW](../message/ee_set_sel_view) 訊息。

```cpp
void Editor_SetSelView( HWND hwnd, POINT_PTR* pptSelStart, POINT_PTR* pptSelEnd );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pptSelStart`

指標指向一個指定選取範圍開始位置的 [POINT\_PTR 結構](../structure/point_ptr)。該位置由顯示座標標示。

`pptSelEnd`

指標指向一個指定選取範圍結束位置的 [POINT\_PTR 結構](../structure/point_ptr)。該位置由顯示座標標示。

## 返回值

不使用返回值。

## 範例

以下範例會選取文件的第一行，但不包含換行字元。位置使用顯示座標。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;   // 第一行 (0)
	POINT_PTR ptLogical = { (LONG_PTR)Editor_GetLineW( hwndView, &gli, NULL ) - 1, 0 };
	POINT_PTR ptStart = { 0, 0 };
	POINT_PTR ptEnd;
	Editor_LogicalToView( hwndView, &ptLogical, &ptEnd );   // 定位字元是一個字元，但可能佔多欄
	Editor_SetSelView( hwndView, &ptStart, &ptEnd );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
