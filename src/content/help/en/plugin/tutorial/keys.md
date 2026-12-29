# Handling Keys (Tutorial)

This page shows how a plug-in gets a key before EmEditor does. {{win}}

## A Shortcut Key for the Plug-in

To run the plug-in with a key, you do not need any code. The user assigns the key on the [**Keyboard** page](../../dlg/properties/keyboard/index) of Configuration Properties. The plug-ins are in the category **Plug-ins**.

## Change What a Key Does

EmEditor calls `PreTranslateMessage` for each message before it handles shortcut keys. If the function returns TRUE, EmEditor does nothing with the message.

In the following example, the TAB key replaces an abbreviation at the cursor with the full text. If there is no abbreviation, the key inserts a tab as usual.

```cpp
BOOL CMyFrame::PreTranslateMessage( HWND hwndView, MSG* pMsg )
{
	if( pMsg->message != WM_KEYDOWN || pMsg->wParam != VK_TAB || pMsg->hwnd != hwndView )  return FALSE;
	if( GetKeyState( VK_CONTROL ) < 0 || GetKeyState( VK_SHIFT ) < 0 )  return FALSE;
	if( Editor_GetSelTypeEx( hwndView, FALSE ) != SEL_TYPE_NONE )  return FALSE;   // text is selected: TAB replaces or indents it

	struct { LPCWSTR pszShort; LPCWSTR pszLong; } const list[] = {
		{ L"btw", L"by the way" },
		{ L"brgds", L"Best regards," },
	};
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	const std::wstring str = GetLine( hwndView, pt.y ).substr( 0, pt.x );
	for( const auto& i : list ){
		const size_t cch = wcslen( i.pszShort );
		if( str.length() < cch || str.compare( str.length() - cch, cch, i.pszShort ) != 0 )  continue;
		if( str.length() > cch && iswalnum( str[str.length() - cch - 1] ) )  continue;   // the end of another word

		POINT_PTR ptStart = { pt.x - (LONG_PTR)cch, pt.y };
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &ptStart, FALSE );
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );
		Editor_InsertW( hwndView, i.pszLong );
		return TRUE;   // EmEditor does not insert a tab
	}
	return FALSE;
}
```

Add this line to the class, in place of the function `PreTranslateMessage` that returns FALSE:

```cpp
BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg );
```

The function `GetLine` is in [Working with Lines (Tutorial)](lines).

## Rules

- This function runs for every message, also for mouse movements. Leave it at once if the message is not the one you need.
- Compare `pMsg->hwnd` with `hwndView`. Otherwise, the plug-in also takes the keys that the user types into the Find toolbar or another bar.
- Check CTRL and SHIFT with `GetKeyState`, and ALT with the message `WM_SYSKEYDOWN`.
- Return TRUE only if you really handled the key.

If your plug-in has a window with controls in a custom bar, this function is also the place for the keys of the window. [Custom Bar (Tutorial)](custom_bar) has an example.

## See Also

- [EP\_PRE\_TRANSLATE\_MSG](../plugin_message/ep_pre_translate_msg)
- [Responding to Typed Characters (Tutorial)](typing)
- [Editor\_KeyboardProp](../macro/editor_keyboardprop)
- [Several Commands in One Plug-in (Tutorial)](several_commands)
- [A List at the Cursor (Tutorial)](word_list)
