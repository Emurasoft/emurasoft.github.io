# Editor\_SaveTemp

Saves the temporary text if it is modified. You can use this inline function or explicitly send the [EE\_EDIT\_TEMP](../message/ee_edit_temp)
message.

```cpp
UINT Editor_SaveTemp( HWND hwnd, UINT nEditID );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nEditID`

Specifies the ID of the temporary text that you want to save.

## Return Values

The return value is the ID of the temporary text (`nEditID`) if it is found. Otherwise, the return value is zero.

## Examples

The following example opens a text in a new tab, and saves it when the plug-in is run again. If the text was modified, EmEditor then sends `EVENT_TEMP_SAVING` with the text.

```cpp
static UINT s_nTempID = 0;

void CMyFrame::OnCommand( HWND hwndView )
{
	if( s_nTempID != 0 && Editor_SaveTemp( hwndView, s_nTempID ) != 0 )  return;
	s_nTempID = Editor_EditTemp( hwndView, L"Hello", L"My Note", L"", L"Text", CODEPAGE_UTF8 );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_TEMP_SAVING ){
		TEMP_INFO* pInfo = (TEMP_INFO*)lParam;
		if( pInfo->nID == s_nTempID && !( pInfo->nFlags & TEMP_INFO_QUIT ) && pInfo->pszTempText != NULL ){
			MessageBoxW( hwndView, pInfo->pszTempText, L"My Plug-in", MB_OK );
		}
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 9.00 or later.
