# EE\_SET\_OUTLINE\_ARRAY

为指定的多行设置大纲级别。你能明确地发送该消息或用
[Editor\_SetOutlineArray](../macro/editor_setoutlinearray) 内联函数。

```cpp
EE_SET_OUTLINE_ARRAY
wParam = (WPARAM) 0;
lParam = (LPARAM) (OUTLINE_ARRAY_INFO*) pOutlineArrayInfo;
```

## 参数

`pOutlineArrayInfo`

指针指向一个 [OUTLINE\_ARRAY\_INFO](../structure/outline_array_info) 结构。

## 返回值

如果没有变更，返回值是 FALSE。否则，返回值是 TRUE。以基于磁盘的模式打开（EI\_IS\_LARGE\_DOC 返回 TRUE）或处于快速查看模式的文档不会被更改。

如果 EmEditor 的大纲栏或大纲导航已打开，EmEditor 会自行计算级别，并替换你设置的级别。

## 支持版本

支持 EmEditor 13 或之后的版本。
