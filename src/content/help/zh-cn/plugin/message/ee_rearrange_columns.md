# EE\_REARRANGE\_COLUMNS

重排 CSV 列。你能明确地发送该消息或用 [Editor\_RearrangeColumns](../macro/editor_rearrangecolumns) 内联函数。

```cpp
EE_REARRANGE_COLUMNS
wParam = (WPARAM) (REARRANGE_COLUMNS_INFO*)pInfo;
lParam = 0;
```

## 参数

`pInfo`

指定指针指向 [REARRANGE\_COLUMNS\_INFO](../structure/rearrange_columns_info) 结构。`cbSize` 成员必须为 sizeof(REARRANGE\_COLUMNS\_INFO)。

## 返回值

返回值是 HRESULT。如果消息成功，则返回值为 S\_OK（零）。如果消息失败，则返回值为错误值。在快速查看模式下，除非启用了编辑，否则返回值为 E\_NOTIMPL。如果某一行缺少任何一个指定的列，则消息失败。在 Version 26.5.3 及更早的版本中，消息失败时，该行之前的行已经重新排列；如果使用了筛选，隐藏的行也会被更改。

## 版本

支持 EmEditor Professional v22.1 或之后的版本。
