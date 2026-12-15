# Editor\_SetScrollPos

指定滚动栏位置。你能直接用该内联函数或明确地发送 [EE\_SET\_SCROLL\_POS](../message/ee_set_scroll_pos) 消息。

```cpp
void Editor_SetScrollPos( HWND hwnd, POINT_PTR* pptPos );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pptPos`

指针指向一个指定滚动栏位置的 [POINT\_PTR 结构](../structure/point_ptr)。光标位置将不会被改变。

## 返回值

不使用返回值。

## 支持版本

支持 EmEditor Professional 3.00 或之后的版本。
