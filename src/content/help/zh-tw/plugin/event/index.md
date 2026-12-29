# 事件

如需範例，請參閱[回應事件 (教學)](../tutorial/events)、[事件的順序 (教學)](../tutorial/event_order)。

| 事件 | 說明 |
| --- | --- |
| EVENT\_CARET\_MOVED | 游標位置已移動。 |
| EVENT\_CHANGE | 文字已變更。 |
| EVENT\_CHAR | 已插入一個字元。LOWORD(lParam) 表示插入的 Unicode 字元代碼。按 Enter 鍵 (10) 時也會呼叫這個事件，但按 Backspace 鍵、Delete 鍵或貼上文字時不會呼叫。 |
| EVENT\_CLOSE | EmEditor 仍在執行時，會在卸載外掛程式之前呼叫此事件，例如使用者移除或解除安裝外掛程式，或重新載入外掛程式時。外掛程式應釋放資源，使 DLL 檔案可以被刪除。[OnEvents 函式](../exports/index)的第一個參數 hwnd 通常是 NULL，但也可能是檢視的視窗控制代碼。關閉 EmEditor 時不會傳送此事件，因此請在收到 EVENT\_CLOSE\_FRAME 時儲存外掛程式的資料。 |
| EVENT\_CLOSE\_FRAME | 當 EmEditor 框架視窗正在關閉時被呼叫。使用[框架](../framework/index)時，如果在 EmEditor 繼續執行的情況下移除外掛程式，也會收到此事件，此時 hwndView 為 NULL（支援 EmEditor 5.00 或之後的版本）。 |
| EVENT\_CONFIG\_CHANGED | 目前組態的屬性已變更。新增文件時，以及切換到使用其他組態的文件時，也會呼叫此事件。開啟檔案或切換到使用相同組態的文件時，通常不會呼叫此事件，因此請使用 EVENT\_FILE\_OPENED 和 EVENT\_DOC\_SEL\_CHANGED 來偵測這些操作。 |
| EVENT\_CREATE | 在啟動 EmEditor 或載入外掛程式後立即被呼叫。LOWORD(lParam) 表示該外掛程式本身的命令 ID。 |
| EVENT\_CREATE\_FRAME | 當新建 EmEditor 框架視窗時被呼叫。啟用或停用索引標籤時，以及重新載入外掛程式後，也會對每個開啟的框架視窗呼叫這個事件。LOWORD(lParam) 表示該外掛程式本身的命令 ID（支援 EmEditor 5.00 或之後的版本）。 |
| EVENT\_CUSTOM\_BAR\_CLOSED | 當自訂列已關閉時被呼叫。關閉自訂列時，EmEditor 會對用戶端視窗呼叫 DestroyWindow()。lParam 表示指向 [CUSTOM\_BAR\_CLOSE\_INFO 結構](../structure/custom_bar_close_info) 的指標。這個事件會傳送給所有外掛程式，EmEditor 自身的自訂列也會觸發它，因此請將 nID 成員與您的自訂列的 ID 進行比較（支援 EmEditor 6.00 或之後的版本）。 |
| EVENT\_CUSTOM\_BAR\_CLOSING | 當自訂列正在關閉時被呼叫。lParam 表示指向 [CUSTOM\_BAR\_CLOSE\_INFO 結構](../structure/custom_bar_close_info) 的指標。這個事件會傳送給所有外掛程式，EmEditor 自身的自訂列也會觸發它，因此請將 nID 成員與您的自訂列的 ID 進行比較（支援 EmEditor 6.00 或之後的版本）。 |
| EVENT\_DOC\_CLOSE | 當文件即將關閉時被呼叫。lParam 表示正在關閉的文件的控制代碼 (HEEDOC)（支援 EmEditor 5.00 或之後的版本）。 |
| EVENT\_DOC\_SEL\_CHANGED | 當使用中的文件切換為另一個文件時被呼叫（支援 EmEditor 5.00 或之後的版本）。 |
| EVENT\_DROPPED | 檔案已被拖放到 EmEditor 框架視窗中（支援 EmEditor 8.00 或之後的版本）。 |
| EVENT\_FILE\_OPENED | 檔案已開啟。 |
| EVENT\_HISTORY | 每次變更文字時被呼叫。全部取代時不會呼叫這個事件，每次復原或重做時最多呼叫一次。排序和刪除重複行時，以及在快速檢視模式中，也不會呼叫。lParam 表示指向 [HISTORY\_INFO 結構](../structure/history_info) 的指標（支援 EmEditor 9.00 或之後的版本）。 |
| EVENT\_IDLE | 閒置時被呼叫（支援 EmEditor 6.00 或之後的版本）。 |
| EVENT\_KILL\_FOCUS | 已失去焦點。 |
| EVENT\_MODIFIED | 修改狀態已改變。 |
| EVENT\_SAVING | 文件即將被儲存。lParam 表示正在儲存的文件的控制代碼 (HEEDOC)，該文件不一定是使用中的文件。如果儲存的是文件的副本，或文件處於快速檢視模式，則不會傳送此事件（支援 EmEditor 8.00 或之後的版本）。 |
| EVENT\_SCROLL | 捲軸位置已變更。 |
| EVENT\_SEL\_CHANGED | 文字的選取範圍已變更。 |
| EVENT\_SET\_FOCUS | 已取得焦點。 |
| EVENT\_TAB\_MOVED | 當索引標籤已移動時被呼叫（支援 EmEditor 5.00 或之後的版本）。 |
| EVENT\_TEMP\_SAVING | 當使用者即將儲存臨時文件時被呼叫。外掛程式負責儲存檔案。臨時文件正在關閉時也會呼叫這個事件，此時 nFlags 成員為 TEMP\_INFO\_QUIT，並且沒有要儲存的文字。lParam 表示指向 [TEMP\_INFO 結構](../structure/temp_info) 的指標。這個事件會傳送給所有外掛程式，因此請將 nID 成員與您的臨時文件的 ID 進行比較（支援 EmEditor 9.00 或之後的版本）。 |
| EVENT\_TOOLBAR\_CLOSED | 當自訂工具列已關閉時被呼叫。與 EVENT\_CUSTOM\_BAR\_CLOSED 不同，EmEditor 不會終結用戶端視窗。lParam 表示指向 [TOOLBAR\_INFO 結構](../structure/toolbar_info) 的指標。這個事件只會傳送給開啟該工具列的外掛程式（支援 EmEditor 7.00 或之後的版本）。 |
| EVENT\_TOOLBAR\_SHOW | 當自訂工具列被隱藏或顯示時（即切換 RBBS\_HIDDEN 樣式時）被呼叫。lParam 表示指向 [TOOLBAR\_INFO 結構](../structure/toolbar_info) 的指標。這個事件會傳送給所有外掛程式，因此請將 nID 成員與您的工具列的 ID 進行比較（支援 EmEditor 7.00 或之後的版本）。 |
| EVENT\_UI\_CHANGED | 當 UI 變更時被呼叫。lParam 是下列其中一個值: UI\_CHANGED\_LANGUAGE (1)、UI\_CHANGED\_TOOLBARS (2) 或 UI\_CHANGED\_DPI (3)。由於 UI\_CHANGED\_DPI 等於 UI\_CHANGED\_LANGUAGE \| UI\_CHANGED\_TOOLBARS，請將 lParam 與各個值比較，而不要測試位元。在 13.00 版之前，這個事件名為 EVENT\_LANGUAGE。 |

透過 [OnEvents](../exports/index) 函式，這些事件被用作 nEvent 參數。一次呼叫中可能合併多個事件，因此請將每個事件當作位元旗標測試，例如 `if( nEvent & EVENT_CHANGE )`。

當外掛程式正在處理事件時，由其自身操作引起的大多數事件不會被傳送。EVENT\_CHAR 以及自訂列、自訂工具列和臨時文件的事件等除外。

這些常數在標頭檔 (plugin.h) 中被定義。
