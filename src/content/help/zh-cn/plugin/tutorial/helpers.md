# 实用的辅助函数 (教程)

EmEditor 的许多函数需要使用结构，或者需要用缓冲区调用两次。使用下面的头文件，只需很短的代码就能完成最常见的任务。你可以将它复制到自己的项目中。 {{win}}

## 头文件

请将以下代码以 `EditorHelpers.h` 为名称保存到项目的文件夹。在 `MyPlugin.cpp` 中，将 `#include "EditorHelpers.h"` 添加到 `#include "MyPlugin.h"` 的下方。

```cpp
#pragma once
#include <string>
#include <vector>
#include <stdarg.h>

// 文档的整个文本
inline std::wstring GetText( HWND hwnd )
{
	const UINT_PTR n = Editor_GetTextW( hwnd, 0, NULL );
	std::vector<WCHAR> buf( n + 1 );
	Editor_GetTextW( hwnd, n + 1, buf.data() );
	return buf.data();
}

// 所选文本，或空字符串
inline std::wstring GetSelText( HWND hwnd )
{
	const UINT_PTR n = Editor_GetSelTextW( hwnd, 0, NULL );
	std::vector<WCHAR> buf( n + 1 );
	Editor_GetSelTextW( hwnd, n + 1, buf.data() );
	return buf.data();
}

// 一行文本，不包括换行符；第一行为 0
inline std::wstring GetLine( HWND hwnd, UINT_PTR y )
{
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = y;
	gli.cch = Editor_GetLineW( hwnd, &gli, NULL );
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwnd, &gli, buf.data() );
	return buf.data();
}

// 行数
inline UINT_PTR GetLineCount( HWND hwnd )
{
	return Editor_GetLines( hwnd, POS_LOGICAL_W );
}

// 插入文本，或替换所选文本；不会覆盖后面的文本
inline void InsertText( HWND hwnd, const std::wstring& str )
{
	Editor_InsertW( hwnd, str.c_str(), true );
}

inline void SelectAll( HWND hwnd )
{
	Editor_ExecCommand( hwnd, EEID_EDIT_SELECT_ALL );
}

// 光标的位置；第一行和第一列均为 0
inline POINT_PTR GetCursor( HWND hwnd )
{
	POINT_PTR pt = { 0 };
	Editor_GetCaretPos( hwnd, POS_LOGICAL_W, &pt );
	return pt;
}

// 移动光标，或选择到新位置为止的文本
inline void MoveCursor( HWND hwnd, LONG_PTR x, LONG_PTR y, bool bSelect = false )
{
	POINT_PTR pt = { x, y };
	Editor_SetCaretPosEx( hwnd, POS_LOGICAL_W, &pt, bSelect );
}

// 文件的完整路径；新文档只有名称，例如 Untitled-1
inline std::wstring GetFilePath( HWND hwnd )
{
	std::vector<WCHAR> buf( 32768 );   // Windows 路径的最大长度
	STRING_BUF sb = { buf.data(), (UINT)buf.size() };
	Editor_Info( hwnd, EI_GET_FILE_NAME_EX, (LPARAM)&sb );
	return buf.data();
}

// 文档的名称，不包括文件夹
inline std::wstring GetFileName( HWND hwnd )
{
	const std::wstring str = GetFilePath( hwnd );
	return str.substr( str.find_last_of( L'\\' ) + 1 );
}

// 在状态栏上显示文本，格式与 printf 相同
inline void SetStatus( HWND hwnd, LPCWSTR pszFormat, ... )
{
	WCHAR sz[500];
	va_list args;
	va_start( args, pszFormat );
	_vsnwprintf_s( sz, _countof( sz ), _TRUNCATE, pszFormat, args );
	va_end( args );
	Editor_SetStatusW( hwnd, sz );
}

// 在对象存在期间，将所有更改合并为一次撤消，并停止绘制
class CManyChanges
{
	HWND m_hwnd;
public:
	explicit CManyChanges( HWND hwnd ) : m_hwnd( hwnd )
	{
		Editor_Redraw( m_hwnd, FALSE );
		Editor_Info( m_hwnd, EI_COMBINE_HISTORY, TRUE );
	}
	~CManyChanges()
	{
		Editor_Info( m_hwnd, EI_COMBINE_HISTORY, FALSE );
		Editor_Redraw( m_hwnd, TRUE );
	}
};
```

## 示例

下面的示例将所选文本转换为大写。如果没有选择任何内容，则转换整个文档。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str = GetSelText( hwndView );
	if( str.empty() ){
		str = GetText( hwndView );
		SelectAll( hwndView );
	}
	if( !str.empty() )  CharUpperBuffW( str.data(), (DWORD)str.length() );
	InsertText( hwndView, str );

	const POINT_PTR pt = GetCursor( hwndView );
	SetStatus( hwndView, L"%s, line %Id", GetFileName( hwndView ).c_str(), pt.y + 1 );
}
```

下面的示例在每个非空行的开头插入 "- "。由于对象 `changes` 一直存在到函数结束，因此只需 **撤消** 一次，即可取消所有更改。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	CManyChanges changes( hwndView );
	for( UINT_PTR y = GetLineCount( hwndView ); y-- > 0; ){
		if( GetLine( hwndView, y ).empty() )  continue;
		MoveCursor( hwndView, 0, y );
		InsertText( hwndView, L"- " );
	}
}
```

## 注意

- `hwnd` 可以是视图或框架窗口的句柄。如果是框架窗口的句柄，函数会使用活动文档。
- 这些函数会复制文本。如果文档非常大，请不要调用 `GetText`，而应逐行读取。请参阅[处理大文件 (教程)](large_files)。
- `GetText` 和 `GetSelText` 按原样返回文档中的换行符。
- `GetText` 还会返回 CSV 文档的标题行和被筛选器隐藏的行，但 `SelectAll` 不会选择它们。如果文档包含这样的行，请不要用这种方法替换整个文本。

## 另请参阅

- [读取和更改文本 (教程)](text)
- [处理行 (教程)](lines)
- [从宏到插件 (教程)](from_macro)
- [实用的小插件 (教程)](recipes)
