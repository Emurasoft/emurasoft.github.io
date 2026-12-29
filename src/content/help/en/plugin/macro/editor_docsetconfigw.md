# Editor\_DocSetConfigW

Changes the specified document to a configuration specified by a Unicode string. You can use this inline function or explicitly send the [EE\_SET\_CONFIGW](../message/ee_set_configw) message.

```cpp
BOOL Editor_DocSetConfigW( HWND hwnd, int iDoc, LPWSTR szConfigName );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iDoc`

Specifies the zero-based index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. If -1 is specified, the currently active document will be targeted.

`szConfigName`

Specifies a configuration by a Unicode string.

## Return Values

If the specified configuration exists and is selected, the return value is TRUE. Otherwise, the return value is FALSE.

## Examples

The following example changes the configurations of the documents of all tabs to Text.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = L"Text";
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		Editor_DocSetConfigW( hwndView, i, szConfig );
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 5.00 or later.
