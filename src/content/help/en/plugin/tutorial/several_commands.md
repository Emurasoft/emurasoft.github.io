# Several Commands in One Plug-in (Tutorial)

EmEditor shows one menu item and one toolbar button for each plug-in, and the user can assign a shortcut key only to this item. This page shows how one plug-in can still offer several commands. {{win}}

## Which Way Is Best

| You want | Solution |
| --- | --- |
| The user selects a command from a list | A menu, as in the example below |
| A button for each command | [Your own toolbar](toolbar), or a [custom bar](custom_bar) |
| A shortcut key for each command | A short macro for each command, as in the example below |
| Two commands that do almost the same | Check a key: if `GetKeyState( VK_SHIFT ) < 0`, the user holds down the Shift key |
| Commands that have nothing to do with each other | A plug-in for each command |

## Example

This plug-in has three commands. If the user runs the plug-in, a menu appears. A macro can run each command without the menu.

Add these lines to the class. The first one takes the place of the function `UserMessage` that returns 0.

```cpp
LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam );
bool RunCommand( HWND hwndView, int nCommand );
```

```cpp
enum {
	CMD_UPPER = 1,
	CMD_LOWER,
	CMD_DATE,
};

// All ways to run a command end here.
bool CMyFrame::RunCommand( HWND hwndView, int nCommand )
{
	switch( nCommand ){
	case CMD_UPPER:
		return Editor_ExecCommand( hwndView, EEID_MAKE_UPPER ) != FALSE;
	case CMD_LOWER:
		return Editor_ExecCommand( hwndView, EEID_MAKE_LOWER ) != FALSE;
	case CMD_DATE:
	{
		WCHAR sz[80];
		if( GetDateFormatEx( LOCALE_NAME_USER_DEFAULT, DATE_SHORTDATE, NULL, NULL, sz, _countof( sz ), NULL ) == 0 )  return false;
		Editor_InsertW( hwndView, sz );
		return true;
	}
	}
	return false;   // unknown command
}

// The user runs the plug-in: a menu asks which command to run.
void CMyFrame::OnCommand( HWND hwndView )
{
	HMENU hMenu = CreatePopupMenu();
	AppendMenuW( hMenu, MF_STRING, CMD_UPPER, L"&Uppercase" );
	AppendMenuW( hMenu, MF_STRING, CMD_LOWER, L"&Lowercase" );
	AppendMenuW( hMenu, MF_STRING, CMD_DATE, L"Insert &Date" );
	POINT pt;
	GetCursorPos( &pt );
	const int nCommand = TrackPopupMenu( hMenu, TPM_RETURNCMD | TPM_NONOTIFY, pt.x, pt.y, 0, hwndView, NULL );
	DestroyMenu( hMenu );
	if( nCommand != 0 )  RunCommand( hwndView, nCommand );
}

// A macro sends the number of the command.
LRESULT CMyFrame::UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )
{
	return RunCommand( hwndView, (int)wParam );
}
```

The menu appears at the mouse pointer. If the user usually runs the plug-in with a key, the position of the cursor is better. See [Asking the User (Tutorial)](ask_user).

## A Shortcut Key for Each Command

1. Write a macro with one line for each command. The last number is the number of the command, here 1 for uppercase:

```javascript
editor.ExecutePlugin( "MyPlugin.dll", eePluginUserMessage, 1 );
```

2. Save the macro, for example as `Uppercase.jsee`, and add it to **My Macros**. See [To Run a Macro File](../../howto/macro/macro_run).
3. Assign a key to the macro on the [**Keyboard** page](../../dlg/properties/keyboard/index) of Configuration Properties.

A macro in **My Macros** also has a button on the Macros toolbar.

If you share the plug-in, provide the macros together with it. Do not change the numbers of the commands in a new version, because the macros of the users contain them.

## See Also

- [Exchanging Data with Macros and Plug-ins (Tutorial)](messages)
- [Running Commands and Macros (Tutorial)](commands)
- [Editor\_ExecPlugin](../macro/editor_execplugin)
- [ExecutePlugin method](../../macro/editor/editor_executeplugin)
