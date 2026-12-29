# Order of the Events (Tutorial)

When the user does one thing, EmEditor often sends several events. This page shows which events come, and in which order. {{win}}

## Events by Action

The table shows what EmEditor 26.5 sends. A plus sign means that the events come together in one call. An arrow means that they come in separate calls.

| What the user does | Events |
| --- | --- |
| Starts EmEditor with a file | EVENT\_CREATE\_FRAME → EVENT\_SET\_FOCUS → EVENT\_FILE\_OPENED → EVENT\_DOC\_SEL\_CHANGED |
| Types a character, or presses Enter | EVENT\_HISTORY → EVENT\_CARET\_MOVED + EVENT\_CHANGE → EVENT\_CHAR |
| Presses Backspace, or uses Undo or Redo | EVENT\_HISTORY → EVENT\_CARET\_MOVED + EVENT\_CHANGE |
| Changes the text for the first time | The same events, with EVENT\_MODIFIED in the call of EVENT\_CHANGE |
| Moves the cursor | EVENT\_CARET\_MOVED, and EVENT\_SCROLL if the text scrolls |
| Selects text | EVENT\_CARET\_MOVED → EVENT\_SEL\_CHANGED |
| Sorts the lines, or deletes duplicate lines | EVENT\_CHANGE |
| Saves the file | EVENT\_SAVING → EVENT\_MODIFIED + EVENT\_CHANGE |
| Reloads the file | EVENT\_FILE\_OPENED → EVENT\_CHANGE |
| Creates a document | EVENT\_DOC\_SEL\_CHANGED → EVENT\_CONFIG\_CHANGED |
| Selects another tab | EVENT\_DOC\_SEL\_CHANGED, and then EVENT\_CONFIG\_CHANGED if the other document has a different configuration |
| Closes a tab | EVENT\_DOC\_CLOSE → EVENT\_DOC\_SEL\_CHANGED |
| Closes EmEditor | EVENT\_DOC\_CLOSE → EVENT\_CLOSE\_FRAME |

Do not depend on every detail. Another version can combine the events in a different way, and a command can send EVENT\_SEL\_CHANGED or EVENT\_CARET\_MOVED more than once.

## What This Means for Your Plug-in

- When EVENT\_CHANGE or EVENT\_CHAR comes, the document already contains the new text.
- EVENT\_CHANGE also comes when a file is saved. The text may be the same as before.
- EVENT\_SEL\_CHANGED can come when nothing is selected. Read the selection before you use it.
- EVENT\_CHAR does not come for Backspace, Delete, or pasted text. To notice all changes, use EVENT\_CHANGE.
- EVENT\_HISTORY does not come for Replace All, sorting, and other commands that change many lines at once.
- EVENT\_CLOSE does not come when EmEditor is closed, and the framework does not pass it to your class. Save your data when EVENT\_CLOSE\_FRAME comes.

## Look at the Events Yourself

This plug-in writes the events to the file `events.txt` in the folder of temporary files. Do an action, and then open the file.

```cpp
static void WriteLog( LPCWSTR pszText )
{
	WCHAR szPath[MAX_PATH];
	if( ExpandEnvironmentStringsW( L"%TEMP%\\events.txt", szPath, _countof( szPath ) ) == 0 )  return;
	FILE* fp = NULL;
	if( _wfopen_s( &fp, szPath, L"a, ccs=UTF-8" ) != 0 || fp == NULL )  return;
	fputws( pszText, fp );
	fclose( fp );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	static const struct { UINT nEvent; LPCWSTR pszName; } aEvents[] = {
		{ EVENT_CREATE_FRAME, L"CREATE_FRAME" }, { EVENT_CLOSE_FRAME, L"CLOSE_FRAME" },
		{ EVENT_FILE_OPENED, L"FILE_OPENED" }, { EVENT_DOC_SEL_CHANGED, L"DOC_SEL_CHANGED" },
		{ EVENT_DOC_CLOSE, L"DOC_CLOSE" }, { EVENT_CONFIG_CHANGED, L"CONFIG_CHANGED" },
		{ EVENT_SAVING, L"SAVING" }, { EVENT_MODIFIED, L"MODIFIED" },
		{ EVENT_CHANGE, L"CHANGE" }, { EVENT_CHAR, L"CHAR" }, { EVENT_HISTORY, L"HISTORY" },
		{ EVENT_SEL_CHANGED, L"SEL_CHANGED" }, { EVENT_CARET_MOVED, L"CARET_MOVED" },
		{ EVENT_SCROLL, L"SCROLL" }, { EVENT_SET_FOCUS, L"SET_FOCUS" }, { EVENT_KILL_FOCUS, L"KILL_FOCUS" },
	};
	std::wstring str;
	for( const auto& e : aEvents ){
		if( nEvent & e.nEvent )  str += std::wstring( e.pszName ) + L" ";
	}
	if( str.empty() )  return;   // for example, EVENT_IDLE
	WCHAR sz[40];
	swprintf_s( sz, L"lParam=%IX\n", (UINT_PTR)lParam );
	WriteLog( ( str + sz ).c_str() );
}
```

## See Also

- [Responding to Events (Tutorial)](events)
- [Events](../event/index)
- [Reliable Plug-ins (Tutorial)](reliable)
