# Editor\_SetOutlineArray

为指定的多行设置大纲级别。你能直接用该内联函数或明确地发送
[EE\_SET\_OUTLINE\_ARRAY](../message/ee_set_outline_array) 消息。

```cpp
BOOL Editor_SetOutlineArray( HWND hwnd, INT_PTR nStartLine, INT_PTR nCount, BYTE* pLevelData );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nStartLine`

指定开始设置大纲级别的逻辑行（从零开始）。

`nCount`

指定多行的行数。

`pLevelData`

指定一个决定大纲级别的字节数组。第一级为 0，最大级别为 31。

## 返回值

如果没有变更，返回值是 FALSE。否则，返回值是 TRUE。以基于磁盘的模式打开（EI\_IS\_LARGE\_DOC 返回 TRUE）或处于快速查看模式的文档不会被更改。

如果 EmEditor 的大纲栏或大纲导航已打开，EmEditor 会自行计算级别，并替换你设置的级别。

## 示例

下面的示例一次设置前四行的大纲级别。第一行和第三行可以折叠。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	BYTE aLevels[] = { 0, 1, 0, 1 };
	Editor_SetOutlineArray( hwndView, 0, _countof( aLevels ), aLevels );
	Editor_ShowOutline( hwndView, SHOW_OUTLINE_SHOW );   // displays the new levels
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 13 或之后的版本。
