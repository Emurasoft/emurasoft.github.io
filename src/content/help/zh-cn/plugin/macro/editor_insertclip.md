# Editor\_InsertClip

在剪贴板记录上的指定位置处插入文本。你能直接用该内联函数或明确地发送 [EE\_CLIP\_HISTORY](../message/ee_clip_history)
消息。

```cpp
UINT Editor_InsertClip( HWND hwnd, LPCWSTR pszText, UINT iPos, UINT nFlags );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pszText`

指定要插入的文本。

`iPos`

指定在剪贴板记录中插入文本的位置。如果该位置不存在，文本会添加到末尾。

`nFlags`

指定要插入的文本的格式。如果 `iPos` 为 0，剪贴板的内容也会被剪贴板记录的第一项替换。要避免这种情况，请组合 CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP。

| 值 | 含义 |
| --- | --- |
| SEL\_TYPE\_CHAR | 剪贴板格式是标准文本。 |
| SEL\_TYPE\_LINE | 剪贴板格式是文本行。 |
| SEL\_TYPE\_BOX | 剪贴板格式是文本的垂直选区。 |
| SEL\_TYPE\_CELL | 剪贴板格式是 CSV 文档的单元格。 |

## 返回值

返回值是剪贴板记录上的新文本被插入的位置处。如果消息失败，返回值是 -1。

## 支持版本

支持 EmEditor 9.00 或之后的版本。
