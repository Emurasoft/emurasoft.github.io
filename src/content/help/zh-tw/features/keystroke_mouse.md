# 向其他應用程式傳送按鍵和滑鼠操作 {{win}}

巨集可以用 [`Shell` 對象](../macro/shell/index) 的 [`SendKeys` 方法](../macro/shell/send_keys) 向其他應用程式傳送按鍵和滑鼠操作。這個功能讓您能在桌面、瀏覽器或您最喜歡的應用程式中自動執行特定的任務。程式開發者還可以用這個功能來測試應用程式。

[`Window` 對象](../macro/window/index) 包含的屬性能提供有關視窗的幾乎所有資訊，[`Windows` 集合](../macro/windows/index) 能列舉頂層視窗或某個特定視窗的子視窗。[`Shell` 對象](../macro/shell/index) 還能列舉或尋找頂層視窗。

EmEditor 不能錄製在其他應用程式中進行的按鍵和滑鼠操作。巨集的這個部分需要您自己編寫。
