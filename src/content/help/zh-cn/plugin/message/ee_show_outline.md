# EE\_SHOW\_OUTLINE

显示或隐藏大纲。你能明确地发送该消息或用 [Editor\_ShowOutline](../macro/editor_showoutline) 内联函数。

```cpp
EE_SHOW_OUTLINE
wParam = (WPARAM) (INT_PTR) nFlags;
lParam = 0;
```

## 参数

`nFlags`

指定下列值之一。

| 值 | 含义 |
| --- | --- |
| SHOW\_OUTLINE\_SHOW | 显示大纲。 |
| SHOW\_OUTLINE\_HIDE | 隐藏大纲。 |

## 返回值

不使用返回值。

如果文档以基于磁盘的模式打开（EI\_IS\_LARGE\_DOC 返回 TRUE）或处于快速查看模式，则不执行任何操作。

此设置不会被保存。激活另一个文档时，EmEditor 会重新使用该文档的配置中的设置。要保持大纲，请在 EVENT\_DOC\_SEL\_CHANGED 中发送此消息。

## 支持版本

支持 EmEditor 6.00 或之后的版本。
