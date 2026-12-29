# 匯出函式

| 函式 | 說明 |
| --- | --- |
| `void OnCommand( HWND hwndView )` | 當從功能表、工具列、鍵盤快速鍵或巨集（[`ExecutePlugin` 方法](../../macro/editor/editor_executeplugin)）執行外掛程式時被呼叫。 |
| `BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked )` | 查詢外掛程式的狀態。如果命令可用，則返回 TRUE；如果要將命令顯示為勾選狀態，則將 `*pbChecked` 設定為 TRUE。 |
| `void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )` | 當狀態改變時被呼叫。`nEvent` 是一個或多個 [事件](../event/index) 的組合，因此請將每個事件作為位元旗標來檢查。對於 EVENT\_CLOSE，`hwndView` 通常為 NULL。 |
| `UINT GetMenuTextID()` | 檢索外掛程式功能表項目文字的資源 ID。如果返回值為零，EmEditor 會傳送 [EP\_GET\_MENU\_TEXT](../plugin_message/ep_get_menu_text) 訊息來檢索文字。 |
| `UINT GetStatusMessageID()` | 檢索用 \\n 連接狀態列文字和工具列提示文字的字串的資源 ID。如果返回值為零，EmEditor 會傳送 [EP\_GET\_STATUS\_MESSAGE](../plugin_message/ep_get_status_message) 訊息來檢索文字。 |
| `UINT GetBitmapID()` | 檢索顯示在工具列上的外掛程式的點陣圖資源 ID。EmEditor 會先傳送 [EP\_GET\_BITMAP](../plugin_message/ep_get_bitmap) 訊息，僅當結果為零或外掛程式沒有匯出 PlugInProc 時才呼叫該函式。 |
| `LRESULT PlugInProc( HWND hwnd, UINT nMsg, WPARAM wParam, LPARAM lParam )` | 接收用於檢索或變更設定的 [外掛程式訊息](../plugin_message/index)。 |

每個函式都必須以 `extern "C"` 及 `__stdcall` 呼叫方式匯出。範例外掛程式在 DEF 檔案中以這個順序匯出它們。EmEditor 按名稱尋找這些函式。

PlugInProc 是可選的。如果缺少 OnEvents，EmEditor 不會載入該外掛程式。如果缺少其他任何函式，EmEditor 會載入該外掛程式，但在首次需要該函式時會停用該外掛程式。

詳情請參考 [GitHub 上的範例外掛程式](https://github.com/Emurasoft)。

如需不使用框架的簡單範例，請參閱[不使用框架的外掛程式 (教學)](../tutorial/no_framework)。
