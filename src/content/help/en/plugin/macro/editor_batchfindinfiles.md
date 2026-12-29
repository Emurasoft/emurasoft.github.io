# Editor\_BatchFindInFiles

Searches for multiple strings in multiple files in the specified location. The
list of searched files will be displayed in the current window. If the current
document is modified, a message prompt will ask to save the changes to the
current file. You can use this inline function or explicitly send the
[EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) message.

If FLAG\_FIND\_OUTPUT, FLAG\_FIND\_OPEN\_DIRECT, or FLAG\_FIND\_OPEN\_FILTER is specified, the current document is not changed.

```cpp
BOOL Editor_BatchFindInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pBatchGrepInfo );
```

This inline function is available only in C++.

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pBatchArray`

Specifies a pointer to the array of [FIND\_REPLACE\_INFO structures](../structure/find_replace_info).

`pBatchGrepInfo`

Specifies a pointer to the [BATCH\_GREP\_INFO structure](../structure/batch_grep_info).

## Return Value

Returns TRUE if successful, or FALSE if the user aborts or an error occurs.

## Examples

The following example searches the `*.txt` files of a folder for two strings at once.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR aFind[] = { L"TODO", L"FIXME" };
	FIND_REPLACE_INFO aInfo[_countof( aFind )] = { 0 };
	for( int i = 0; i < _countof( aFind ); i++ ){
		aInfo[i].cbSize = sizeof( FIND_REPLACE_INFO );
		aInfo[i].nFlags = FLAG_FIND_CASE;
		aInfo[i].pszFind = aFind[i];
	}
	BATCH_GREP_INFO bgi = { 0 };
	bgi.cbSize = sizeof( bgi );
	bgi.nBatchCount = _countof( aInfo );
	bgi.nBatchFlags = FLAG_FIND_RECURSIVE | FLAG_FIND_IGNORE_BINARY;
	bgi.pszPath = L"C:\\Projects\\*.txt";
	bgi.nCP = CODEPAGE_UTF8;
	Editor_BatchFindInFiles( hwndView, aInfo, &bgi );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 20.0 or later.
