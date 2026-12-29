# EE\_GET\_OUTLINE\_LEVEL

检索指定逻辑行的大纲级别。你能明确地发送该消息或用 [Editor\_GetOutlineLevel](../macro/editor_getoutlinelevel) 内联函数。

```cpp
EE_GET_OUTLINE_LEVEL
wParam = (WPARAM) (INT_PTR) nLogicalLine;
lParam = 0;
```

## 参数

`nLogicalLine`

指定一个从零开始的逻辑行。

## 返回值

返回值是指定逻辑行的大纲级别。如果发生错误，返回值是 -1。如果文档以基于磁盘的模式打开（EI\_IS\_LARGE\_DOC 返回 TRUE）或处于快速查看模式，也会发生错误。

## 支持版本

支持 EmEditor 6.00 或之后的版本。
