# EE\_GET\_CELL

在指定单元格内检索 Unicode 文本。你能明确地发送这条消息或用 [Editor\_GetCell](../macro/editor_getcell) 内联函数。

```cpp
EE_GET_CELL
wParam = (WPARAM) (GET_CELL_INFO*) pGetCellInfo;
lParam = (LPARAM) (LPWSTR) szString;
```

## 参数

`pGetCellInfo`

指针指向 [GET\_CELL\_INFO](../structure/get_cell_info) 结构。

`szString`

指针指向要接收文本的缓冲区。

## 返回值

无论 _pGetCellInfo->cch_ 是否为零，返回值都是一个缓冲区能接收文本的必需的大小，以字符为单位。如果 _pGetCellInfo->iColumn_ 是 -1，返回值是列数；如果文档不在 CSV 模式下，则为 0。如果该行或该列不存在，返回值是 0。在快速查看模式下，只计算到目前为止已显示过的列，并且无法检索其他列。如果缓冲区太小，文本会被截断。在 Version 26.5.3 及更早的版本中，如果指定了 CELL\_INCLUDE\_QUOTES 或 CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER，此时文本为空。

## 支持版本

支持 Version 14.7 或之后的版本。
