# 书签和大纲 (教程)

插件可以用书签向用户指出哪些行很重要。有了大纲，用户可以隐藏文本的细节。 {{win}}

## 通过搜索设置书签

下面的示例在每个包含 `TODO` 或 `FIXME` 的行中设置书签。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_FindReplace( hwndView, FLAG_FIND_BOOKMARK | FLAG_FIND_REG_EXP | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"TODO|FIXME", NULL, NULL, NULL );

	WCHAR sz[80];
	swprintf_s( sz, L"%Id lines have a bookmark.", (INT_PTR)Editor_Info( hwndView, EI_GET_BOOKMARK_COUNT, 0 ) );
	Editor_SetStatusW( hwndView, sz );
}
```

## 在你选择的行中设置书签

命令 `EEID_BOOKMARK_SET` 和 `EEID_BOOKMARK_RESET` 作用于光标所在的行，因此请先移动光标。

下面的示例在所有超过 80 个字符的行中设置书签，并清除其他所有行的书签。

```cpp
static void SetBookmark( HWND hwndView, UINT_PTR y, bool bSet )
{
	POINT_PTR pt = { 0, (LONG_PTR)y };
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_ExecCommand( hwndView, bSet ? EEID_BOOKMARK_SET : EEID_BOOKMARK_RESET );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptOrg;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &ptOrg );
	Editor_Redraw( hwndView, FALSE );
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		SetBookmark( hwndView, y, GetLine( hwndView, y ).length() > 80 );
	}
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &ptOrg );
	Editor_Redraw( hwndView, TRUE );
}
```

函数 `GetLine` 的代码在[处理行 (教程)](lines)中。

## 读取书签

下面的示例将所有带有书签的行写入 **输出** 栏。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	INT_PTR y = -1;   // 从第一行之前开始
	while( ( y = Editor_Info( hwndView, EI_GET_NEXT_BOOKMARK, y ) ) >= 0 ){
		str += L"Line " + std::to_wstring( y + 1 ) + L": " + GetLine( hwndView, y ) + L"\r\n";
	}
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
}
```

要清除文档中的所有书签，请运行命令 `EEID_BOOKMARK_CLEAR`。

## 创建大纲

行的大纲级别是一个数字。级别数值较大的行从属于它前面最近的、级别数值较小的行。用户可以用左侧的按钮将这些行折叠起来。

下面的示例将每个以冒号结尾的行作为一个部分的开头。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 以冒号结尾的行是一个部分的开头。
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	std::vector<BYTE> aLevels( nLines );
	BYTE nLevel = 0;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		const std::wstring str = GetLine( hwndView, y );
		const bool bSection = !str.empty() && str.back() == L':';
		if( bSection )  nLevel = 1;
		aLevels[y] = bSection ? 0 : nLevel;
	}
	Editor_ShowOutline( hwndView, SHOW_OUTLINE_SHOW );
	Editor_SetOutlineArray( hwndView, 0, nLines, aLevels.data() );
}
```

如果要在每次更改之后重新创建大纲，请在发生 [`EVENT_IDLE`](events) 时执行这项工作。

## 另请参阅

- [查找和替换 (教程)](search)
- [Editor\_SetOutlineArray](../macro/editor_setoutlinearray)
- [Editor\_SetOutlineLevel](../macro/editor_setoutlinelevel)
- [书签类别](../../cmd/bookmarks/index)
