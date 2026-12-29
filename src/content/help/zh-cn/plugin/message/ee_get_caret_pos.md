# EE\_GET\_CARET\_POS

检索当前光标位置。你能明确地发送该消息或用 [Editor\_GetCaretPos](../macro/editor_getcaretpos) 内联函数。

```cpp
EE_GET_CARET_POS
wParam = (WPARAM) (int) nLogical;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## 参数

`nLogical`

指定下列值之一。

| 值 | 含义 |
| --- | --- |
| POS\_VIEW | 显示坐标 |
| POS\_LOGICAL\_A | 逻辑坐标（把双字节字符计为两个） |
| POS\_LOGICAL\_W | 逻辑坐标（把双字节字符计为一个） |
| POS\_CELL\_LOGICAL | CSV 单元格单位（逻辑） |
| POS\_CELL\_VIEW | CSV 单元格单位（显示） |

所有位置都从 0 开始。使用 POS\_CELL\_LOGICAL 和 POS\_CELL\_VIEW 时，`x` 是 CSV 的列，`y` 是行。

使用 POS\_VIEW，POS\_LOGICAL\_A 或 POS\_LOGICAL\_W 时，还可以组合下列标志之一。

| 值 | 含义 |
| --- | --- |
| POS\_WANT\_X | 返回光标位置的 x 坐标。 |
| POS\_WANT\_Y | 返回光标位置的 y 坐标。 |

`pptPos`

指针指向一个会接收当前光标位置的 [POINT\_PTR 结构](../structure/point_ptr)。此参数不能为 NULL。

## 返回值

如果 `nLogical` 包含 POS\_WANT\_X 或 POS\_WANT\_Y，返回值是光标位置的 x 或 y 坐标（在快速查看模式下为 0）。否则，不使用返回值。
