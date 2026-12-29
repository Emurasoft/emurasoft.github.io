# EE\_SET\_MULTI\_SEL

当多个选取内容可用时，设置指定的选取内容的信息。你能明确地发送该消息或用
[Editor\_SetMultiSel](../macro/editor_setmultisel) 内联函数。

```cpp
EE_SET_MULTI_SEL
wParam = (WPARAM) (UINT_PTR) iSel;
lParam = (LPARAM) (const SEL_INFO*) pSelInfo;
```

## 参数

`iSel`

将设置其信息的选取内容的索引。

`pSelInfo`

指针指向
[SEL\_INFO](../structure/sel_info) 结构。

## 返回值

如果设置了指定的选取内容信息，则为 TRUE。如果选取内容不是多选模式或函数中发生错误，则返回值为 FALSE。在快速查看模式下，返回值也为 FALSE。

## 支持版本

支持 Version 20.2 或之后的版本。
