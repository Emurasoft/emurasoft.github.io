# EE\_GET\_SCROLL\_POS

检索滚动条的当前位置。你能明确地发送该消息或用
[Editor\_GetScrollPos](../macro/editor_getscrollpos)
内联函数。

```cpp
EE_GET_SCROLL_POS
wParam = 0;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## 参数

`pptPos`

指针指向一个会接收滚动条位置的 [POINT\_PTR 结构](../structure/point_ptr)。`y` 是向下滚动的显示行数，`x` 是向右滚动的列数。两者都从 0 开始。如果标题行固定在顶部，请将标题行数与 `y` 相加，以得到第一个会滚动的显示行。

## 返回值

不使用返回值。
