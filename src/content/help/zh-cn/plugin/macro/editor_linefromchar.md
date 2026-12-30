# Editor\_LineFromChar

检索包含指定字符索引（序列位置）的行的索引。字符索引是从整个文本的开头算起的字符的索引（从零开始）。换行符也计算在内：CR+LF 计为两个字符，仅 CR 或仅 LF 计为一个字符。你能直接用该内联函数或明确地发送 [EE\_LINE\_FROM\_CHAR](../message/ee_line_from_char) 消息。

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

指定要检索其行号的行中所包含的字符的字符索引。如果参数是 -1，EE\_LINE\_FROM\_CHAR
检索当前行（光标所在行）的行号。

## 返回值

返回值是从零开始的、包含由 `nSerialIndex` 指定的字符索引的行号。在 Version 26.5.3 及更早的版本中，在快速查看模式下，即使使用显示坐标，也会计入被筛选隐藏的行。

## 示例

下面的示例显示文档中第 1,000 个字符所在行的行号。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 两个编号都从 0 开始。
	const UINT_PTR y = Editor_LineFromChar( hwndView, POS_LOGICAL_W, 999 );
	WCHAR sz[80];
	swprintf_s( sz, L"The 1,000th character is on line %Iu.", y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
