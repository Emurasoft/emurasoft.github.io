# Exchanging Data with Macros and Plug-ins (Tutorial)

Macros and other plug-ins can call your plug-in, send a number and a string to it, and get a number back. In this way, a macro can use code that is written in C++. {{win}}

## Answer a Message

You choose the numbers of the messages and their meanings. The following plug-in knows two messages.

```cpp
enum {
	MSG_GET_COUNT = 1,   // returns the number of matches of the string in the document
	MSG_INSERT_LIST = 2,   // inserts each item of the string, separated by commas, in a line
};

LRESULT CMyFrame::UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )
{
	LPCWSTR psz = (LPCWSTR)lParam;
	if( psz == NULL || *psz == 0 )  return -1;

	switch( wParam ){
	case MSG_GET_COUNT:
	{
		UINT64 nCount = 0;
		Editor_FindReplace( hwndView, FLAG_FIND_COUNT | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, psz, NULL, &nCount, NULL );
		return (LRESULT)nCount;
	}
	case MSG_INSERT_LIST:
	{
		std::wstring str;
		for( LPCWSTR p = psz; *p; p++ )  str += ( *p == L',' ) ? L'\n' : *p;
		Editor_InsertW( hwndView, str.c_str(), true );
		return 0;
	}
	}
	return -1;   // unknown message
}
```

Add this line to the class, in place of the function `UserMessage` that returns 0:

```cpp
LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam );
```

The string is valid only during the call. Copy it if you need it later.

## Call the Plug-in from a Macro

The macro passes the number of the message and the string to [`ExecutePlugin`](../../macro/editor/editor_executeplugin). The plug-in must be in the list of the Customize Plug-ins dialog box.

```javascript
n = editor.ExecutePlugin( "MyPlugin.dll", eePluginUserMessage, 1, "TODO" );
alert( n );
editor.ExecutePlugin( "MyPlugin.dll", eePluginUserMessage, 2, "apple,banana,cherry" );
```

If the DLL is not in the `PlugIns` folder of EmEditor, use its full path, and add `eePluginAbsolutePath` to the flags. The next example needs `PLUGIN_FLAG_ABSOLUTE_PATH` in this case.

## Call the Plug-in from Another Plug-in

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LONG_PTR nResult = 0;
	const HRESULT hr = Editor_ExecPlugin( hwndView, L"MyPlugin.dll", PLUGIN_FLAG_USER_MSG, 1, (LPARAM)L"TODO", &nResult );
	if( FAILED( hr ) )  return;   // for example, E_CANNOT_FIND_PLUGIN

	WCHAR sz[80];
	swprintf_s( sz, L"%Id matches", nResult );
	Editor_SetStatusW( hwndView, sz );
}
```

`lParam` can be a pointer to a structure of your own if both plug-ins are yours. A macro can pass only a string.

## Get a Text Back from a Macro

A plug-in can also use a macro to do a part of its work, for example with functions of JavaScript. The macro returns a text with [`Interface.write`](../../macro/interface/write).

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	HGLOBAL hResult = NULL;
	const HRESULT hr = Editor_RunMacro( hwndView, RUN_TEXT | MACRO_SYNC_ONLY, MACRO_LANG_V8, NULL,
		L"Interface.write( new Date( 2026, 0, 31 ).getDate() + \" \" + document.selection.Text.toUpperCase() );", NULL, NULL, NULL, &hResult );
	if( hr == S_OK && hResult != NULL ){
		LPCWSTR psz = (LPCWSTR)GlobalLock( hResult );
		if( psz != NULL ){
			Editor_InsertW( hwndView, psz, true );
			GlobalUnlock( hResult );
		}
	}
	if( hResult != NULL )  GlobalFree( hResult );
}
```

## See Also

- [Running Commands and Macros (Tutorial)](commands)
- [EP\_USER\_MSG](../plugin_message/ep_user_msg)
- [Editor\_ExecPlugin](../macro/editor_execplugin)
- [Editor\_RunMacro](../macro/editor_runmacro)
- [Several Commands in One Plug-in (Tutorial)](several_commands)
