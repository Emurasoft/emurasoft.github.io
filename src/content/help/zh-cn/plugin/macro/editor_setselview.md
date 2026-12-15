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
