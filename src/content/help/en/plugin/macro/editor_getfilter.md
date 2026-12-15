# Editor\_GetFilter

Retrieves the filter strings and settings for the current document. You can use this inline function or explicitly send
the [EE\_GET\_FILTER](../message/ee_get_filter) message.

```cpp
int Editor_GetFilter( HWND hwnd, int iFilter, LPWSTR pszFilter, UINT cchFilter, int* piColumn, DWORD64* pnFlags, INT_PTR* pxBegin, INT_PTR* pxEnd );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iFilter`

Specifies the zero-based index of the filter level to retrieve. If -1 is specified, the function returns the number of filters, and the other parameters are not used.

`pszFilter`

Specifies a buffer to retrieve the filter string.

`cchFilter`

Specifies the size of the buffer in characters to retrieve the filter string.

`piColumn`

Specifies the pointer to the integer to retrieve the index of the column of the text where the filter is applied. This index becomes -1 if the whole lines are searched for the filter.

`pnFlags`

Specifies the pointer to the 64-bit integer to retrieve the flags. The retrieved flags can be a combination of the following values.

|     |     |
| --- | --- |
| FLAG\_FIND\_CASE | Matches cases. |
| FLAG\_FIND\_ESCAPE | Uses escape sequences. |
| FLAG\_FIND\_LOGICAL\_OR | Specifies a logical disjunction (logical OR) to the previous level in case of multiple levels of the filter. |
| FLAG\_FIND\_NEGATIVE | Shows the Filter toolbar and excludes the lines that match the specified string. |
| FLAG\_FIND\_ONLY\_WORD | Searches only words. |
| FLAG\_FIND\_REG\_EXP | Uses a regular expression. |

`pxBegin`

Specifies the pointer to the integer to retrieve the index of beginning of the column (in logical characters) of the text to be searched. This value can be -1 if the last portion of the text should be counted as specified as `xEnd`.

`pxEnd`

Specifies the pointer to the integer to retrieve the index of ending of the column (in logical characters) of the text to be searched. This value can be -1 if all the rest of the text should be searched.

## Return Values

The return value
is TRUE if the iFilter is 0 or larger and the message was successful. The return value is the number of filters if the iFilter is -1. The return value is 0 if the Filter toolbar has not been created.

## Version

Supported on EmEditor Professional Version 16.0 or later.
