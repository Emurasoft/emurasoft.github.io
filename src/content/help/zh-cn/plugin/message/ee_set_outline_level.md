# EE\_SET\_OUTLINE\_LEVEL

为指定的逻辑行设置大纲级别。你能明确地发送该消息或用 [Editor\_SetOutlineLevel](../macro/editor_setoutlinelevel) 内联函数。

```cpp
EE_SET_OUTLINE_LEVEL
wParam = (WPARAM) (INT_PTR) nLogicalLine;
lParam = (LPARAM) (int) nLevel;
```

## 参数

`nLogicalLine`

指定一个逻辑行。

`nLevel`

指定一个大纲级别。最大级别为 63。如果指定更大的值，则使用 63。

## 返回值

返回值是旧的指定逻辑行的大纲级别。如果发生错误，返回值是 -1。如果文档非常大（EI\_IS\_LARGE\_DOC 返回 TRUE），也会发生错误。

## 支持版本

支持 EmEditor 6.00 或之后的版本。
