# Displaying Messages and Results (Tutorial)

A message box stops the user. There are better places for most messages. {{win}}

## Status Bar

The following example displays a warning on the status bar.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetStatusW( hwndView, L"The document has long lines.", STATUS_FLAG_WARNING );
}
```

## Output Bar

Use the Output bar for a result with several lines.

The following example writes a line to the Output bar, and opens the bar.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"Lines: %Iu\r\n", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
	Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
}
```

If a line in the Output bar has the form `C:\folder\file.txt(12): text`, the user can double-click it to jump to that line.

## Tooltip

The following example displays a tooltip at the cursor.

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

## New Document

For a long result, open it as a new document.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring strResult = L"Name,Count\nApple,3\n";
	Editor_EditTemp( hwndView, strResult.c_str(), L"Result", L"", L"Text", CODEPAGE_UTF8, NULL, TEMP_INFO_NO_ID );
}
```

## See Also

- [Editor\_OutputProcess](../macro/editor_outputprocess)
- [Editor\_EditTemp](../macro/editor_edittemp)
- [Custom Bar (Tutorial)](custom_bar)
- [Running Other Programs (Tutorial)](external_program)
- [Clipboard and Clipboard History (Tutorial)](clipboard)
