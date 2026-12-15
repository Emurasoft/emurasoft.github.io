# Editor\_LineFromChar

检索包含指定字符索引（序列位置）的行的索引。一个字符索引是以零为初始值的整个文本起始处的字符的索引。你能直接用该内联函数或明确地发送
[EE\_LINE\_FROM\_CHAR](../message/ee_line_from_char)
消息。

```cpp
UINT_PTR Editor_LineFromChar( HWND hwnd, int nLogical, UINT_PTR nSerialIndex );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nLogical`

指定下列值之一。

| 值 | 含义 |
| --- | --- |
| POS\_VIEW | 显示坐标 |
| POS\_LOGICAL\_A | 逻辑坐标（把双字节字符计为两个） |
| POS\_LOGICAL\_W | 逻辑坐标（把双字节字符计为一个） |

`nSerialIndex`

指定被包含在要被检索的行号中的字符的字符索引。如果参数是 -1，EE\_LINE\_FROM\_CHAR
检索当前行（光标所在行）的行号。

## 返回值

返回值是从零开始的、包含由 `nSerialIndex` 指定的字符索引的行号。
