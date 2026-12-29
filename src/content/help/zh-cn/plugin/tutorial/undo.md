# 撤消和大量更改 (教程)

如果插件进行了许多更改，用户会希望只需撤消一次就能恢复文本。本页介绍如何合并这些更改，以及如何加快更改的速度。 {{win}}

## 合并更改

`EI_COMBINE_HISTORY` 会合并所有更改，直到你将其关闭。`Editor_Redraw` 会停止文本的绘制。即使函数提前返回，最后也必须将两者恢复原状。下面用一个小型类的析构函数来完成这项工作。

下面的示例为所有行加上编号。只需撤消一次，即可删除所有编号。

```cpp
// 将所有更改合并为一次撤消，并停止绘制，直到对象被销毁。
class CBatchEdit
{
	HWND m_hwnd;
	BOOL m_bRedraw;

public:
	explicit CBatchEdit( HWND hwndView ) : m_hwnd( hwndView ), m_bRedraw( Editor_GetRedraw( hwndView ) )
	{
		Editor_Redraw( m_hwnd, FALSE );
		Editor_Info( m_hwnd, EI_COMBINE_HISTORY, TRUE );
	}
	~CBatchEdit()
	{
		Editor_Info( m_hwnd, EI_COMBINE_HISTORY, FALSE );
		Editor_Redraw( m_hwnd, m_bRedraw );
	}
	CBatchEdit( const CBatchEdit& ) = delete;
	CBatchEdit& operator=( const CBatchEdit& ) = delete;
};

void CMyFrame::OnCommand( HWND hwndView )
{
	CBatchEdit batch( hwndView );
	for( UINT_PTR y = Editor_GetLines( hwndView, POS_LOGICAL_W ); y-- > 0; ){
		POINT_PTR pt = { 0, (LONG_PTR)y };
		Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
		Editor_InsertW( hwndView, std::to_wstring( y + 1 ).c_str() );
		Editor_InsertW( hwndView, L". " );
	}
}
```

循环从最后一行开始。这样，更改就不会移动尚未处理的行。在插入或删除行时，这一点很重要。

用 [`Editor_FindReplace`](../macro/editor_findreplace) 进行的一次替换本身就只是一个撤消项目，而且比循环快得多。如果可以用搜索来表达所需的更改，请使用该函数。

## 撤消和重做

插件可以像运行其他命令一样运行撤消和重做。

下面的示例插入一个单词，如果用户希望删除，则再将其删除。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_InsertW( hwndView, L"Draft ", true );
	if( MessageBoxW( hwndView, L"Remove the inserted text?", L"My Plug-in", MB_YESNO ) == IDYES ){
		Editor_ExecCommand( hwndView, EEID_EDIT_UNDO );
	}
}
```

## 不能撤消的文本

如果文档只用于显示插件的输出，那么撤消和“要保存更改吗？”这样的提问就没有用处。下面的示例写入这样的文本。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const BOOL bModified = Editor_GetModified( hwndView );
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	Editor_InsertW( hwndView, L"The log is empty.", true );
	Editor_EmptyUndoBuffer( hwndView );   // 用户无法撤消该更改
	Editor_SetModified( hwndView, bModified );
}
```

`Editor_EmptyUndoBuffer` 还会删除用户以前所做更改的撤消记录。请不要在用户自己的文档中使用它。

## 另请参阅

- [读取和更改文本 (教程)](text)
- [处理行 (教程)](lines)
- [Editor\_Redraw](../macro/editor_redraw)
- [Editor\_EmptyUndoBuffer](../macro/editor_emptyundobuffer)
- [提高插件的速度 (教程)](speed)
