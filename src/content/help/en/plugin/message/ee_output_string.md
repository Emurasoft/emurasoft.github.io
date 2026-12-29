# EE\_OUTPUT\_STRING

Appends a string to the Output Bar. You can send this
message explicitly or use the [Editor\_OutputString](../macro/editor_outputstring) inline function.

```cpp
EE_OUTPUT_STRING
wParam = nFlags;
lParam = (LPARAM) (LPCWSTR) szString;
```

## Parameters

`nFlags`

Specifies a combination of the following values.

| Value | Meaning |
| --- | --- |
| FLAG\_OPEN\_OUTPUT | Opens the Output Bar. |
| FLAG\_CLOSE\_OUTPUT | Closes the Output Bar. |
| FLAG\_FOCUS\_OUTPUT | Sets the keyboard focus to the Output Bar. |
| FLAG\_CLEAR\_OUTPUT | Clears the contents of the Output Bar. |
| FLAG\_GREP\_OUTPUT | Treats the contents of the Output Bar as Find in Files results, so that double-clicking a line jumps to the file and line. If the Output Bar has not been opened yet, it also does not wrap lines. The setting is reset when the Output Bar is cleared. |

`szString`

Specifies the string to be appended. This parameter can be NULL if you only want to open, close, or clear the Output Bar.

## Return Values

If the message succeeds, the return value is nonzero. If the message fails,
the return value is zero.

## Version

Supported on EmEditor Version 7.00 or later.
