# EE\_SORT

排序文档。你可以明确地发送该消息或用 [Editor\_Sort](../macro/editor_sort) 内联函数。

```cpp
EE_SORT
wParam = 0;
lParam = (LPARAM) (SORT_INFO*) pSortInfo;
```

## 参数

`pSortInfo`

指向 [SORT\_INFO](../structure/sort_info) 结构。

## 返回值

如果对行或列进行了排序，返回 S\_OK；如果没有进行任何排序，例如因为文档正在应用筛选器，返回 S\_FALSE。负值表示失败。如果指定了 SORT\_SELECTION\_ONLY 但没有选择任何内容，返回值为 E\_NO\_SELECTION；如果 `nNumOfColumns` 为 0，或者在非 CSV 文档中指定了列，返回值为 E\_INVALIDARG。在快速查看模式下，除非启用了编辑，否则返回值为 E\_NOTIMPL。

## 版本

支持 EmEditor Professional Version 16.4 或之后的版本。
