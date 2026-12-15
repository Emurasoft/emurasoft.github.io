# EE\_GET\_SEL\_END

检索选区的结尾字符位置。你能明确地发送该消息或用
[Editor\_GetSelEnd](../macro/editor_getselend) 内联函数。

```cpp
EE_GET_SEL_END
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

`pptPos`

指针指向一个会接收选区的结尾字符位置的 [POINT\_PTR 结构](../structure/point_ptr)。

## 返回值

不使用返回值。
