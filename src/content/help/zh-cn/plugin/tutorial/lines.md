# 处理行 (教程)

文档由行组成，第一行的编号为 0。 {{win}}

## 读取所有行

此示例计算空行的数量。函数 `GetLine` 在许多插件中都很有用。

```cpp
static std::wstring GetLine( HWND hwndView, UINT_PTR y )
{
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = y;
	gli.cch = Editor_GetLineW( hwndView, &gli, NULL );   // 大小，包括空字符
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwndView, &gli, buf.data() );
	return std::wstring( buf.data() );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	UINT_PTR nEmpty = 0;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		if( GetLine( hwndView, y ).empty() )  nEmpty++;
	}
	WCHAR sz[100];
	swprintf_s( sz, L"%Iu of %Iu lines are empty.", nEmpty, nLines );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

`FLAG_LOGICAL` 表示即使长行在窗口中自动换行，也算作一行。请参阅[文本中的位置 (教程)](positions)。

## 更改所有行

此示例在每行的开头插入 "> "。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Redraw( hwndView, FALSE );   // 更改期间不进行绘制
	Editor_Info( hwndView, EI_COMBINE_HISTORY, TRUE );   // 所有更改只需撤消一次
	for( UINT_PTR y = Editor_GetLines( hwndView, POS_LOGICAL_W ); y-- > 0; ){
		POINT_PTR pt = { 0, (LONG_PTR)y };
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, FALSE );
		Editor_InsertW( hwndView, L"> ", true );
	}
	Editor_Info( hwndView, EI_COMBINE_HISTORY, FALSE );
	Editor_Redraw( hwndView, TRUE );
}
```

- 循环从最后一行运行到第一行。这样，即使插入或删除行，文本的更改也不会移动尚未处理的行。
- [`Editor_Redraw`](../macro/editor_redraw) 会停止窗口的绘制。这会使插件快得多。
- `EI_COMBINE_HISTORY` 会合并所有更改，因此用户只需执行一次 **撤消**。最后务必将其设置为 FALSE。

如果文档有很多行，逐行插入会很慢。这时，请在字符串中生成新的文本，然后一次性插入，或者使用正则表达式。下面这一行的作用与上面的示例相同，但不会更改最后一个换行符之后的空行：

```cpp
Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT, L"^", L"> ", NULL, NULL );
```

## 另请参阅

- [Editor\_GetLineW](../macro/editor_getlinew)
- [Editor\_GetLines](../macro/editor_getlines)
- [Editor\_Info](../macro/editor_info)
- [处理大文件 (教程)](large_files)
- [实用的辅助函数 (教程)](helpers)
