# Editor\_CloseTemp

Closes the temporary text. You can use this inline function or explicitly send the [EE\_EDIT\_TEMP](../message/ee_edit_temp)
message.

```cpp
UINT Editor_CloseTemp( HWND hwnd, UINT nEditID );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nEditID`

Specifies the ID of the temporary text that you want to close. The ID must not be 0. If it is 0, EmEditor uses the first ordinary document of the window instead.

## Return Values

The return value is not used.

## Examples

The following example opens a text in a new tab, and closes the tab when the plug-in is run again.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nTempID == 0 ){
		m_nTempID = Editor_EditTemp( hwndView, L"Hello", L"My Note", L"", L"Text", CODEPAGE_UTF8 );
	}
	else {
		Editor_CloseTemp( hwndView, m_nTempID );
		m_nTempID = 0;
	}
}
```

Add this line to the class:

```cpp
UINT m_nTempID = 0;
```

The ID belongs to one window, so it is a member of the class and not a static variable.

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Version 9.00 or later.
