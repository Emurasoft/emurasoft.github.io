# EE\_LINE\_INDEX

检索在 EmEditor 中一个指定行的第一个字符的字符索引。字符索引是从编辑控件的开头算起的字符的索引（从零开始）。你能明确地发送该消息或用 [Editor\_LineIndex](../macro/editor_lineindex) 内联函数。

```cpp
EE_LINE_INDEX
wParam = (WPARAM) (BOOL) bLogical;
lParam = (LPARAM) (UINT_PTR) yLine;
```

## 参数

`bLogical`

如果行号使用逻辑坐标，请指定 TRUE。如果行号使用显示坐标，请指定 FALSE。

`yLine`

指定从零开始的行号。-1 代表当前行（光标所在行）的行号。如果指定 -1，则无论 `bLogical` 如何，都使用包含光标的逻辑行。

## 返回值

返回值是在 `yLine` 参数中指定的行的字符索引。在 Version 26.5.3 及更早的版本中，在快速查看模式下，即使使用显示坐标，也会计入被筛选隐藏的行。
