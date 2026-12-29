# EE\_EDIT\_COLUMN

移动，复制，删除，合并，或选择当前 CSV 文档中的指定列。你能明确地发送该消息或用 [Editor\_EditColumn](../macro/editor_editcolumn) 内联函数。

```cpp
EE_EDIT_COLUMN
wParam = (WPARAM)(EDIT_COLUMN_INFO*)pInfo;
lParam = 0;
```

## 参数

`pInfo`

指定指针指向 [EDIT\_COLUMN\_INFO](../structure/edit_column_info) 结构。操作由该结构的标志指定，其中包括用第一个非空值合并列（COLUMN\_COALESCE）和选择列（COLUMN\_SELECT 或 COLUMN\_SELECT\_NO\_HEADINGS）。

## 返回值

如果消息成功，返回值为 S\_OK；如果列未被移动或复制（例如，`iColumnTo` 位于该范围内），返回值为 S\_FALSE；如果失败，返回值为错误值。

在快速查看模式下，除非启用了编辑或操作是选择列，否则返回值为 E\_NOTIMPL。

## 版本

支持 EmEditor Professional 19.7 或之后的版本。
