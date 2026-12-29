# Editor\_GetDroppedFile

Retrieves the most recently dropped file. You can use this inline function or explicitly send the [EE\_GET\_DROPPED\_FILE](../message/ee_get_dropped_file)
message.

```cpp
UINT Editor_GetDroppedFile( HWND hwnd, int nIndex, LPWSTR pszBuf );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nIndex`

Specifies the index of the dropped file. A zero-based index should be specified. If -1 is specified, the total number of the dropped files will be returned.

`pszBuf`

Specifies a buffer that will receive the dropped file name. The buffer size must be at least MAX\_PATH in characters. This parameter can be NULL if -1 is specified in nIndex.

## Return Values

The return value is nonzero if the dropped file exists for
the specified index. If -1 is specified in nIndex, the return value is the
total number of the dropped files.

## Examples

The following example inserts the paths of the files that are dropped onto the window. `UseDroppedFiles` returns TRUE, so EmEditor does not open the files. Without it, EmEditor opens the files before the event comes, and the paths would be inserted into the last opened file. See [Dropped Files (Tutorial)](../tutorial/dropped_files).

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_DROPPED ){
		const UINT nCount = Editor_GetDroppedFile( hwndView, -1, NULL );
		for( UINT i = 0; i < nCount; i++ ){
			WCHAR szPath[MAX_PATH] = { 0 };
			Editor_GetDroppedFile( hwndView, i, szPath );
			Editor_InsertW( hwndView, szPath );
			Editor_InsertW( hwndView, L"\r\n" );
		}
	}
}

BOOL CMyFrame::UseDroppedFiles( HWND /*hwndView*/ )
{
	return TRUE;
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 8.00 or later.
