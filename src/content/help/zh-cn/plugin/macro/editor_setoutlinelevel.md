# Editor\_SetOutlineLevel

为指定的逻辑行设置大纲级别。你能直接用该内联函数或明确地发送 [EE\_SET\_OUTLINE\_LEVEL](../message/ee_set_outline_level) 消息。

```cpp
int Editor_SetOutlineLevel( HWND hwnd, INT_PTR nLogicalLine, int nLevel );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nLogicalLine`

指定一个从零开始的逻辑行。

`nLevel`

指定一个大纲级别。第一级为 0，最大级别为 31。要显示级别，请在设置级别之后调用 [`Editor_ShowOutline`](editor_showoutline)。

## 返回值

返回值是旧的指定逻辑行的大纲级别。如果发生错误，返回值是 -1。如果文档以基于磁盘的模式打开（EI\_IS\_LARGE\_DOC 返回 TRUE）或处于快速查看模式，也会发生错误。

如果 EmEditor 的大纲栏或大纲导航已打开，EmEditor 会自行计算级别，并替换你设置的级别。

## 示例

下面的示例为文本创建大纲：`# ` 开始一个部分，`## ` 开始一个子部分。如果下一行的级别数值更大，则可以折叠该行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{

	int nLevel = 0;   // 上一个标题下方文本的级别
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		WCHAR sz[8] = { 0 };
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		gli.cch = _countof( sz );   // 只需要行的开头
		Editor_GetLineW( hwndView, &gli, sz );
		if( wcsncmp( sz, L"# ", 2 ) == 0 ){
			Editor_SetOutlineLevel( hwndView, y, 0 );
			nLevel = 1;
		}
		else if( wcsncmp( sz, L"## ", 3 ) == 0 ){
			Editor_SetOutlineLevel( hwndView, y, 1 );
			nLevel = 2;
		}
		else {
			Editor_SetOutlineLevel( hwndView, y, nLevel );
		}
	}
	Editor_ShowOutline( hwndView, SHOW_OUTLINE_SHOW );   // displays the new levels
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 6.00 或之后的版本。
