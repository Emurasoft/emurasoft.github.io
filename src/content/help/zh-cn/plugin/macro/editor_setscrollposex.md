# Editor\_SetScrollPosEx

指定滚动条位置。你能直接用该内联函数或明确地发送 [EE\_SET\_SCROLL\_POS](../message/ee_set_scroll_pos) 消息。

```cpp
void Editor_SetScrollPosEx( HWND hwnd, POINT_PTR* pptPos, BOOL bCanMoveCursor );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pptPos`

指针指向一个指定滚动条位置的 [POINT\_PTR 结构](../structure/point_ptr)。`y` 是向下滚动的显示行数，`x` 是向右滚动的列数。两者都从 0 开始。如果标题行固定在顶部，请将标题行数与 `y` 相加，以得到第一个会滚动的显示行。如果其中一个为负数，则不执行任何操作。超出末尾的位置会被限制在有效范围内。

`bCanMoveCursor`

如果该参数是 TRUE 并且 [**通过滚动位置移动光标** 复选框](../../dlg/properties/scroll/index) 被勾选，光标位置也会被移动。在选择了文本时或在快速查看模式下，光标位置不会移动。如果该参数是 FALSE，光标位置则不会被移动。

## 返回值

不使用返回值。

## 示例

下面的示例向下滚动一页。如果勾选了 **通过滚动位置移动光标** 复选框，光标也会移动相同的行数。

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

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 5.00 或之后的版本。
