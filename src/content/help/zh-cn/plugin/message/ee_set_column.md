# EE\_SET\_COLUMN

在 CSV 模式中设置一列文本。你能明确地发送这条消息或用 [Editor\_SetColumn](../macro/editor_setcolumn) 内联函数。

```cpp
EE_SET_COLUMN
wParam = (WPARAM) 0;
lParam = (LPARAM) (COLUMN_STRUCT*) pColumnStruct;
```

## 参数

`pColumnStruct`

指针指向 [COLUMN\_STRUCT](../structure/column_struct) 结构。

## 返回值

如果成功，返回值为零或正数值，如果失败，返回负数值。

在快速查看模式下，除非启用了编辑，否则返回值为 E\_NOTIMPL。

## 支持版本

支持 Version 16.7 或之后的版本。
