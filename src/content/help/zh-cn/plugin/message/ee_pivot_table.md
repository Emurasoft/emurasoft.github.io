# EE\_PIVOT\_TABLE

在 CSV 文档中创建数据透视表。你能明确地发送该消息或用 [Editor\_PivotTable](../macro/editor_pivottable) 内联函数。

```cpp
EE_PIVOT_TABLE
wParam = (WPARAM)(PIVOT_TABLE_INFO*)pInfo;
lParam = 0;
```

## 参数

`pInfo`

指定指向 [PIVOT\_TABLE\_INFO](../structure/pivot_table_info) 结构的指针。

## 返回值

如果失败，则返回值为负值。

在快速查看模式下，返回值为 E\_NOTIMPL。

## 支持版本

支持 EmEditor Professional 21.4 或之后的版本。
