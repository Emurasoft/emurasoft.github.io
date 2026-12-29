# EE\_GET\_SEL\_START

检索选区的开始字符位置。你能明确地发送该消息或用
[Editor\_GetSelStart](../macro/editor_getselstart)
内联函数。

```cpp
EE_GET_SEL_START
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
| POS\_CELL\_LOGICAL | CSV 单元格单位（逻辑坐标） |
| POS\_CELL\_VIEW | CSV 单元格单位（显示坐标） |

所有位置都从 0 开始。使用 POS\_CELL\_LOGICAL 和 POS\_CELL\_VIEW 时，`x` 是 CSV 的列，`y` 是行。

`pptPos`

指针指向一个会接收选区的开始字符位置的 [POINT\_PTR 结构](../structure/point_ptr)。如果没有选择任何内容，则返回光标位置。如果存在多个选区，则返回第一个选区的开头和最后一个选区的末尾。要检索每个选区，请使用 [Editor\_GetMultiSel](../macro/editor_getmultisel)。

在单元格选择模式下，请使用 POS\_CELL\_LOGICAL 或 POS\_CELL\_VIEW 检索所选的第一个和最后一个单元格。使用其他值时，返回光标位置。

## 返回值

不使用返回值。
