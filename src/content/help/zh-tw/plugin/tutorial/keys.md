# 處理按鍵 (教學)

本頁說明外掛程式如何在 EmEditor 之前收到按鍵。 {{win}}

## 外掛程式的快速鍵

若要使用按鍵執行外掛程式，您不需要撰寫任何程式碼。使用者可以在組態屬性的 [**鍵盤** 頁面](../../dlg/properties/keyboard/index)中指定按鍵。外掛程式位於 **外掛程式** 類別中。

## 變更按鍵的作用

EmEditor 會在處理快速鍵之前，對每個訊息呼叫 `PreTranslateMessage`。如果此函式傳回 TRUE，EmEditor 就不會處理該訊息。

在以下範例中，TAB 鍵會將游標處的縮寫取代為完整的文字。如果沒有縮寫，則會照常插入 Tab。

```cpp
BOOL CMyFrame::PreTranslateMessage( HWND hwndView, MSG* pMsg )
{
	if( pMsg->message != WM_KEYDOWN || pMsg->wParam != VK_TAB || pMsg->hwnd != hwndView )  return FALSE;
	if( GetKeyState( VK_CONTROL ) < 0 || GetKeyState( VK_SHIFT ) < 0 )  return FALSE;
	if( Editor_GetSelTypeEx( hwndView, FALSE ) != SEL_TYPE_NONE )  return FALSE;   // 已選取文字：TAB 會取代或縮排文字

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
		if( str.length() > cch && iswalnum( str[str.length() - cch - 1] ) )  continue;   // 另一個單字的結尾

		POINT_PTR ptStart = { pt.x - (LONG_PTR)cch, pt.y };
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &ptStart, FALSE );
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );
		Editor_InsertW( hwndView, i.pszLong );
		return TRUE;   // EmEditor 不會插入 Tab
	}
	return FALSE;
}
```

請將這一行加入類別，取代傳回 FALSE 的 `PreTranslateMessage` 函式：

```cpp
BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg );
```

`GetLine` 函式位於[處理行 (教學)](lines)。

## 規則

- 每個訊息都會執行此函式，包括滑鼠移動的訊息。如果不是您需要的訊息，請立即結束函式。
- 請比較 `pMsg->hwnd` 和 `hwndView`。否則，外掛程式也會攔截使用者在搜尋工具列或其他列中按下的按鍵。
- 請使用 `GetKeyState` 檢查 CTRL 和 SHIFT，並使用 `WM_SYSKEYDOWN` 訊息檢查 ALT。
- 只有在確實處理了按鍵時，才傳回 TRUE。

如果您的外掛程式在自訂列中有包含控制項的視窗，也請在此函式中處理該視窗的按鍵。如需範例，請參閱[自訂列 (教學)](custom_bar)。

## 另請參閱

- [EP\_PRE\_TRANSLATE\_MSG](../plugin_message/ep_pre_translate_msg)
- [回應輸入的字元 (教學)](typing)
- [Editor\_KeyboardProp](../macro/editor_keyboardprop)
- [在一個外掛程式中提供多個命令 (教學)](several_commands)
- [在游標處顯示清單 (教學)](word_list)
