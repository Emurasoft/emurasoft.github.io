# Responding to Typed Characters (Tutorial)

A plug-in can react when the user types, for example correct a word or complete it. {{win}}

## Replace What the User Typed

`EVENT_CHAR` comes after a character was inserted. The low-order word of `lParam` is the character.

The following example replaces `(c)` with `©`.

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_CHAR ) || LOWORD( lParam ) != L')' )  return;

	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );   // the cursor is behind the new character
	const std::wstring str = GetLine( hwndView, pt.y );
	if( pt.x < 3 || str.compare( pt.x - 3, 3, L"(c)" ) != 0 )  return;

	POINT_PTR ptStart = { pt.x - 3, pt.y };
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &ptStart, FALSE );
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );   // TRUE selects the text
	Editor_InsertW( hwndView, L"\u00a9" );
}
```

The function `GetLine` is in [Working with Lines (Tutorial)](lines). First test the character, and read the text only if it is the right one. In this way, the plug-in does not slow down the typing.

## Know What Was Changed

`EVENT_CHANGE` says only that the text was changed. `EVENT_HISTORY` also says what was inserted or deleted, and where.

The following example writes each change to the **Output** bar.

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_HISTORY ) )  return;

	const HISTORY_INFO* pInfo = (const HISTORY_INFO*)lParam;
	std::wstring str;
	switch( pInfo->nFlags & HISTORY_TYPE_MASK ){
	case HISTORY_INSERT_CHAR:
		str = L"typed a character";
		break;
	case HISTORY_INSERT_STRING:
		str = L"inserted a text";
		break;
	case HISTORY_BACK_SPACE:
	case HISTORY_DELETE_CHAR:
		str = L"deleted a character: ";
		str += (WCHAR)pInfo->nChar;
		break;
	case HISTORY_DELETE_STRING:
		str = L"deleted a text: ";
		if( pInfo->pszString != NULL )  str += pInfo->pszString;
		break;
	default:
		return;
	}
	if( pInfo->nFlags & HISTORY_INSIDE_UNDO )  str += L" (Undo)";
	str += L"\r\n";
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT );
}
```

[HISTORY\_INFO](../structure/history_info) describes all fields. The event does not come for Replace All. After other commands, it can come very often, so do only a little work.

## Turn Off the Automatic Brackets

EmEditor can insert the closing bracket when the user types the opening one. If your plug-in does this itself, return TRUE from `DisableAutoComplete`. [EP\_DISABLE\_AUTO\_COMPLETE](../plugin_message/ep_disable_auto_complete) has an example.

## See Also

- [Handling Keys (Tutorial)](keys)
- [Responding to Events (Tutorial)](events)
- [Events](../event/index)
- [Order of the Events (Tutorial)](event_order)
- [A List at the Cursor (Tutorial)](word_list)
