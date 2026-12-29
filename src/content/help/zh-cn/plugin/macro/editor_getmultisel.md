# Editor\_GetMultiSel

当存在多个选区时，检索一个指定选区的信息。你能直接用该内联函数或明确地发送 [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) 消息。

```cpp
UINT_PTR Editor_GetMultiSel( HWND hwnd, UINT_PTR iSel, SEL_INFO* pSelInfo );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iSel`

要检索信息的选区的索引（从零开始）。选区从文档顶部开始按顺序排列。如果数值是 -1，那么选区的数目会被返回。如果不存在多个选区，即使选择了文本，该数目也是 0。在这种情况下，请使用 [Editor\_GetSelStart](editor_getselstart) 和 [Editor\_GetSelEnd](editor_getselend)。

`pSelInfo`

指针指向
[SEL\_INFO](../structure/sel_info) 结构。

## 返回值

如果 `iSel` 是 -1，返回值是选区的数目。否则，如果检索到指定选区的信息，返回值是 TRUE。如果不是多重选择模式或者函数发生错误，返回值是 FALSE。

## 示例

下面的示例显示选区的数量，以及第一个选区开始的行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
	if( nCount == 0 )  return;   // 没有多个选区
	SEL_INFO si = { 0 };
	si.cbSize = sizeof( si );
	Editor_GetMultiSel( hwndView, 0, &si );
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu selections. The first one begins on line %Id.", nCount, si.ptStart.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 Version 13.00 或之后的版本。
