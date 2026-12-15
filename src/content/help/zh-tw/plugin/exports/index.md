# 導出函數

|     |     |
| --- | --- |
| `void OnCommand( HWND hwndView )` | 外掛程式已從功能表或工具列中被選擇。 |
| `BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked )` | 查詢外掛程式的狀態，命令是否被啟用以及外掛程式是否在檢查狀態。 |
| `void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )` | 當一個狀態被改變時，可以用 [事件](../event/index) 參數調用該函數。 |
| `UINT GetMenuTextID()` | 檢索外掛程式功能表項目文字的資源 ID。如果返回值為零，EmEditor 會傳送 [EP\_GET\_MENU\_TEXT](../plugin_message/ep_get_menu_text) 消息來檢索文字。 |
| `UINT GetStatusMessageID()` | 檢索用 \\n 把工具列上的提示文字與狀態列文字合併的資源 ID。如果返回值為零，EmEditor 會傳送 [EP\_GET\_STATUS\_MESSAGE](../plugin_message/ep_get_status_message) 消息來檢索文字。 |
| `UINT GetBitmapID()` | 獲得顯示在工具列上的外掛程式的位圖資源 ID。 |
| `LRESULT PlugInProc( HWND hwnd, UINT nMsg, WPARAM wParam, LPARAM lParam )` | 用 [外掛程式消息](../plugin_message/index) 來檢索或設置設定。 |

每個函數都必須以 `extern "C"` 及 `__stdcall` 調用方式導出。範例外掛程式在 DEF 檔案中以這個順序導出它們。EmEditor 按名稱尋找這些函數。PlugInProc 是可選的。如果缺少其他任何函數，EmEditor 會停用該外掛程式。有關更多外掛程式示例的信息，請訪問 EmEditor 網站的資源庫。
