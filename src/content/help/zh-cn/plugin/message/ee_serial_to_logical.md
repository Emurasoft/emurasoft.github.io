# EE\_SERIAL\_TO\_LOGICAL

把序列位置转换为逻辑坐标。序列位置是从整个文本的开头算起的字符的索引（从零开始）。换行符也计算在内：CR+LF 计为两个字符，仅 CR 或仅 LF 计为一个字符。你能明确地发送该消息或用 [Editor\_SerialToLogical](../macro/editor_serialtological) 内联函数。

```cpp
EE_SERIAL_TO_LOGICAL
wParam = (WPARAM) (UINT_PTR) nSerial;
lParam = (LPARAM) (POINT_PTR*) pptLogical;
```

## 参数

`nSerial`

指定一个要被转换的序列位置。如果该位置超出文本末尾，则返回文本末尾的坐标。

`pptLogical`

指针指向一个将接收转换后的逻辑坐标的 [POINT\_PTR 结构](../structure/point_ptr)。

## 返回值

不使用返回值。
