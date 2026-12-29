# EE\_FILTER

用指定字符串和设定筛选文档。你能明确地发送这条消息或用 [Editor\_Filter](../macro/editor_filter) 内联函数。

```cpp
EE_FILTER
wParam = (WPARAM) (FILTER_INFO_EX*) pFilterInfo;
lParam = 0;
```

## 参数

`pFilterInfo`

指针指向 [FILTER\_INFO\_EX](../structure/filter_info_ex) 结构。

## 返回值

返回值是与筛选器相匹配的行数。如果没有剩余的筛选器，例如指定字符串是一个空字符串，并且 FLAG\_FIND\_BOOKMARKED\_ONLY、FLAG\_FIND\_UNBOOKMARKED\_ONLY、FLAG\_FIND\_MATCH\_NL 和 FLAG\_FIND\_WHOLE\_STRING 都没有指定，那么返回值是 -1。如果发生错误，例如正则表达式有语法错误，返回值也是 -1。如果指定的是 FLAG\_FIND\_CONTINUE，那返回值是 0。

## 支持版本

支持 EmEditor 14.7 或之后的版本。
