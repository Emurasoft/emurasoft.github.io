# 编写可靠的插件 (教程)

插件在 EmEditor 内部运行。插件中的错误可能会导致 EmEditor 关闭，用户可能会丢失文本。本页介绍如何避免最常见的错误。要查找出错的位置，请参阅[如果插件导致错误 (教程)](crash)。 {{win}}

## 捕获异常

C++ 库的函数会引发异常，例如在内存不足时。不要让任何异常传播到你的类的函数之外。

下面的示例计算所有行中数字的总和。如果某一行不是数字，`std::stoull` 会引发异常。

```cpp
#include <stdexcept>

static UINT64 SumNumbers( HWND hwndView )
{
	UINT64 nSum = 0;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		const std::wstring str = GetLine( hwndView, y );
		if( !str.empty() )  nSum += std::stoull( str );   // 如果该行不是数字，则引发异常
	}
	return nSum;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	try {
		Editor_SetStatusW( hwndView, std::to_wstring( SumNumbers( hwndView ) ).c_str() );
	}
	catch( const std::bad_alloc& ){
		MessageBoxW( m_hWnd, L"There is not enough memory.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
	catch( const std::exception& ){
		MessageBoxW( m_hWnd, L"A line is not a number.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

函数 `GetLine` 的代码在[处理行 (教程)](lines)中。

## 在事件中更改文本

插件可以在发生 `EVENT_CHANGE` 时更改文本。插件处理事件期间，EmEditor 通常不会因插件自身的更改而发送新事件，因此不会出现无限循环。如果插件需要根据这些更改进行处理，例如更新分栏中的列表，请在同一个函数中完成。

下面的示例将每个全角空格替换为两个空格。

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_CHANGE ) )  return;

	Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"\u3000", L"  ", NULL, NULL );
}
```

如果用户选择 **撤消**，`EVENT_CHANGE` 会再次发生，示例会再次替换文本。用户无法撤消这样的更改。请仅在文本绝不能包含原来的字符时这样做。

## 在 EmEditor 空闲时执行工作

有些事件在每次按键时都会发生。请只记录发生了更改，然后在发生 `EVENT_IDLE` 时执行工作。

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED ) ){
		m_bUpdate = true;    // 只记录发生了更改
	}
	if( ( nEvent & EVENT_IDLE ) && m_bUpdate ){
		m_bUpdate = false;
		WCHAR sz[80];
		swprintf_s( sz, L"%Iu lines", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
		Editor_SetStatusW( hwndView, sz );
	}
}

void CMyFrame::OnCommand( HWND hwndView )
{
}
```

将以下行添加到类中：

```cpp
bool m_bUpdate = true;
```

## 检查清单

- 请检查 `Editor_GetLineW`、`Editor_GetTextW` 以及其他使用缓冲区的函数的返回值，并先获取缓冲区的大小。
- 路径可能比 `MAX_PATH` 更长。`EI_GET_FILE_NAME_EX` 可以返回任何长度的路径。请参阅 [STRING\_BUF](../structure/string_buf)。
- 将结构的所有成员设置为 0，并设置 `cbSize`：`COMPARE_INFO ci = { 0 }; ci.cbSize = sizeof( ci );`
- 不要保存文档的索引。用户移动或关闭标签页时，索引会改变。请保存句柄 (`HEEDOC`)。
- 不要将 `hwndView` 保存在全局变量中。可能有多个窗口。请参阅[插件和多个窗口 (教程)](windows)。
- 发生 `EVENT_CLOSE_FRAME` 时，请销毁窗口，停止计时器，并等待线程结束。
- 请分别用空文档、只读文件、多个选区、CSV 模式和快速查看模式测试插件。

## 另请参阅

- [生成和调试 (教程)](build_debug)
- [如果插件无法正常工作 (教程)](troubleshoot)
- [在后台执行耗时的工作 (教程)](thread)
- [处理大文件 (教程)](large_files)
- [如果插件导致错误 (教程)](crash)
- [提高插件的速度 (教程)](speed)
