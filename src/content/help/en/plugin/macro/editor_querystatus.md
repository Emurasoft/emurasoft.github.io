# Editor\_QueryStatus

Queries the status of the command, whether the command is enabled, and whether
the status has been checked. You can use this inline function or explicitly send the [EE\_QUERY\_STATUS](../message/ee_query_status) message.

```cpp
BOOL Editor_QueryStatus( HWND hwnd, UINT nCmdID, BOOL* pbChecked );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nCmdID`

The identifier of the command on which the status is queried. See
[Command IDs](../cmdid/index).

`pbChecked`

Pointer to a variable that receives a status check (TRUE indicates the
command is checked, FALSE indicates the command is not checked). This parameter cannot be NULL. If it is NULL, the return value is zero.

## Return Values

If the command is enabled, the return value is nonzero. If the command is
not enabled, the return value is zero.

## Examples

The following example turns on **Marks** if it is turned off.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	BOOL bChecked = FALSE;
	const BOOL bEnabled = Editor_QueryStatus( hwndView, EEID_VIEW_MARKS, &bChecked );
	if( bEnabled && !bChecked ){
		Editor_ExecCommand( hwndView, EEID_VIEW_MARKS );
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
