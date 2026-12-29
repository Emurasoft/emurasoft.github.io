# Responding to Events (Tutorial)

EmEditor calls `OnEvents` when the user moves the cursor, changes the text, opens a file, and so on. {{win}}

## Display Information All the Time

This plug-in shows the number of the selected characters on the status bar. The user turns it on and off with the same command.

```cpp
static bool s_bOn = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bOn = !s_bOn;
	if( !s_bOn )  Editor_SetStatusW( hwndView, L"" );
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = s_bOn;
	return TRUE;
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( s_bOn && ( nEvent & ( EVENT_SEL_CHANGED | EVENT_DOC_SEL_CHANGED ) ) ){
		const UINT_PTR nLen = Editor_GetSelLength( hwndView );
		WCHAR sz[80];
		swprintf_s( sz, L"%Iu characters are selected.", nLen );
		Editor_SetStatusW( hwndView, sz );
	}
}
```

One call can report several events, so test each event with `&`, not with `==`. [Events](../event/index) lists all events.

## Do Something Before a File Is Saved

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_SAVING ){
		HEEDOC hDoc = (HEEDOC)lParam;
		WCHAR szPath[MAX_PATH] = { 0 };
		Editor_DocInfoEx( hwndView, hDoc, EI_GET_FILE_NAMEW, (LPARAM)szPath );
		WCHAR sz[MAX_PATH + 40];
		swprintf_s( sz, L"Saving %s\r\n", szPath );
		Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
	}
}
```

## Which Event to Use

| When | Event |
| --- | --- |
| The text was changed. | `EVENT_CHANGE` |
| The user typed a character. | `EVENT_CHAR` |
| The cursor was moved. | `EVENT_CARET_MOVED` |
| The user selected another tab. | `EVENT_DOC_SEL_CHANGED` |
| A file was opened. | `EVENT_FILE_OPENED` |
| A file is going to be saved. | `EVENT_SAVING` |
| A tab is going to be closed. | `EVENT_DOC_CLOSE` |
| The configuration was changed. | `EVENT_CONFIG_CHANGED` |
| The window was created or is going to be closed. | `EVENT_CREATE_FRAME`, `EVENT_CLOSE_FRAME` |
| EmEditor has nothing to do. | `EVENT_IDLE` |

## Keep the Editor Fast

`EVENT_CHANGE` and `EVENT_CARET_MOVED` come each time that the user presses a key. Do only a little work there. If the work takes longer, set a flag, and do the work when `EVENT_IDLE` comes. [Custom Bar (Tutorial)](custom_bar) has an example.

The framework uses `EVENT_CREATE` and `EVENT_CLOSE` itself, so your class does not receive them. Use `EVENT_CREATE_FRAME` and `EVENT_CLOSE_FRAME`.

## See Also

- [Events](../event/index)
- [Editor\_GetSelLength](../macro/editor_getsellength)
- [Responding to Typed Characters (Tutorial)](typing)
- [Handling Keys (Tutorial)](keys)
- [Reliable Plug-ins (Tutorial)](reliable)
- [Order of the Events (Tutorial)](event_order)
- [Timers and Delayed Work (Tutorial)](timer)
