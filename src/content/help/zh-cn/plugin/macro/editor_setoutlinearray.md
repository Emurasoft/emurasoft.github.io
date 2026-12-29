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

指定多行的首行。

`nCount`

指定多行的行数。

`pLevelData`

指定决定大纲级别的字节数组。

## 返回值

返回值是 FALSE 如果没有变更。否则，返回值是 TRUE。非常大的文档（EI\_IS\_LARGE\_DOC 返回 TRUE）不会被更改。

## 示例

下面的示例一次设置前四行的大纲级别。第一行和第三行可以折叠。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ShowOutline( hwndView, SHOW_OUTLINE_SHOW );
	BYTE aLevels[] = { 0, 1, 0, 1 };
	Editor_SetOutlineArray( hwndView, 0, _countof( aLevels ), aLevels );
	Editor_Redraw( hwndView, TRUE );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 13 或之后的版本。
