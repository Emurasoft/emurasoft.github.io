# 剪贴板和剪贴板历史记录 (教程)

插件可以将文本复制到剪贴板，读取用户复制的文本，还可以使用 EmEditor 的剪贴板历史记录。 {{win}}

## 用命令复制和粘贴

要复制所选文本或进行粘贴，请运行 EmEditor 的命令：`Editor_ExecCommand( hwndView, EEID_EDIT_COPY )` 和 `Editor_ExecCommand( hwndView, EEID_EDIT_PASTE )`。它们的作用与菜单相同。

如果只想更改所选文本，则不需要剪贴板。请使用 [`Editor_GetSelTextW`](../macro/editor_getseltextw) 和 [`Editor_InsertW`](../macro/editor_insertw)。这样，用户就不会丢失剪贴板上的内容。

## 复制插件的文本

下面的示例复制文档的路径和当前行的编号，例如 `C:\Projects\main.cpp(12)`。

```cpp
// 将文本放到剪贴板上。如果无法完成（例如其他程序正在使用剪贴板），则返回 false。
static bool SetClipboardText( HWND hwnd, const std::wstring& str )
{
	if( !OpenClipboard( hwnd ) )  return false;
	bool bResult = false;
	EmptyClipboard();
	const size_t cb = ( str.length() + 1 ) * sizeof( WCHAR );
	HGLOBAL hData = GlobalAlloc( GMEM_MOVEABLE, cb );
	if( hData != NULL ){
		memcpy( GlobalLock( hData ), str.c_str(), cb );
		GlobalUnlock( hData );
		if( SetClipboardData( CF_UNICODETEXT, hData ) != NULL )  bResult = true;   // 现在该内存归 Windows 所有
		else GlobalFree( hData );
	}
	CloseClipboard();
	return bResult;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	std::vector<WCHAR> path( 32768 );
	STRING_BUF sb = { path.data(), (UINT)path.size() };
	Editor_Info( hwndView, EI_GET_FILE_NAME_EX, (LPARAM)&sb );
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );

	const std::wstring str = std::wstring( path.data() ) + L"(" + std::to_wstring( pt.y + 1 ) + L")";
	Editor_SetStatusW( hwndView, SetClipboardText( hwndView, str ) ? ( L"Copied: " + str ).c_str() : L"The Clipboard is in use." );
}
```

其他程序也会使用剪贴板，因此 `OpenClipboard` 可能会失败。请务必检查返回值，并尽快调用 `CloseClipboard`。

## 读取剪贴板上的文本

下面的示例将剪贴板上的文本粘贴为一行。它将每个换行符替换为一个空格。Windows 程序对剪贴板上的换行符使用 CR+LF (`\r\n`)。

```cpp
// 返回剪贴板上的文本。如果剪贴板不包含文本，则返回空字符串。
static std::wstring GetClipboardText( HWND hwnd )
{
	std::wstring str;
	if( !IsClipboardFormatAvailable( CF_UNICODETEXT ) || !OpenClipboard( hwnd ) )  return str;
	HANDLE hData = GetClipboardData( CF_UNICODETEXT );   // 归剪贴板所有：不要释放
	if( hData != NULL ){
		LPCWSTR psz = (LPCWSTR)GlobalLock( hData );
		if( psz != NULL ){
			str = psz;
			GlobalUnlock( hData );
		}
	}
	CloseClipboard();
	return str;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str = GetClipboardText( hwndView );
	for( size_t i = str.find( L"\r\n" ); i != std::wstring::npos; i = str.find( L"\r\n", i ) )  str.replace( i, 2, L" " );
	if( !str.empty() )  Editor_InsertW( hwndView, str.c_str(), true );
}
```

## 使用剪贴板历史记录

EmEditor 最多保留 32 段复制过的文本。用户可以用 [**显示剪贴板记录** 命令](../../cmd/edit/clipboard_history)从中选择一个。在插件中，每个条目都有一个编号，0 是最新的条目。

下面的示例按照复制的顺序，插入用户最后复制的三段文本。

```cpp
// 返回剪贴板历史记录中的一个条目。0 是最新的条目。
static bool GetClip( HWND hwndView, UINT iPos, std::wstring& str )
{
	UINT nFlags = 0;
	const UINT nSize = Editor_GetClip( hwndView, NULL, 0, iPos, &nFlags );
	if( nSize == (UINT)-1 )  return false;   // 没有这样的条目
	std::vector<WCHAR> buf( nSize );
	nFlags = 0;
	Editor_GetClip( hwndView, buf.data(), nSize, iPos, &nFlags );
	str = buf.data();
	return true;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring strAll;
	for( UINT i = 3; i-- > 0; ){   // 先处理三个条目中最旧的一个
		std::wstring str;
		if( GetClip( hwndView, i, str ) )  strAll += str + L"\n";
	}
	Editor_InsertW( hwndView, strAll.c_str(), true );
}
```

[`Editor_InsertClip`](../macro/editor_insertclip) 添加一个条目。如果位置为 0，文本还会放到剪贴板上。下面的示例将所选的每个非空行添加到历史记录。之后，用户可以将这些行插入到不同的位置：移动光标，运行 [**循环剪贴板上的字符串** 命令](../../cmd/edit/paste_history)，然后重复此操作。每次运行时，该命令都会插入下一行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 没有选择任何内容
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );

	std::vector<std::wstring> aLines;
	WCHAR* pNext = NULL;
	for( WCHAR* p = wcstok_s( buf.data(), L"\r\n", &pNext ); p != NULL; p = wcstok_s( NULL, L"\r\n", &pNext ) ){
		aLines.push_back( p );
	}
	for( size_t i = aLines.size(); i-- > 0; ){   // 第一行最后添加，因此它是最新的条目
		Editor_InsertClip( hwndView, aLines[i].c_str(), 0, SEL_TYPE_CHAR );
	}
}
```

- 如果该位置的文本已经与要添加的文本相同，`Editor_InsertClip` 不会执行任何操作。
- 如果历史记录为空，`Editor_GetClip` 返回 -1，即使位置为 `(UINT)-1`（剪贴板本身）也是如此。要在任何情况下都能读取剪贴板，请使用上面示例中的函数 `GetClipboardText`。
- 历史记录可能包含密码和其他私密文本。请不要保存历史记录，也不要将其发送到任何服务。

## 另请参阅

- [Editor\_GetClip](../macro/editor_getclip)
- [Editor\_InsertClip](../macro/editor_insertclip)
- [CLIP\_INFO](../structure/clip_info)
- [读取和更改文本 (教程)](text)
