# Editor\_ExecCommand

Executes a specified command. You can use this inline function or explicitly send the [EE\_EXEC\_COMMAND](../message/ee_exec_command)
message.

```cpp
BOOL Editor_ExecCommand( HWND hwnd, UINT nCmdID );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nCmdID`

The identifier of the command to be executed. See
[Command IDs](../cmdid/index).

## Return Value

The return value is not used.

## Examples

The following example duplicates the current line, and changes the copy to uppercase. The IDs are listed in [Command IDs](../cmdid/index).

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ExecCommand( hwndView, EEID_DUPLICATE_LINE );
	Editor_ExecCommand( hwndView, EEID_DOWN );
	Editor_ExecCommand( hwndView, EEID_SELECT_LINE );
	Editor_ExecCommand( hwndView, EEID_MAKE_UPPER );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
