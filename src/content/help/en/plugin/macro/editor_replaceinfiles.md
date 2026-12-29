# Editor\_ReplaceInFiles

Replaces a Unicode string in multiple files in the specified location. You can
use this inline function or explicitly send the
[EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) message.

```cpp
BOOL Editor_ReplaceInFiles( HWND hwnd, GREP_INFO_EX* pGrepInfo );
```

This inline function is available only if `EE_STRICT` is defined before plugin.h is included.

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pGrepInfo`

Specifies a pointer to the [GREP\_INFO\_EX Structure](../structure/grep_info_ex).

## Return Value

Returns FALSE if the user aborts, or TRUE if not.

## Examples

The following example replaces `2025` with `2026` in the `*.txt` files of a folder. The original files are copied to a backup folder, which must exist.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GREP_INFO_EX gi = { 0 };
	gi.cbSize = sizeof( gi );
	gi.nCP = CODEPAGE_UTF8;
	gi.nFlags = FLAG_FIND_IGNORE_BINARY | FLAG_REPLACE_BACKUP;
	gi.pszFind = L"2025";
	gi.pszReplace = L"2026";
	gi.pszPath = L"C:\\Projects\\*.txt";
	gi.pszBackupPath = L"C:\\Projects\\Backup";
	if( Editor_ReplaceInFiles( hwndView, &gi ) ){
		WCHAR sz[80];
		swprintf_s( sz, L"%llu strings were replaced.", gi.nTotalCount );
		MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 15.7 or later.
