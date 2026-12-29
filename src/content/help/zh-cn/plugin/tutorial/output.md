# 显示消息和结果 (教程)

消息框会打断用户的工作。大多数消息都有更合适的显示位置。 {{win}}

## 状态栏

下面的示例在状态栏上显示警告。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetStatusW( hwndView, L"The document has long lines.", STATUS_FLAG_WARNING );
}
```

## 输出栏

如果结果有多行，请使用输出栏。

下面的示例在输出栏中写入一行，并打开输出栏。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"Lines: %Iu\r\n", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
	Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
}
```

如果输出栏中的某一行采用 `C:\folder\file.txt(12): text` 的形式，用户可以双击它来跳转到该行。

## 工具提示

下面的示例在光标处显示工具提示。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	TIP_INFO ti = { 0 };
	ti.cbSize = sizeof( ti );
	ti.pszTip = L"This is a tooltip.";
	ti.nFlags = SHOW_TIP_CURRENT_CARET;
	Editor_ShowTip( hwndView, &ti );
}
```

## 新文档

如果结果很长，请将其作为新文档打开。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring strResult = L"Name,Count\nApple,3\n";
	Editor_EditTemp( hwndView, strResult.c_str(), L"Result", L"", L"Text", CODEPAGE_UTF8, NULL, TEMP_INFO_NO_ID );
}
```

## 另请参阅

- [Editor\_OutputProcess](../macro/editor_outputprocess)
- [Editor\_EditTemp](../macro/editor_edittemp)
- [自定义分栏 (教程)](custom_bar)
- [运行其他程序 (教程)](external_program)
- [剪贴板和剪贴板历史记录 (教程)](clipboard)
