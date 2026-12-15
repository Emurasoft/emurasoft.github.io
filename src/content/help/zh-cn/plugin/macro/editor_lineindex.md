# Editor\_LineIndex

检索在 EmEditor 中一个指定行的第一个字符的字符索引。一个字符索引是以零为初始值的编辑控件起始处的字符的索引。你能直接用该内联函数或明确地发送 [EE\_LINE\_INDEX](../message/ee_line_index)
消息。

```cpp
UINT_PTR Editor_LineIndex( HWND hwnd, BOOL bLogical, UINT_PTR yLine );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`bLogical`

指定 TRUE，如果行号是按逻辑坐标标示。指定 FALSE，如果行号是按显示坐标标示。

`yLine`

指定从零开始的行号。-1 代表当前行（光标所在行）的行号。如果指定 -1，则无论 `bLogical` 如何，都使用包含光标的逻辑行。

## 返回值

返回值是在 `yLine` 参数中指定的行的字符索引。
