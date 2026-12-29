# Editor\_ReplaceInFilesA

Replaces an ANSI string in multiple files in the specified location. You can use this inline function or explicitly send the [EE\_REPLACE\_IN\_FILESA message](../message/ee_replace_in_filesa).

```cpp
BOOL Editor_ReplaceInFilesA( HWND hwnd, GREP_INFOA* pGrepInfo );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pGrepInfo`

Specifies a pointer to the [GREP\_INFOA Structure](../structure/grep_infoa).

## Return Value

Returns TRUE if successful, or FALSE if the user aborts or an error occurs.

## Version

Supported on EmEditor Professional Version 4.02 or later.
