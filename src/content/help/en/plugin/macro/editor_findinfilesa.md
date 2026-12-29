# Editor\_FindInFilesA

Searches for an ANSI string in multiple files in the specified location. The
list of searched files will be displayed in the current window. If the current
document is modified, a message prompt will ask to save the
changes to the current file. You can use this inline function or explicitly send the
[EE\_FIND\_IN\_FILESA](../message/ee_find_in_filesa) message.

The current document is closed even if FLAG\_FIND\_OUTPUT, FLAG\_FIND\_OPEN\_DIRECT, or FLAG\_FIND\_OPEN\_FILTER is specified. To keep it, use the [Editor\_FindInFiles inline function](editor_findinfiles) instead.

```cpp
BOOL Editor_FindInFilesA( HWND hwnd, GREP_INFOA* pGrepInfo );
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
