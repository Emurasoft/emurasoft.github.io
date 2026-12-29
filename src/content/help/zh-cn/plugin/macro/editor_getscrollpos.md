# Editor\_GetScrollPos

检索滚动条的当前光标位置。你能直接用该内联函数或明确地发送
[EE\_GET\_SCROLL\_POS](../message/ee_get_scroll_pos)
消息。

```cpp
void Editor_GetScrollPos( HWND hwnd, POINT_PTR* pptPos );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pptPos`

指针指向一个会接收滚动条位置的 [POINT\_PTR 结构](../structure/point_ptr)。

## 返回值

不使用返回值。

## 示例

下面的示例将文档向下滚动 10 行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetScrollPos( hwndView, &pt );
	pt.y += 10;
	Editor_SetScrollPos( hwndView, &pt );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
