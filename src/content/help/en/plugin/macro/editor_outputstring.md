# Editor\_OutputString

Appends a string to the Output Bar. You can use this inline function or explicitly send the [EE\_OUTPUT\_STRING](../message/ee_output_string) message.

```cpp
BOOL Editor_OutputString( HWND hwnd, LPCWSTR pszString, UINT flags );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pszString`

Specifies the string to be appended.

`flags`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_OPEN\_OUTPUT | Opens the Output Bar. |
| FLAG\_CLOSE\_OUTPUT | Closes the Output Bar. |
| FLAG\_FOCUS\_OUTPUT | Sets the keyboard focus to the Output Bar. |
| FLAG\_CLEAR\_OUTPUT | Clears the Output Bar. |
| FLAG\_GREP\_OUTPUT | Treats the contents of the Output Bar as Find in Files results, so that double-clicking a line jumps to the file and line, and does not wrap lines. The setting is reset when the Output Bar is cleared. |

## Return Values

If the message succeeds, the return value is nonzero. If the message fails,
the return value is zero.

## Version

Supported on EmEditor Version 7.00 or later.
