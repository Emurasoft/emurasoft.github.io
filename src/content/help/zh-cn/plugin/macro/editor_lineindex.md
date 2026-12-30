# Editor\_LineIndex

检索在 EmEditor 中一个指定行的第一个字符的字符索引。字符索引是从编辑控件的开头算起的字符的索引（从零开始）。你能直接用该内联函数或明确地发送 [EE\_LINE\_INDEX](../message/ee_line_index)
消息。

```cpp
UINT_PTR Editor_LineIndex( HWND hwnd, BOOL bLogical, UINT_PTR yLine );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`bLogical`

如果行号使用逻辑坐标，请指定 TRUE。如果行号使用显示坐标，请指定 FALSE。

`yLine`

指定从零开始的行号。-1 代表当前行（光标所在行）的行号。如果指定 -1，则无论 `bLogical` 如何，都使用包含光标的逻辑行。

## 返回值

返回值是在 `yLine` 参数中指定的行的字符索引。在 Version 26.5.3 及更早的版本中，在快速查看模式下，即使使用显示坐标，也会计入被筛选隐藏的行。

## 示例

下面的示例以从文档开头算起的字符数显示光标的位置。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	const UINT_PTR nLineStart = Editor_LineIndex( hwndView, TRUE, pt.y );

	WCHAR sz[80];
	swprintf_s( sz, L"The line begins at %Iu, and the cursor is at %Iu.", nLineStart, nLineStart + pt.x );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
