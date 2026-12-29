# Editor\_DocInfo

Retrieves or sets the value of one of the information parameters used by
EmEditor. You can use this inline function or explicitly send the
[EE\_INFO](../message/ee_info) message.

```cpp
LRESULT Editor_DocInfo( HWND hwnd, int iDoc, WPARAM nCmd, LPARAM lParam );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nCmd`

Specifies a parameter to retrieve or set. Please see the
[EE\_INFO](../message/ee_info) message for the list of commands.

`iDoc`

Specifies the zero-based index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. If -1 is specified, the currently active document will be targeted.

`lParam`

Depends on the parameter specified.

## Return Values

Depends on the parameter specified.

## Examples

The following example displays the titles of the documents of all tabs.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		WCHAR szTitle[MAX_PATH] = { 0 };
		Editor_DocInfo( hwndView, i, EI_GET_SHORT_TITLEW, (LPARAM)szTitle );
		str += szTitle;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 5.00 or later.
