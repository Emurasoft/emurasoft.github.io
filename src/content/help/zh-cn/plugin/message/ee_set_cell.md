# EE\_SET\_CELL

在指定单元格内设置文本。你能明确地发送这条消息或用 [Editor\_SetCell](../macro/editor_setcell) 内联函数。

```cpp
EE_SET_CELL
wParam = (WPARAM) (GET_CELL_INFO*) pGetCellInfo;
lParam = (LPARAM) (LPWSTR) szString;
```

## 参数

`pGetCellInfo`

指针指向 [GET\_CELL\_INFO](../structure/get_cell_info) 结构。

`szString`

指针指向要在单元格内设置的字符串。

## 返回值

如果成功，返回值为零或正数值，如果失败，返回负数值。

在快速查看模式下，除非启用了编辑，否则返回值为 E\_NOTIMPL。

## 支持版本

支持 Version 16.7 或之后的版本。
