# Running Commands and Macros (Tutorial)

A plug-in can run all commands of EmEditor and all macros. {{win}}

## Run a Command

The following example duplicates the current line, and changes the copy to uppercase. The IDs are listed in [List of Command IDs](../cmdid/list).

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_ExecCommand( hwndView, EEID_DUPLICATE_LINE );   // the cursor moves to the copy
	Editor_ExecCommand( hwndView, EEID_SELECT_LOGICAL_LINE );
	Editor_ExecCommand( hwndView, EEID_MAKE_UPPER );
}
```

The names of all commands begin with `EEID_`. They are defined in `plugin.h`.

## Check Whether a Command Is Available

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

## Run a Macro

If a macro can already do a part of the work, the plug-in can run it.

The following example runs a V8 macro that sorts the lines of the document.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LPCWSTR pszMacro =
		L"document.selection.SelectAll();\r\n"
		L"const lines = document.selection.Text.split( /\\r\\n|\\r|\\n/ );\r\n"
		L"const last = lines[lines.length - 1] === \"\" ? lines.pop() : null;\r\n"   // the text ends with a newline
		L"lines.sort();\r\n"
		L"if( last !== null )  lines.push( last );\r\n"
		L"document.selection.Text = lines.join( \"\\r\\n\" );\r\n";
	Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL, pszMacro, NULL, NULL, NULL, NULL );
}
```

## Run Another Plug-in

The following example runs the Word Count plug-in, and displays a message if the plug-in is not found.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const HRESULT hr = Editor_ExecPlugin( hwndView, L"WordCount.dll", PLUGIN_FLAG_EXEC_COMMAND, 0, 0, NULL );
	if( hr == E_CANNOT_FIND_PLUGIN ){
		MessageBoxW( hwndView, L"The plug-in is not found.", L"My Plug-in", MB_OK );
	}
}
```

## See Also

- [Plug-in or Macro?](../plugin_or_macro)
- [Editor\_OutputProcess](../macro/editor_outputprocess)
- [Exchanging Data with Macros and Plug-ins (Tutorial)](messages)
- [Running Other Programs (Tutorial)](external_program)
- [Several Commands in One Plug-in (Tutorial)](several_commands)
