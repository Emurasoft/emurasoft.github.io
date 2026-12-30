# EE\_GET\_COLUMN

在 CSV 模式中检索一列文本。你能明确地发送这条消息或用 [Editor\_GetColumn](../macro/editor_getcolumn) 内联函数。

```cpp
EE_GET_COLUMN
wParam = (WPARAM) 0;
lParam = (LPARAM) (COLUMN_STRUCT*) pColumnStruct;
```

## 参数

`pColumnStruct`

指针指向 [COLUMN\_STRUCT](../structure/column_struct) 结构。

## 返回值

如果成功，返回值是检索文本所需的缓冲区大小（字符数，包括终止空字符）；如果失败，返回值为负值。返回值可以大于检索文本的确切大小。在快速查看模式下，只能检索到目前为止已显示过的列；如果文本超过 67,108,864 个字符，消息也会失败。在 Version 26.5.3 及更早的版本中，对于其他列，返回的是空字符串，而不是错误。

## 支持版本

支持 Version 16.8 或之后的版本。
