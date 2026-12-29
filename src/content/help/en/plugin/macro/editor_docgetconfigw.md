# Editor\_DocGetConfigW

Retrieves the selected configuration name for the specified document as a Unicode string. You can use this inline function or explicitly send the [EE\_GET\_CONFIGW](../message/ee_get_configw) message.

```cpp
void Editor_DocGetConfigW( HWND hwnd, int iDoc, LPWSTR szConfigName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iDoc`

Specifies the zero-based index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. If -1 is specified, the currently active document will be targeted.

`szConfigName`

Specifies a buffer that will receive the configuration name. The buffer
size must be at least MAX\_CONFIG\_NAME in words.

## Return Values

The return value is not used.

## Examples

The following example displays the configurations of the documents of all tabs.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
		Editor_DocGetConfigW( hwndView, i, szConfig );
		str += szConfig;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 5.00 or later.
