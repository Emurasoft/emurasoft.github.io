# EE\_GET\_ANCHOR\_POS

检索选区的原点。你能明确地发送该消息或用 [Editor\_GetAnchorPos](../macro/editor_getanchorpos) 内联函数。

```cpp
EE_GET_ANCHOR_POS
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

`pptPos`

指针指向一个会接收选区原点的 [POINT\_PTR 结构](../structure/point_ptr)。如果没有选择任何内容，则返回光标位置。

## 返回值

不使用返回值。

## 支持版本

支持 EmEditor 4.03 或之后的版本。
