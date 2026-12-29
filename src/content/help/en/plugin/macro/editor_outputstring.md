# Editor\_OutputString

Appends a string to the Output Bar. You can use this inline function or explicitly send the [EE\_OUTPUT\_STRING](../message/ee_output_string) message.

```cpp
BOOL Editor_OutputString( HWND hwnd, LPCWSTR pszString, UINT flags );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pszString`

Specifies the string to be appended. This parameter can be NULL if you only want to open, close, or clear the Output Bar.

`flags`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_OPEN\_OUTPUT | Opens the Output Bar. |
| FLAG\_CLOSE\_OUTPUT | Closes the Output Bar. |
| FLAG\_FOCUS\_OUTPUT | Sets the keyboard focus to the Output Bar. |
| FLAG\_CLEAR\_OUTPUT | Clears the Output Bar. |
| FLAG\_GREP\_OUTPUT | Treats the contents of the Output Bar as Find in Files results, so that double-clicking a line jumps to the file and line. If the Output Bar has not been opened yet, it also does not wrap lines. The setting is reset when the Output Bar is cleared. |

## Return Values

If the message succeeds, the return value is nonzero. If the message fails,
the return value is zero.

## Examples

The following example writes a line to the Output bar, and opens the bar.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"Lines: %Iu\r\n", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
	Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 7.00 or later.
