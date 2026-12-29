# EE\_GET\_MULTI\_SEL

当存在多个选区时，检索一个指定选区的信息。你能明确地发送该消息或用 [Editor\_GetMultiSel](../macro/editor_getmultisel) 内联函数。

```cpp
EE_GET_MULTI_SEL
wParam = (WPARAM) (UINT_PTR) iSel;
lParam = (LPARAM) (SEL_INFO*) pSelInfo;
```

## 参数

`iSel`

要检索信息的选区的索引（从零开始）。选区从文档顶部开始按顺序排列。如果数值是 -1，那么选区的数目会被返回。如果不存在多个选区，即使选择了文本，该数目也是 0。在这种情况下，请使用 [Editor\_GetSelStart](../macro/editor_getselstart) 和 [Editor\_GetSelEnd](../macro/editor_getselend)。

`pSelInfo`

指针指向
[SEL\_INFO](../../plugin/structure/sel_info) 结构。

## 返回值

如果 `iSel` 是 -1，返回值是选区的数目。否则，如果检索到指定选区的信息，返回值是 TRUE。如果不是多重选择模式或者函数发生错误，返回值是 FALSE。

## 支持版本

支持 Version 13.00 或之后的版本。
