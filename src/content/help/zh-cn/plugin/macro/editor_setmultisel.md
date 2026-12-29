# Editor\_SetMultiSel

当多个选取内容可用时，设置指定的选取内容的信息。你能直接用该内联函数或明确地发送 [EE\_SET\_MULTI\_SEL](../message/ee_set_multi_sel) 消息。

```cpp
UINT_PTR Editor_SetMultiSel( HWND hwnd, UINT_PTR iSel, const SEL_INFO* pSelInfo );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iSel`

将设置其信息的选取内容的索引。

`pSelInfo`

指针指向
[SEL\_INFO](../structure/sel_info) 结构。

## 返回值

如果设置了指定的选取内容信息，则为 TRUE。如果选取内容不是多选模式或函数中发生错误，则返回值为 FALSE。在快速查看模式下，返回值也为 FALSE。

## 示例

下面的示例将多个选区中的每个选区缩短一个字符。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
	for( UINT_PTR i = 0; i < nCount; i++ ){
		SEL_INFO si = { 0 };
		si.cbSize = sizeof( si );
		if( Editor_GetMultiSel( hwndView, i, &si ) && si.ptEnd.x > si.ptStart.x ){
			si.ptEnd.x--;
			si.ptCaret = si.ptEnd;
			Editor_SetMultiSel( hwndView, i, &si );
		}
	}
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 Version 20.2 或之后的版本。
