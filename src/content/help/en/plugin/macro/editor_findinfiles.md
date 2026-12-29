# Editor\_FindInFiles

Searches for a Unicode string in multiple files in the specified location. The
list of searched files will be displayed in the current window. If the current
document is modified, a message prompt will ask to save the changes to the
current file. You can use this inline function or explicitly send the
[EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) message.

If FLAG\_FIND\_OUTPUT, FLAG\_FIND\_OPEN\_DIRECT, or FLAG\_FIND\_OPEN\_FILTER is specified, the current document is not changed.

```cpp
BOOL Editor_FindInFiles( HWND hwnd, GREP_INFO_EX* pGrepInfo );
```

This inline function is available only in C++.

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pGrepInfo`

Specifies a pointer to the [GREP\_INFO\_EX Structure](../structure/grep_info_ex).

## Return Value

Returns TRUE if successful, or FALSE if the user aborts or an error occurs.

## Examples

The following example searches the `*.txt` files of a folder for `TODO`, and displays the result in the current window, in place of the current document.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GREP_INFO_EX gi = { 0 };
	gi.cbSize = sizeof( gi );
	gi.nCP = CODEPAGE_UTF8;
	gi.nFlags = FLAG_FIND_CASE | FLAG_FIND_RECURSIVE | FLAG_FIND_IGNORE_BINARY;
	gi.pszFind = L"TODO";
	gi.pszPath = L"C:\\Projects\\*.txt";
	Editor_FindInFiles( hwndView, &gi );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 15.7 or later.
