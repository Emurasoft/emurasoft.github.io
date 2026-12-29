# EE\_GET\_FILTER

检索当前文档的筛选字符串及设定。你能明确地发送该消息或用 [Editor\_GetFilter](../macro/editor_getfilter) 内联函数。

```cpp
EE_GET_FILTER
wParam = (WPARAM) (FILTER_INFO_EX*) pFilterInfo;
lParam = (LPARAM)(int)iFilter;
```

## 参数

`pFilterInfo`

指针指向 [FILTER\_INFO\_EX](../structure/filter_info_ex) 结构。必须将 `cbSize` 成员设置为 `sizeof(FILTER_INFO_EX)`。

`iFilter`

指定你要检索的字符串及其设定的筛选器的索引，或指定 -1 来获取筛选器的数目。

## 返回值

如果 iFilter 是 0 或更大的数字并且消息成功，返回值为 TRUE。如果 iFilter 是 -1，返回值是筛选器的数目。这个数目包括未应用的筛选器，例如中止筛选后其字符串仍保留在筛选工具栏中的筛选器。如果 `cbSize` 成员无效或筛选工具栏尚未创建，返回值是 0。

## 版本

支持 EmEditor Professional Version 16.0 或之后的版本。
