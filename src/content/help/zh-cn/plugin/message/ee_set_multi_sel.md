# EE\_SET\_MULTI\_SEL

当存在多个选区时，设置指定选区的信息。你能明确地发送该消息或用
[Editor\_SetMultiSel](../macro/editor_setmultisel) 内联函数。

```cpp
EE_SET_MULTI_SEL
wParam = (WPARAM) (UINT_PTR) iSel;
lParam = (LPARAM) (const SEL_INFO*) pSelInfo;
```

## 参数

`iSel`

要设置其信息的选区的索引（从零开始）。选区从文档顶部开始按顺序排列。

`pSelInfo`

指针指向
[SEL\_INFO](../structure/sel_info) 结构。

## 返回值

如果设置了指定选区的信息，则为 TRUE。如果选区不是多重选择模式或函数中发生错误，则返回值为 FALSE。在快速查看模式下，返回值也为 FALSE。如果新选区与另一个选区重叠，它们会合并，选区的数目会减少。如果将一个选区移动到另一个选区的另一侧，索引会改变。

## 支持版本

支持 Version 20.2 或之后的版本。
