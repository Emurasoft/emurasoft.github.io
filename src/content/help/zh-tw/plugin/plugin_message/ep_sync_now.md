# EP\_SYNC\_NOW

如果支援同步功能，則指示外掛程式立即同步。

只有當使用者在自訂的 [**同步** 頁面](../../dlg/customize/sync/index)上勾選 **包括支援的外掛程式** 時，EmEditor 才會傳送此訊息。使用者按一下 **立即傳送** 時以及 Windows 進入睡眠狀態時，會收到 SYNC\_FLAG\_SEND。每隔使用者設定的時間、Windows 從睡眠狀態喚醒時以及使用者按一下 **立即接收** 時，會收到 SYNC\_FLAG\_RECEIVE。外掛程式的設定變更時或 EmEditor 關閉時，不會收到此訊息。如果其他電腦必須立即取得變更，請在使用者變更設定時也寫入該檔案。

```
EP_SYNC_NOW
hwnd = hwndView;
wParam = nFlags;
lParam = 0;
```

## 參數

`hwndView`

使用中的 EmEditor 檢視的視窗控制代碼。

`nFlags`

這個旗標可以包括以下值的組合。SYNC\_FLAG\_SEND 和 SYNC\_FLAG\_RECEIVE 不能同時指定。

| 值 | 含義 |
| --- | --- |
| SYNC\_FLAG\_SEND | 外掛程式應傳送設定。 |
| SYNC\_FLAG\_RECEIVE | 外掛程式應接收設定。 |
| SYNC\_FLAG\_FORCE | 與 SYNC\_FLAG\_RECEIVE 一起使用時，即使設定檔案的時間戳記很舊，外掛程式也應該接收設定。與 SYNC\_FLAG\_SEND 一起使用時，即使同步資料夾中的設定較新，外掛程式也應該傳送設定。 |
| SYNC\_FLAG\_REFRESH\_UI | 外掛程式應在收到設定後更新 UI。 |

## 返回值

返回值被忽略。

如果使用[框架](../framework/index)，收到此訊息時會呼叫類別中的函式 `SyncNow`。

## 範例

以下範例會與其他電腦共用設定 `Interval`。它會將設定寫入同步資料夾中自己的檔案，並從該檔案讀取。[EI\_GET\_SYNC](../message/ee_info) 會傳回該資料夾以及使用者允許的方向。請在類別中新增行 `LRESULT SyncNow( HWND hwnd, UINT nFlags );`。

```cpp
LRESULT CMyFrame::SyncNow( HWND hwnd, UINT nFlags )
{
	WCHAR szFolder[MAX_PATH] = { 0 };
	const LRESULT nSync = Editor_Info( hwnd, EI_GET_SYNC, (LPARAM)szFolder );   // 同步資料夾，以及使用者允許的方向
	if( nSync == 0 )  return 0;
	const std::wstring strFile = std::wstring( szFolder ) + L"\\MyPlugin.ini";

	if( ( nFlags & SYNC_FLAG_RECEIVE ) && ( nSync & SYNC_SETTINGS_RECEIVE ) ){
		WriteProfileInt( L"Interval", GetPrivateProfileIntW( L"MyPlugin", L"Interval", 10, strFile.c_str() ) );
	}
	if( ( nFlags & SYNC_FLAG_SEND ) && ( nSync & SYNC_SETTINGS_SEND ) ){
		const std::wstring str = std::to_wstring( GetProfileInt( L"Interval", 10 ) );
		WritePrivateProfileStringW( L"MyPlugin", L"Interval", str.c_str(), strFile.c_str() );
	}
	return 0;
}
```

## 版本

支援 Version 20.9 或之後的版本。
