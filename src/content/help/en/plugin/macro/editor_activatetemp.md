# Editor\_ActivateTemp

Activates the existing temporary text. You can use this inline function or explicitly send the [EE\_EDIT\_TEMP](../message/ee_edit_temp)
message.

```cpp
UINT Editor_ActivateTemp( HWND hwnd, UINT nEditID, const POINT_PTR* pptInitialCaret = NULL );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nEditID`

Specifies the ID of the temporary text that you want to activate.

`pptInitialCaret`

Specifies the initial cursor position.

## Return Values

The return value is the ID of the temporary text (`nEditID`) if it is found. Otherwise, the return value is zero.

## Examples

The following example opens a text in a new tab the first time, and activates the same tab the next time.

```cpp
static UINT s_nTempID = 0;

void CMyFrame::OnCommand( HWND hwndView )
{
	if( s_nTempID != 0 && Editor_ActivateTemp( hwndView, s_nTempID ) != 0 )  return;
	s_nTempID = Editor_EditTemp( hwndView, L"Hello", L"My Note", L"", L"Text", CODEPAGE_UTF8 );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 9.00 or later.
