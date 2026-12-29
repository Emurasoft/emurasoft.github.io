# EE\_SET\_OUTLINE\_LEVEL

为指定的逻辑行设置大纲级别。你能明确地发送该消息或用 [Editor\_SetOutlineLevel](../macro/editor_setoutlinelevel) 内联函数。

```cpp
EE_SET_OUTLINE_LEVEL
wParam = (WPARAM) (INT_PTR) nLogicalLine;
lParam = (LPARAM) (int) nLevel;
```

## 参数

`nLogicalLine`

指定一个从零开始的逻辑行。

`nLevel`

指定一个大纲级别。第一级为 0，最大级别为 31。

## 返回值

返回值是旧的指定逻辑行的大纲级别。如果发生错误，返回值是 -1。如果文档以基于磁盘的模式打开（EI\_IS\_LARGE\_DOC 返回 TRUE）或处于快速查看模式，也会发生错误。

如果 EmEditor 的大纲栏或大纲导航已打开，EmEditor 会自行计算级别，并替换你设置的级别。

## 支持版本

支持 EmEditor 6.00 或之后的版本。
