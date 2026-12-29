# EE\_GET\_LINES

检索指定文档的行数。你能明确地发送该消息或用 [Editor\_DocGetLines](../macro/editor_docgetlines) 内联函数或 [Editor\_GetLines](../macro/editor_getlines) 内联函数。

```cpp
EE_GET_LINES
wParam = (WPARAM) MAKEWPARAM(nLogical, iDoc+1);
lParam = hDoc;
```

## 参数

`nLogical`

指定下列值之一。

| 值 | 含义 |
| --- | --- |
| POS\_VIEW | 显示坐标 |
| POS\_LOGICAL\_A | 逻辑坐标（把双字节字符计为两个） |
| POS\_LOGICAL\_W | 逻辑坐标（把双字节字符计为一个） |

`iDoc`

指定目标文档的标签页的索引。如果该标签页的拆分窗口中有两个文档，则以活动文档为目标。应当在 wParam 的高字处指定一个以 1 为基准的索引。如果 wParam 的高字处指定了 0，那么当前活动的文档就会成为目标文档。

`hDoc`

（可选）指定目标文档的句柄。如果指定此参数，iDoc 必须为 0。

## 返回值

返回在 EmEditor 中的行数。如果最后的一行以回车结尾，那么最后的一行也会被算在内。如果文本为空，返回 1。
