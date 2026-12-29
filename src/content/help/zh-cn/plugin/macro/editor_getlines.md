# Editor\_GetLines

检索当前文档的行数。你能直接用该内联函数或明确地发送 [EE\_GET\_LINES](../message/ee_get_lines) 消息。

```cpp
UINT_PTR Editor_GetLines( HWND hwnd, int nLogical );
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

## 返回值

返回在 EmEditor 中的行数。如果最后的一行以回车结尾，那么最后的一行也会被算在内。如果文本为空，返回 1。

## 示例

下面的示例显示文档的行数。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu lines", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
