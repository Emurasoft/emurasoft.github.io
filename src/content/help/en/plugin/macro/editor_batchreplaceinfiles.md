# Editor\_BatchReplaceInFiles

Replaces multiple strings in multiple files in the specified location. You can
use this inline function or explicitly send the
[EE\_REPLACE\_IN\_FILESW](../message/ee_replace_in_filesw) message.

```cpp
BOOL Editor_BatchReplaceInFiles( HWND hwnd, FIND_REPLACE_INFO* pBatchArray, BATCH_GREP_INFO* pGrepInfo );
```

This inline function is available only if `EE_STRICT` is defined before plugin.h is included.

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pBatchArray`

Specifies a pointer to the array of [FIND\_REPLACE\_INFO structures](../structure/find_replace_info).

`pGrepInfo`

Specifies a pointer to the [BATCH\_GREP\_INFO structure](../structure/batch_grep_info).

## Return Value

Returns FALSE if the user aborts, or TRUE if not.

## Examples

The following example replaces two words in the `*.txt` files of a folder.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR aPairs[][2] = { { L"colour", L"color" }, { L"grey", L"gray" } };
	FIND_REPLACE_INFO aInfo[_countof( aPairs )] = { 0 };
	for( int i = 0; i < _countof( aPairs ); i++ ){
		aInfo[i].cbSize = sizeof( FIND_REPLACE_INFO );
		aInfo[i].nFlags = FLAG_FIND_CASE | FLAG_FIND_ONLY_WORD;
		aInfo[i].pszFind = aPairs[i][0];
		aInfo[i].pszReplace = aPairs[i][1];
	}
	BATCH_GREP_INFO bgi = { 0 };
	bgi.cbSize = sizeof( bgi );
	bgi.nBatchCount = _countof( aInfo );
	bgi.nBatchFlags = FLAG_FIND_IGNORE_BINARY | FLAG_REPLACE_BACKUP;
	bgi.pszPath = L"C:\\Projects\\*.txt";
	bgi.pszBackupPath = L"C:\\Projects\\Backup";
	bgi.nCP = CODEPAGE_UTF8;
	if( Editor_BatchReplaceInFiles( hwndView, aInfo, &bgi ) ){
		WCHAR sz[80];
		swprintf_s( sz, L"%llu strings were replaced.", bgi.nTotalCount );
		MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 20.0 or later.
