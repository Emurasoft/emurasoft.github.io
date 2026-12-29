# EE\_LOGICAL\_TO\_SERIAL

把逻辑坐标转换为序列位置。序列位置是从整个文本的开头算起的字符的索引（从零开始）。换行符也计算在内：CR+LF 计为两个字符，仅 CR 或仅 LF 计为一个字符。你能明确地发送该消息或用 [Editor\_LogicalToSerial](../macro/editor_logicaltoserial) 内联函数。

```cpp
EE_LOGICAL_TO_SERIAL
wParam = 0;
lParam = (LPARAM) (POINT_PTR*) pptLogical
```

## 参数

`pptLogical`

指针指向一个指定要被转换的逻辑坐标的 [POINT\_PTR 结构](../structure/point_ptr)。该位置必须存在于文档中。如果位置超出行尾或文档末尾，会返回错误的值。

## 返回值

返回序列位置。
