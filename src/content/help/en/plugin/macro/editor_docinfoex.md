# Editor\_DocInfoEx

Retrieves or sets the value of one of the information parameters used by
EmEditor. You can use this inline function or explicitly send the
[EE\_INFO\_EX message](../message/ee_info_ex).

```cpp
LRESULT Editor_DocInfoEx( HWND hwnd, HEEDOC hDoc, UINT nCmd, LPARAM lParam );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nCmd`

Specifies a parameter to retrieve or set. Please see the
[`EE_INFO` message](../message/ee_info) for the list of commands.

`hDoc`

Specifies the handle to the target document. If NULL is specified, the currently active document will be targeted. This parameter may not be used depending on nCmd. The document must still be open in the frame window.

`lParam`

Depends on the parameter specified.

## Return Values

Depends on the parameter specified.

## Examples

The following example displays the paths of all open documents.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		WCHAR szPath[MAX_PATH] = { 0 };
		Editor_DocInfoEx( hwndView, hDoc, EI_GET_FILE_NAMEW, (LPARAM)szPath );
		str += szPath;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 21.8 or later.
