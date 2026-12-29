# 在一個外掛程式中提供多個命令 (教學)

EmEditor 會為每個外掛程式顯示一個功能表項目和一個工具列按鈕，而使用者只能將快速鍵指定給這個項目。本頁說明一個外掛程式如何提供多個命令。 {{win}}

## 哪種方式最合適

| 您的需求 | 解決方法 |
| --- | --- |
| 讓使用者從清單中選擇命令 | 使用功能表，如以下範例所示 |
| 每個命令都有按鈕 | [自訂工具列](toolbar)或[自訂列](custom_bar) |
| 每個命令都有快速鍵 | 為每個命令撰寫簡短的巨集，如以下範例所示 |
| 兩個作用幾乎相同的命令 | 檢查按鍵：如果 `GetKeyState( VK_SHIFT ) < 0`，表示使用者正按住 Shift 鍵 |
| 彼此無關的命令 | 為每個命令建立一個外掛程式 |

## 範例

此外掛程式有三個命令。使用者執行外掛程式時，會出現功能表。巨集可以直接執行各個命令，不會顯示功能表。

請將下列幾行加入類別。第一行會取代傳回 0 的 `UserMessage` 函式。

```cpp
LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam );
bool RunCommand( HWND hwndView, int nCommand );
```

```cpp
enum {
	CMD_UPPER = 1,
	CMD_LOWER,
	CMD_DATE,
};

// 無論以哪種方式執行命令，最後都會呼叫此函式。
bool CMyFrame::RunCommand( HWND hwndView, int nCommand )
{
	switch( nCommand ){
	case CMD_UPPER:
		return Editor_ExecCommand( hwndView, EEID_MAKE_UPPER ) != FALSE;
	case CMD_LOWER:
		return Editor_ExecCommand( hwndView, EEID_MAKE_LOWER ) != FALSE;
	case CMD_DATE:
	{
		WCHAR sz[80];
		if( GetDateFormatEx( LOCALE_NAME_USER_DEFAULT, DATE_SHORTDATE, NULL, NULL, sz, _countof( sz ), NULL ) == 0 )  return false;
		Editor_InsertW( hwndView, sz );
		return true;
	}
	}
	return false;   // 未知的命令
}

// 使用者執行外掛程式：顯示功能表，詢問要執行哪個命令。
void CMyFrame::OnCommand( HWND hwndView )
{
	HMENU hMenu = CreatePopupMenu();
	AppendMenuW( hMenu, MF_STRING, CMD_UPPER, L"&Uppercase" );
	AppendMenuW( hMenu, MF_STRING, CMD_LOWER, L"&Lowercase" );
	AppendMenuW( hMenu, MF_STRING, CMD_DATE, L"Insert &Date" );
	POINT pt;
	GetCursorPos( &pt );
	const int nCommand = TrackPopupMenu( hMenu, TPM_RETURNCMD | TPM_NONOTIFY, pt.x, pt.y, 0, hwndView, NULL );
	DestroyMenu( hMenu );
	if( nCommand != 0 )  RunCommand( hwndView, nCommand );
}

// 巨集會傳送命令的編號。
LRESULT CMyFrame::UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )
{
	return RunCommand( hwndView, (int)wParam );
}
```

功能表會出現在滑鼠指標的位置。如果使用者通常以按鍵執行外掛程式，顯示在游標的位置會比較好。請參閱[詢問使用者 (教學)](ask_user)。

## 為每個命令指定快速鍵

1. 為每個命令撰寫只有一行的巨集。最後一個數字是命令的編號，此處的 1 表示轉換為大寫：

```javascript
editor.ExecutePlugin( "MyPlugin.dll", eePluginUserMessage, 1 );
```

2. 儲存巨集，例如儲存為 `Uppercase.jsee`，然後將其新增到 **我的巨集**。請參閱[執行巨集檔案](../../howto/macro/macro_run)。
3. 在組態屬性的 [**鍵盤** 頁面](../../dlg/properties/keyboard/index)中，為巨集指定按鍵。

**我的巨集** 中的巨集在巨集工具列上也有按鈕。

如果要與其他人共用外掛程式，請一併提供這些巨集。在新版本中，請不要變更命令的編號，因為使用者的巨集包含這些編號。

## 另請參閱

- [與巨集和外掛程式交換資料 (教學)](messages)
- [執行命令和巨集 (教學)](commands)
- [Editor\_ExecPlugin](../macro/editor_execplugin)
- [ExecutePlugin 方法](../../macro/editor/editor_executeplugin)
