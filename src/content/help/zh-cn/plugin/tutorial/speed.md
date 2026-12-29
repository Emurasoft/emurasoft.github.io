# 提高插件的速度 (教程)

处理小文件时运行良好的插件，在处理 100,000 行时可能会很慢。原因通常只在于几行代码。本页介绍哪些方法速度快。示例使用[实用的辅助函数 (教程)](helpers)中的文件 `EditorHelpers.h`。 {{win}}

## 只更改一次文本

下面的示例在每行的开头插入 `> `。代码很容易理解，但速度很慢，因为对于每一行，EmEditor 都要移动光标、绘制文本，并记录一个 **撤消** 步骤。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		MoveCursor( hwndView, 0, y );
		InsertText( hwndView, L"> " );
	}
}
```

下面的示例会得到相同的结果。它读取整个文本，在内存中创建新文本，然后一次性插入。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring str = GetText( hwndView );
	std::wstring strNew;
	strNew.reserve( str.length() + str.length() / 4 );
	size_t nStart = 0;
	for( ;; ){
		const size_t nEnd = str.find( L'\n', nStart );
		strNew += L"> ";
		strNew.append( str, nStart, nEnd == std::wstring::npos ? nEnd : nEnd + 1 - nStart );
		if( nEnd == std::wstring::npos )  break;
		nStart = nEnd + 1;
	}
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	InsertText( hwndView, strNew );   // 只进行一次更改，也只需撤消一次
}
```

如果 EmEditor 本身就能进行该更改，只需调用一次函数：

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT, L"^", L"> ", NULL, NULL );
}
```

以下是在一台高速电脑上测试得到的时间。在其他电脑上数值会有所不同，但比例相近。

| 方法 | 10,000 行 | 100,000 行 |
| --- | --- | --- |
| 每行更改一次 | 8.5 秒 | 未测量 |
| 每行更改一次，并使用 `Editor_Redraw` | 1.2 秒 | 9.5 秒 |
| 读取整个文本，然后一次性插入 | 0.005 秒 | 0.03 秒 |
| `Editor_FindReplace` | 0.005 秒 | 0.03 秒 |

- 如果插件必须分别更改许多位置，请使用 `EditorHelpers.h` 的类 `CManyChanges`。它用 [`Editor_Redraw`](../macro/editor_redraw) 停止绘制，并将所有更改合并为一个 **撤消** 步骤。
- 如果只有一部分文本需要更改，请只选择并替换这一部分。替换整个文本时，书签可能会丢失。
- 有关搜索函数，请参阅[查找和替换 (教程)](search)。

## 只读取一次文本

如果只需要几行，适合使用 [`Editor_GetLineW`](../macro/editor_getlinew)。如果需要所有行，请用 [`Editor_GetTextW`](../macro/editor_gettextw) 读取整个文本，然后在内存中逐行处理。对于 1,000,000 行，这种方法需要 0.12 秒，而不是 1.2 秒。

下面的示例查找最长的行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring str = GetText( hwndView );
	size_t nLine = 1, nLongest = 1, cchLongest = 0;
	for( LPCWSTR p = str.c_str(); ; nLine++ ){
		const size_t cch = wcscspn( p, L"\r\n" );   // 行的长度
		if( cch > cchLongest ){
			cchLongest = cch;
			nLongest = nLine;
		}
		p += cch;
		if( *p == 0 )  break;
		p += ( p[0] == L'\r' && p[1] == L'\n' ) ? 2 : 1;   // CR+LF 是一个换行符
	}
	SetStatus( hwndView, L"Line %Iu is the longest line (%Iu characters).", nLongest, cchLongest );
}
```

整个文本的每个字符需要 2 个字节的内存。对于非常大的文件，请分段读取文本。请参阅[处理大文件 (教程)](large_files)。

## 不要在每次事件时都执行工作

每次按键和每次移动光标时，都会运行 `OnEvents`。如果它需要的时间较长，键入就会变慢。

- 请先检查 `nEvent`。如果不是所需的事件，请立即返回。
- 如果需要根据文本进行计算，请在事件中只记录文本已更改，然后在发生 `EVENT_IDLE` 时，或者在最后一次更改的片刻之后再进行计算。请参阅[编写可靠的插件 (教程)](reliable)和[计时器和延迟执行 (教程)](timer)。
- `QueryStatus` 也会频繁运行。请返回已知的值，不要在其中读取文件。

## 耗时的工作

如果采用上述方法之后，工作仍然需要一秒以上，请将计算移到线程中，让用户可以继续工作。线程不得使用文档。请参阅[在后台执行耗时的工作 (教程)](thread)。

## 测量

请在更改代码之前和之后分别进行测量。请使用插件的发布版本，因为调试版本要慢得多。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LARGE_INTEGER nFrequency, nStart, nEnd;
	QueryPerformanceFrequency( &nFrequency );
	QueryPerformanceCounter( &nStart );

	const std::wstring str = GetText( hwndView );   // 要测量的代码

	QueryPerformanceCounter( &nEnd );
	SetStatus( hwndView, L"%.1f ms", ( nEnd.QuadPart - nStart.QuadPart ) * 1000.0 / nFrequency.QuadPart );
}
```

Visual Studio 的探查器会显示哪个函数耗时最多。请在 **调试** 菜单上选择 **性能探查器** 来启动它。

## 另请参阅

- [处理大文件 (教程)](large_files)
- [在后台执行耗时的工作 (教程)](thread)
- [撤消和大量更改 (教程)](undo)
- [编写可靠的插件 (教程)](reliable)
