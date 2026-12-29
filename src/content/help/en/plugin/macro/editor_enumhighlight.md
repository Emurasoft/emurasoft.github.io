# Editor\_EnumHighlight

Enumerates highlighted strings. You can use this inline function or explicitly send the [EE\_ENUM\_HIGHLIGHT](../message/ee_enum_highlight) message.

```cpp
size_t Editor_EnumHighlight( HWND hwnd, LPWSTR pBuf, size_t cchBuf );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`cchBuf`

Specifies the size of the buffer in characters. Note that two null characters will be added at the end of the list of highlighted strings. If 0 is specified, this message returns the size necessary to retrieve the list of highlighted strings.

`pBuf`

Specifies the pointer to the buffer to retrieve the list of highlighted strings. In this buffer, the list of highlighted strings each separated by a null character will be retrieved. Two null characters will be added at the end of the list of
highlighted strings. If `cchBuf` is 0, `pBuf` can be NULL.

The first character of each string represents the color and a combination of the following values.

| Value | Meaning |
| --- | --- |
| From 0 to 9 | color. Use HIGHLIGHT\_COLOR\_MASK for mask. |
| HIGHLIGHT\_WORD | whole word only. |
| HIGHLIGHT\_RIGHT\_SIDE | highlight right side. |
| HIGHLIGHT\_INSIDE\_TAG | inside tag only. |
| HIGHLIGHT\_REG\_EXP | regular expression. |
| HIGHLIGHT\_CASE | match case. |
| HIGHLIGHT\_RIGHT\_ALL | highlight right all. |

This character can be 0, so an empty string is not always the end of the list. Read up to the returned size.

## Return Values

The return value is the size necessary to retrieve the list of highlighted strings.

## Examples

The following example writes the highlighted strings of the configuration to the Output bar. The first character of each string has the color and the options. It can be 0, so the loop ends at the end of the buffer, not at an empty string.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const size_t cch = Editor_EnumHighlight( hwndView, NULL, 0 );
	if( cch <= 1 )  return;   // no highlighted strings
	std::vector<WCHAR> buf( cch );
	Editor_EnumHighlight( hwndView, buf.data(), (UINT)cch );

	std::wstring str;
	LPCWSTR p = buf.data();
	LPCWSTR pEnd = p + cch - 1;
	while( p < pEnd ){
		WCHAR szColor[20];
		swprintf_s( szColor, L"Color %d: ", ( *p++ & HIGHLIGHT_COLOR_MASK ) + 1 );
		str += szColor;
		str += p;
		str += L"\r\n";
		p += wcslen( p ) + 1;
	}
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 7.00 or later.
