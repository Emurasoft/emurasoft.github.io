# Editor\_ReplaceInFilesW

Replaces a Unicode string in multiple files in the specified location. You can
use this inline function or explicitly send the
[EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) message. This inline function is obsolete. Newer plug-ins should use the [Editor\_ReplaceInFiles inline function](editor_replaceinfiles) instead.

```cpp
BOOL Editor_ReplaceInFilesW( HWND hwnd, GREP_INFOW* pGrepInfo );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pGrepInfo`

Specifies a pointer to the [GREP\_INFOW Structure](../structure/grep_infow).

## Return Value

Returns TRUE if successful, or FALSE if the user aborts or an error occurs.

## Version

Supported on EmEditor Professional Version 4.02 or later.
