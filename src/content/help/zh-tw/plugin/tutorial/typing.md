# 回應輸入的字元 (教學)

外掛程式可以在使用者輸入時做出回應，例如更正單字或自動完成單字。 {{win}}

## 取代使用者輸入的文字

`EVENT_CHAR` 會在插入字元之後傳送。`lParam` 的低位字組是該字元。

以下範例會將 `(c)` 取代為 `©`。

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_CHAR ) || LOWORD( lParam ) != L')' )  return;

	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );   // 游標位於新字元之後
	const std::wstring str = GetLine( hwndView, pt.y );
	if( pt.x < 3 || str.compare( pt.x - 3, 3, L"(c)" ) != 0 )  return;

	POINT_PTR ptStart = { pt.x - 3, pt.y };
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &ptStart, FALSE );
	Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );   // TRUE 會選取文字
	Editor_InsertW( hwndView, L"\u00a9" );
}
```

`GetLine` 函式位於[處理行 (教學)](lines)。請先檢查字元，只有在字元符合時才讀取文字。這樣一來，外掛程式就不會拖慢輸入的速度。

## 得知變更的內容

`EVENT_CHANGE` 只會告訴您文字已變更。`EVENT_HISTORY` 還會告訴您插入或刪除了什麼內容，以及在什麼位置。

以下範例會將每次變更寫入 **輸出列**。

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

如需所有成員的說明，請參閱 [HISTORY\_INFO](../structure/history_info)。全部取代不會傳送此事件。其他命令可能會非常頻繁地傳送此事件，因此請只執行少量的工作。

## 關閉括弧的自動完成

使用者輸入左括弧時，EmEditor 可以自動插入右括弧。如果您的外掛程式會自行執行這項工作，請讓 `DisableAutoComplete` 傳回 TRUE。如需範例，請參閱 [EP\_DISABLE\_AUTO\_COMPLETE](../plugin_message/ep_disable_auto_complete)。

## 另請參閱

- [處理按鍵 (教學)](keys)
- [回應事件 (教學)](events)
- [事件](../event/index)
- [事件的順序 (教學)](event_order)
- [在游標處顯示清單 (教學)](word_list)
