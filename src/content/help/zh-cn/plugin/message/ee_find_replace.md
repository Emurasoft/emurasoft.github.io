# EE\_FIND\_REPLACE

搜索或替换一个字符串。你能明确地发送该消息或用 [Editor\_FindReplace](../macro/editor_findreplace) 或 [Editor\_BatchFindReplace](../macro/editor_batchfindreplace) 内联函数。

```cpp
EE_FIND_REPLACE
wParam = (WPARAM) (BATCH_INFO*) pBatchInfo;
lParam = (LPARAM) (FIND_REPLACE_INFO*) pFindReplaceInfo;
```

## 参数

`pBatchInfo`

指针指向 [BATCH\_INFO 结构](../structure/batch_info)。如果没有指定批处理搜索，此参数可以是 NULL。

`pFindReplaceInfo`

指针指向 [FIND\_REPLACE\_INFO 结构](../structure/find_replace_info)。如果 pBatchInfo 不是 NULL，此参数能指定 FIND\_REPLACE\_INFO 结构的数组。

## 返回值

如果找到搜索字符串，返回 S\_OK。如果找不到则返回 S\_FALSE。但是，如果指定了 FLAG\_REPLACE\_ALL、FLAG\_FIND\_COUNT、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_BOOKMARK 或 FLAG\_FIND\_EXTRACT，即使找不到字符串也会返回 S\_OK。此时请检查匹配数。如果发生错误，返回值是负数。如果一个用户取消搜索，负数值包含 E\_ABORT，如果发生严重错误，返回 E\_FAIL。如果结构的 `cbSize` 成员无效，或者指定了批量替换而没有指定 FLAG\_REPLACE\_ALL，也会返回 E\_FAIL。如果指定的标志不能一起使用，则返回 E\_INVALIDARG。如果指定了 FLAG\_FIND\_SELECT\_ALL 但禁用了多重选区，也会返回 E\_INVALIDARG。如果指定了 FLAG\_FIND\_SEL\_ONLY 但没有选择任何内容，返回 E\_NO\_SELECTION。在快速查看模式下，如果指定了用来替换的字符串，除非启用了编辑，否则返回值为 E\_NOTIMPL。如果指定了 FLAG\_FIND\_INSERT\_COLUMN、FLAG\_FIND\_NUMBER\_RANGE、FLAG\_FIND\_FUZZY 或 FLAG\_FIND\_LINK\_FILE，也会返回 E\_NOTIMPL。

## 版本

支持 Version 15.7 或之后的版本。
