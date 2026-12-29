# 处理大文件 (教程)

许多人使用 EmEditor，是因为它可以打开非常大的文件。处理小文件时没有问题的插件，在处理数 GB 的文件时可能会很慢，或者需要过多的内存。 {{win}}

## 哪种方法更快

以下时间来自对 524,288 行文本的测试。每种方法都计算以 `ERROR` 开头的行数。

| 方法 | 时间 |
| --- | --- |
| 用 `Editor_FindReplace` 搜索一次 | 0.01 秒 |
| 用 `Editor_GetTextW` 复制整个文本 | 0.01 秒 |
| 对每一行使用 `Editor_GetLineW` | 0.2 秒 |

- **搜索** 不需要为文本占用内存，因此最适合大文件。
- **复制整个文本** 时，每个字符需要两个字节。对于 1 GB 的英文文件，大约需要 2 GB 的内存。`Editor_GetTextW` 无法返回超过约 2,147,483,647 个字符的文本。
- **逐行处理** 只需要很少的内存，并且你的代码可以对文本进行任何处理。

## 让 EmEditor 计数

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	UINT64 nTotal = 0;
	Editor_FindReplace( hwndView, FLAG_FIND_COUNT | FLAG_FIND_REG_EXP | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"^ERROR", NULL, &nTotal, NULL );
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );   // 搜索还会选择一个匹配项
	WCHAR sz[80];
	swprintf_s( sz, L"%llu errors", nTotal );
	Editor_SetStatusW( hwndView, sz );
}
```

[`Editor_Sort`](../macro/editor_sort)、[`Editor_ManageDuplicates`](../macro/editor_manageduplicates)、[`Editor_Filter`](../macro/editor_filter) 和 [`Editor_Convert`](../macro/editor_convert) 等函数也可以用于大文件。

## 逐行读取

下面的示例对所有行使用同一个缓冲区，在状态栏上显示进度，并在用户按下 ESC 键时停止。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	UINT64 nTotal = 0;
	std::vector<WCHAR> buf( 4096 );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		const UINT_PTR nSize = Editor_GetLineW( hwndView, &gli, NULL );
		if( nSize > buf.size() )  buf.resize( nSize );   // 该缓冲区会再次用于下一行
		gli.cch = buf.size();
		Editor_GetLineW( hwndView, &gli, buf.data() );
		if( wcsncmp( buf.data(), L"ERROR", 5 ) == 0 )  nTotal++;

		if( y % 100000 == 0 ){
			WCHAR sz[80];
			swprintf_s( sz, L"%d%%  (Press ESC to cancel)", (int)( y * 100 / nLines ) );
			Editor_SetStatusW( hwndView, sz );
			if( GetAsyncKeyState( VK_ESCAPE ) < 0 )  return;
		}
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%llu errors", nTotal );
	Editor_SetStatusW( hwndView, sz );
}
```

## 使用足够大的数字类型

文件可以有超过 40 亿行。对于行和位置，请使用 `UINT_PTR` 或 `LONG_PTR`；对于计数，请使用 `UINT64`。`int` 或 `UINT` 都太小。如果编译器显示警告 C4244 或 C4267，请查找这样的位置。

## 快速查看模式和基于磁盘的模式

EmEditor 会以需要较少内存的方式打开非常大的文件。下面的示例显示文档使用的是哪种方式。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const bool bFastView = Editor_Info( hwndView, EI_GET_FAST_VIEW, 0 ) > 0;
	const bool bLarge = Editor_Info( hwndView, EI_IS_LARGE_DOC, 0 ) != 0;
	const bool bReadOnly = Editor_Info( hwndView, EI_GET_READ_ONLY, 0 ) != 0;
	WCHAR sz[100];
	swprintf_s( sz, L"Fast View: %d, very large: %d, read-only: %d", bFastView, bLarge, bReadOnly );
	Editor_SetStatusW( hwndView, sz );
}
```

在快速查看模式下，插件使用相同的函数来读取和更改文本、移动光标和进行搜索。有些函数在此模式下不可用，因此请检查返回值。

如果文档为只读，更改不会起作用。在执行耗时的操作之前，请检查 `EI_GET_READ_ONLY`。

## 另请参阅

- [处理行 (教程)](lines)
- [查找和替换 (教程)](search)
- [在后台执行耗时的工作 (教程)](thread)
- [Editor\_Info](../macro/editor_info)
- [提高插件的速度 (教程)](speed)
