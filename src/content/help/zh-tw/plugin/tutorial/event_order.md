# 事件的順序 (教學)

使用者執行一個動作時，EmEditor 通常會傳送多個事件。本頁說明會傳送哪些事件，以及事件的順序。 {{win}}

## 各個動作的事件

下表列出 EmEditor 26.5 傳送的事件。加號表示這些事件會在同一次呼叫中一起傳送。箭頭表示這些事件會在不同的呼叫中依序傳送。

| 使用者的動作 | 事件 |
| --- | --- |
| 啟動 EmEditor 並開啟檔案 | EVENT\_CREATE\_FRAME → EVENT\_SET\_FOCUS → EVENT\_FILE\_OPENED → EVENT\_DOC\_SEL\_CHANGED |
| 輸入字元，或按 Enter 鍵 | EVENT\_HISTORY → EVENT\_CARET\_MOVED + EVENT\_CHANGE → EVENT\_CHAR |
| 按 Backspace 鍵，或使用復原或重做 | EVENT\_HISTORY → EVENT\_CARET\_MOVED + EVENT\_CHANGE |
| 第一次變更文字 | 事件相同，但 EVENT\_CHANGE 的呼叫中還包含 EVENT\_MODIFIED |
| 移動游標 | EVENT\_CARET\_MOVED，如果文字捲動，還有 EVENT\_SCROLL |
| 選取文字 | EVENT\_CARET\_MOVED → EVENT\_SEL\_CHANGED |
| 排序行，或刪除重複行 | EVENT\_CHANGE |
| 儲存檔案 | EVENT\_SAVING → EVENT\_MODIFIED + EVENT\_CHANGE |
| 重新載入檔案 | EVENT\_FILE\_OPENED → EVENT\_CHANGE |
| 建立新文件 | EVENT\_DOC\_SEL\_CHANGED → EVENT\_CONFIG\_CHANGED |
| 選擇其他索引標籤 | EVENT\_DOC\_SEL\_CHANGED，如果另一個文件使用不同的組態，接著還有 EVENT\_CONFIG\_CHANGED |
| 關閉索引標籤 | EVENT\_DOC\_CLOSE → EVENT\_DOC\_SEL\_CHANGED |
| 關閉 EmEditor | EVENT\_DOC\_CLOSE → EVENT\_CLOSE\_FRAME |

請不要依賴所有細節。其他版本可能會以不同的方式合併事件，而且一個命令可能會多次傳送 EVENT\_SEL\_CHANGED 或 EVENT\_CARET\_MOVED。

## 撰寫外掛程式時的注意事項

- 收到 EVENT\_CHANGE 或 EVENT\_CHAR 時，文件已經包含新的文字。
- 儲存檔案時也會傳送 EVENT\_CHANGE。此時文字可能與之前相同。
- 即使沒有選取任何內容，也可能會傳送 EVENT\_SEL\_CHANGED。使用選取範圍之前，請先讀取選取範圍。
- 按 Backspace 鍵、Delete 鍵或貼上文字時，不會傳送 EVENT\_CHAR。若要偵測所有變更，請使用 EVENT\_CHANGE。
- 執行全部取代、排序，以及其他一次變更許多行的命令時，不會傳送 EVENT\_HISTORY。
- 關閉 EmEditor 時，不會傳送 EVENT\_CLOSE，框架也不會將此事件傳遞給您的類別。請在收到 EVENT\_CLOSE\_FRAME 時儲存您的資料。

## 自行查看事件

此外掛程式會將事件寫入暫存檔案資料夾中的 `events.txt` 檔案。請執行一個動作，然後開啟該檔案。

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
	if( str.empty() )  return;   // 例如 EVENT_IDLE
	WCHAR sz[40];
	swprintf_s( sz, L"lParam=%IX\n", (UINT_PTR)lParam );
	WriteLog( ( str + sz ).c_str() );
}
```

## 另請參閱

- [回應事件 (教學)](events)
- [事件](../event/index)
- [可靠的外掛程式 (教學)](reliable)
