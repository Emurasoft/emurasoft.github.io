# EE\_FIND\_IN\_FILESA

Searches for an ANSI string from multiple files in the specified path. The
list of searched files will be displayed in the current window. If the current
document is modified, displays the prompt message box whether to save the
changes to the current file. You can send this message explicitly or use the
[Editor\_FindInFilesA](../macro/editor_findinfilesa) inline function.

```cpp
EE_FIND_IN_FILESA
wParam = 0;
lParam = (LPARAM) (GREP_INFOA*) pGrepInfo;
```

## Parameters

`pGrepInfo`

Specifies a pointer to the [GREP\_INFOA Structure](../structure/grep_infoa).

## Return Value

Returns TRUE if successful, or FALSE if the user aborts or an error occurs.

## Version

Supported on EmEditor Professional Version 4.02 or later.
