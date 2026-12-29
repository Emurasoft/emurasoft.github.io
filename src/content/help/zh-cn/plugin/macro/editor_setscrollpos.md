# Editor\_SetScrollPos

指定滚动条位置。你能直接用该内联函数或明确地发送 [EE\_SET\_SCROLL\_POS](../message/ee_set_scroll_pos) 消息。

```cpp
void Editor_SetScrollPos( HWND hwnd, POINT_PTR* pptPos );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pptPos`

指针指向一个指定滚动条位置的 [POINT\_PTR 结构](../structure/point_ptr)。光标位置将不会被改变。`y` 是向下滚动的显示行数，`x` 是向右滚动的列数。两者都从 0 开始。如果标题行固定在顶部，请将标题行数与 `y` 相加，以得到第一个会滚动的显示行。如果其中一个为负数，则不执行任何操作。超出末尾的位置会被限制在有效范围内。

## 返回值

不使用返回值。

## 示例

下面的示例滚动到文档的开头。光标不必留在窗口内。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt = { 0, 0 };
	Editor_SetScrollPos( hwndView, &pt );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional 3.00 或之后的版本。
