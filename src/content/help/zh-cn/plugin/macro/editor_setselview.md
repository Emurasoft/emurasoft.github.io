# Editor\_SetSelView

变更选区的开始和结束位置。你能直接用该内联函数或明确地发送 [EE\_SET\_SEL\_VIEW](../message/ee_set_sel_view) 消息。

```cpp
void Editor_SetSelView( HWND hwnd, POINT_PTR* pptSelStart, POINT_PTR* pptSelEnd );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pptSelStart`

指针指向一个指定选区开始位置的 [POINT\_PTR 结构](../structure/point_ptr)。该位置由显示坐标标示。

`pptSelEnd`

指针指向一个指定选区结束位置的 [POINT\_PTR 结构](../structure/point_ptr)。该位置由显示坐标标示。

## 返回值

不使用返回值。

## 示例

下面的示例选择文档的第一行，但不包括换行符。位置使用显示坐标。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;   // 第一行 (0)
	POINT_PTR ptLogical = { (LONG_PTR)Editor_GetLineW( hwndView, &gli, NULL ) - 1, 0 };
	POINT_PTR ptStart = { 0, 0 };
	POINT_PTR ptEnd;
	Editor_LogicalToView( hwndView, &ptLogical, &ptEnd );   // 制表符是一个字符，但可能占多列
	Editor_SetSelView( hwndView, &ptStart, &ptEnd );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
