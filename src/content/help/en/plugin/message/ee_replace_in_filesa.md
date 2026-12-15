# EE\_REPLACE\_IN\_FILESA

Replaces an ANSI string in multiple files in the specified path. You can send this message explicitly or use the
[Editor\_ReplaceInFilesA](../macro/editor_replaceinfilesa) inline function.

```cpp
EE_REPLACE_IN_FILESA
wParam = 0;
lParam = (LPARAM) (GREP_INFOA*) pGrepInfo;
```

## Parameters

`pGrepInfo`

Specifies a pointer to the [GREP\_INFOA Structure](../structure/grep_infoa).

## Return Value

Returns FALSE if the user aborts, or TRUE if not.

## Version

Supported on EmEditor Professional Version 4.02 or later.
