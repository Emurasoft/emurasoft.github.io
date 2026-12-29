# 回應事件 (教學)

當使用者移動游標、變更文字、開啟檔案或執行其他操作時，EmEditor 會呼叫 `OnEvents`。 {{win}}

## 隨時顯示資訊

此外掛程式會在狀態列上顯示選取的字元數。使用者可以使用同一個命令開啟和關閉這項功能。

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

一次呼叫可能會通知多個事件，因此請使用 `&` 檢查每個事件，而不要使用 `==`。如需所有事件的清單，請參閱[事件](../event/index)。

## 在儲存檔案之前執行動作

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

## 要使用哪個事件

| 時機 | 事件 |
| --- | --- |
| 文字已變更。 | `EVENT_CHANGE` |
| 使用者已輸入字元。 | `EVENT_CHAR` |
| 游標已移動。 | `EVENT_CARET_MOVED` |
| 使用者已選擇其他索引標籤。 | `EVENT_DOC_SEL_CHANGED` |
| 檔案已開啟。 | `EVENT_FILE_OPENED` |
| 檔案即將儲存。 | `EVENT_SAVING` |
| 索引標籤即將關閉。 | `EVENT_DOC_CLOSE` |
| 組態已變更。 | `EVENT_CONFIG_CHANGED` |
| 視窗已建立或即將關閉。 | `EVENT_CREATE_FRAME`, `EVENT_CLOSE_FRAME` |
| EmEditor 處於閒置狀態。 | `EVENT_IDLE` |

## 維持編輯器的速度

使用者每次按下按鍵時，都會傳送 `EVENT_CHANGE` 和 `EVENT_CARET_MOVED`。請只在這些事件中執行少量的工作。如果工作需要較長的時間，請設定旗標，等到 `EVENT_IDLE` 傳送時再執行。如需範例，請參閱[自訂列 (教學)](custom_bar)。

框架本身會使用 `EVENT_CREATE` 和 `EVENT_CLOSE`，因此您的類別不會收到這兩個事件。請使用 `EVENT_CREATE_FRAME` 和 `EVENT_CLOSE_FRAME`。

## 另請參閱

- [事件](../event/index)
- [Editor\_GetSelLength](../macro/editor_getsellength)
- [回應輸入的字元 (教學)](typing)
- [處理按鍵 (教學)](keys)
- [可靠的外掛程式 (教學)](reliable)
- [事件的順序 (教學)](event_order)
- [計時器和延後執行的工作 (教學)](timer)
