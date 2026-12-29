# Editor\_DocSaveFileW

Saves the text of the specified document to a specified file. The file name is specified as a Unicode string. You can use this inline function or explicitly send the
[EE\_SAVE\_FILEW](../message/ee_save_filew) message.

```cpp
BOOL Editor_DocSaveFileW( HWND hwnd, int iDoc, BOOL bReplace, LPWSTR szFileName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iDoc`

Specifies the zero-based index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. If -1 is specified, the currently active document will be targeted.

`bReplace`

Specifies TRUE if the text will be saved under a specified name; the
file name EmEditor holds and the title shown on the EmEditor Window will be
changed. Specifies FALSE if the copy of the text is saved; the file name
EmEditor holds will not be changed.

`szFileName`

Specifies a full path file name. If this parameter is NULL, the user is prompted for a file name with the **Save As** dialog box.

## Return Values

If it is succeeded, the return value is nonzero. If it isn't succeeded, the
return value is zero.

## Examples

The following example saves copies of the documents of all tabs to the `Temp` folder as `copy1.txt`, `copy2.txt` and so on.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		WCHAR szPath[MAX_PATH], szName[40];
		GetTempPathW( _countof( szPath ), szPath );
		swprintf_s( szName, L"copy%d.txt", i + 1 );
		wcscat_s( szPath, szName );
		Editor_DocSaveFileW( hwndView, i, FALSE, szPath );
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 5.00 or later.
