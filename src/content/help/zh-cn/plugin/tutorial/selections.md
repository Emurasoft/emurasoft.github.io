# 处理选区 (教程)

用户可以选择一段文本、多段文本，也可以进行垂直选择。本页介绍插件如何处理所有这些选区。 {{win}}

## 选区的类型

[`Editor_GetSelTypeEx`](../macro/editor_getseltypeex) 返回选区的类型。

| 选区 | 判断方法 | `Editor_GetSelTextW` 返回的文本 |
| --- | --- | --- |
| 字符或行 | `SEL_TYPE_CHAR`、`SEL_TYPE_LINE` | 所选文本 |
| 垂直选区 | `SEL_TYPE_BOX` | 垂直选区中的每一行各占一行 |
| 多个选区 | `SEL_TYPE_MULTI` | 每个选区的文本；如果勾选了 **复制多个选区时总是插入换行符** 复选框（默认），各自后面都有一个换行符 |

前三种类型请与 `( nType & SEL_TYPE_MASK )` 进行比较。`SEL_TYPE_MULTI` 是标志，因此请用 `&` 来检查。

## 替换每个选区

[`Editor_InsertW`](../macro/editor_insertw) 会一次更改所有选区：

- 如果字符串不包含换行符，则每个选区都会替换为该字符串。
- 如果字符串的行数与选区的数量相同，则每个选区对应其中一行。对于垂直选区，其中的每一行对应字符串中的一行。

下面的示例对前三行进行垂直选择，然后替换所选内容。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 选择前三行的第 2 列到第 4 列（第一列为 0）。
	POINT_PTR pt = { 2, 0 };
	Editor_SetCaretPos( hwndView, POS_VIEW, &pt );
	Editor_SetSelTypeEx( hwndView, TRUE, SEL_TYPE_BOX | SEL_TYPE_KEYBOARD );
	pt = { 5, 2 };
	Editor_SetCaretPosEx( hwndView, POS_VIEW, &pt, TRUE );

	Editor_InsertW( hwndView, L"X\nY\nZ", true );   // 字符串中的每一行对应垂直选区中的一行
}
```

垂直选区是屏幕上的一个矩形，因此该示例使用显示坐标 (`POS_VIEW`)。

## 用自己的函数更改每个选区

如果要分别更改每个选区，请先读取它们的位置。此示例在每个选区的两侧加上方括号，并在其中写入编号。

```cpp
// 一个选区，从开始位置到结束位置
struct CSel { POINT_PTR ptStart, ptEnd; };

// 按从第一个到最后一个的顺序返回所有选区的位置。如果没有选择任何内容，或者选区为垂直选区，则 vector 为空。
static std::vector<CSel> GetSelections( HWND hwndView )
{
	std::vector<CSel> aSel;
	const int nType = Editor_GetSelTypeEx( hwndView, FALSE );
	if( nType & SEL_TYPE_MULTI ){
		const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
		for( UINT_PTR i = 0; i < nCount; i++ ){
			SEL_INFO si = { 0 };
			si.cbSize = sizeof( si );
			if( Editor_GetMultiSel( hwndView, i, &si ) )  aSel.push_back( { si.ptStart, si.ptEnd } );
		}
	}
	else if( ( nType & SEL_TYPE_MASK ) == SEL_TYPE_CHAR || ( nType & SEL_TYPE_MASK ) == SEL_TYPE_LINE ){
		CSel sel;
		Editor_GetSelStart( hwndView, POS_LOGICAL_W, &sel.ptStart );
		Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &sel.ptEnd );
		aSel.push_back( sel );
	}
	return aSel;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const std::vector<CSel> aSel = GetSelections( hwndView );
	Editor_Info( hwndView, EI_COMBINE_HISTORY, TRUE );
	for( size_t i = aSel.size(); i-- > 0; ){   // 从最后一个到第一个
		POINT_PTR pt = aSel[i].ptStart;
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, FALSE );
		pt = aSel[i].ptEnd;
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );

		const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
		std::vector<WCHAR> buf( nSize + 1 );
		Editor_GetSelTextW( hwndView, nSize, buf.data() );
		const std::wstring str = L"[" + std::to_wstring( i + 1 ) + L":" + buf.data() + L"]";
		Editor_InsertW( hwndView, str.c_str(), true );
	}
	Editor_Info( hwndView, EI_COMBINE_HISTORY, FALSE );
}
```

- 循环从最后一个选区开始，因此更改不会移动尚未处理的选区。
- [`SEL_INFO`](../structure/sel_info) 的字段是逻辑坐标 (`POS_LOGICAL_W`)。
- `EI_COMBINE_HISTORY` 会合并这些更改。只需撤消一次，即可恢复文本。
- `GetSelections` 会忽略垂直选区。请用 `Editor_GetSelTextW` 读取垂直选区的文本，更改其中的各行，然后用 `Editor_InsertW` 写入。

## 选择所有匹配项

`FLAG_FIND_SELECT_ALL` 会选择搜索找到的所有内容。下面的示例选择文档中的所有数字。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt = { 0, 0 };
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	if( Editor_FindW( hwndView, FLAG_FIND_SELECT_ALL | FLAG_FIND_REG_EXP, L"\\d+" ) ){
		const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
		WCHAR sz[80];
		swprintf_s( sz, L"%Iu numbers are selected.", nCount );
		Editor_SetStatusW( hwndView, sz );
	}
}
```

## 另请参阅

- [文本中的位置 (教程)](positions)
- [撤消和大量更改 (教程)](undo)
- [Editor\_GetMultiSel](../macro/editor_getmultisel)
- [Editor\_SetMultiSel](../macro/editor_setmultisel)
- [Editor\_SetSelTypeEx](../macro/editor_setseltypeex)
