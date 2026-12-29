# Editor\_GetOutlineLevel

检索指定逻辑行的大纲级别。你能直接用该内联函数或明确地发送 [EE\_GET\_OUTLINE\_LEVEL](../message/ee_get_outline_level) 消息。

```cpp
int Editor_GetOutlineLevel( HWND hwnd, INT_PTR nLogicalLine );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nLogicalLine`

指定一个从零开始的逻辑行。

## 返回值

返回值是指定逻辑行的大纲级别。如果发生错误，返回值是 -1。如果文档以基于磁盘的模式打开（EI\_IS\_LARGE\_DOC 返回 TRUE）或处于快速查看模式，也会发生错误。

## 示例

下面的示例显示当前行的大纲级别。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"Level: %d", Editor_GetOutlineLevel( hwndView, pt.y ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 6.00 或之后的版本。
