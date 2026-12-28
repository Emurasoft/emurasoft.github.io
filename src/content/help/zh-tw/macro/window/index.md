# Window 物件

此物件是 EmEditor 的視窗。使用它的屬性和方法時，可以省略物件的名稱，例如 `alert( "Hello!" )` 或 `status = "Done!"`。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Caption`](caption) | 返回視窗的描述文字。 |
| [`Children`](children) | 返回代表子視窗的 Windows 集合。 |
| [`ClassName`](class_name) | 返回視窗的類別名稱。 |
| [`clipboardData`](clipboarddata) | 返回 clipboardData 物件。 |
| [`CombineHistory`](combine_history) | 返回或設定是否合併復原/重做記錄。 |
| [`DiscardUndo`](discard_undo) | 返回或設定 EmEditor 是否捨棄復原資訊以提高取代、插入或刪除的速度。 |
| [`document`](window_document) | 返回 Document 物件。 |
| [`DroppedFiles`](droppedfiles) | 返回 DroppedFiles 集合。 |
| [`editor`](window_editor) | 返回 Editor 物件。 |
| [`Enabled`](enabled) | 返回視窗是否啟用了滑鼠和鍵盤輸入。 |
| [`ExStyle`](exstyle) | 返回指定視窗的延伸樣式。 |
| [`Height`](height) | 返回或設定視窗高度。 |
| [`hWnd`](hwnd) | 檢索或設定視窗的控制代碼值。 |
| [`Id`](id) | 返回視窗的識別碼。 |
| [`Interface`](interface) | 返回 Interface 物件。 |
| [`LeftX`](leftx) | 以像素為單位返回或設定指定視窗的水平位置。 |
| [`OutputBar`](output_bar) | 返回 OutputBar 物件。 |
| [`Parent`](parent) | 返回父視窗物件。 |
| [`ProcessID`](process_id) | 返回處理程序識別碼。 |
| [`Redraw`](window_redraw) | 在 EmEditor 中允許或禁止重繪變更。 |
| [`ScriptFullName`](scriptfullname) | 檢索目前執行的巨集檔案的完整路徑以及檔案名稱。 |
| [`ScriptName`](scriptname) | 僅檢索目前執行的巨集檔案的檔案名。 |
| [`scrollX`](window_scrollx) | 返回或設定捲軸的水平位置。 |
| [`scrollY`](window_scrolly) | 返回或設定捲軸的垂直位置。 |
| [`shell`](shell) | 返回 Shell 物件。 |
| [`status`](window_status) | 檢索或設定在狀態列上顯示的一個字串。 |
| [`Style`](style) | 返回指定視窗的樣式。 |
| [`ThreadID`](thread_id) | 返回建立視窗的執行緒的識別碼。 |
| [`Top`](top) | 以像素為單位返回或設定指定視窗的垂直位置。 |
| [`Valid`](valid) | 返回視窗控制代碼是否有效。 |
| [`Visible`](visible) | 返回視窗是否可見。 |
| [`WebBar`](web_bar) | 返回 WebBar 物件。 |
| [`Width`](width) | 返回或設定視窗的寬度。 |

## 方法

| 方法 | 說明 |
| --- | --- |
| [`alert`](window_alert) | 在一個簡單的對話方塊中顯示一條訊息和 **確定** 按鈕。 |
| [`close`](window_close) | 關閉視窗。 |
| [`confirm`](window_confirm) | 在一個簡單的對話方塊中顯示一條訊息以及 **確定** 和 **取消** 按鈕。 |
| [`CreatePopupMenu`](createpopupmenu) | 建立一個快顯功能表。 |
| [`FindWindow`](find_window) | 透過類別名稱和/或一個視窗標題尋找子 Window 物件。 |
| [`FindWindowByID`](find_window_by_id) | 透過視窗識別碼尋找子 Window 物件。 |
| [`print`](window_print) | 顯示「列印」對話方塊。 |
| [`prompt`](window_prompt) | 顯示一個對話方塊來輸入字串。 |
| [`Quit`](quit) | 終止執行巨集。 |
| [`scrollBy`](window_scrollby) | 透過指定的相對量捲動視窗。 |
| [`scrollTo`](window_scrollto) | 把視窗捲動至指定的位置。 |
| [`SetFocus`](set_focus) | 把鍵盤焦點設定到該視窗中。 |
| [`SetForeground`](set_foreground) | 將視窗置前。 |
| [`SetPosition`](set_position) | 設定視窗的大小和位置。 |
| [`ShowTip`](show_tip) | 顯示工具提示。 |
| [`Sleep`](window_sleep) | 在以毫秒為單位的指定時間內暫停執行巨集。 |

## 版本

支援 EmEditor 4.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
caption
children
class_name
clipboarddata
combine_history
createpopupmenu
discard_undo
droppedfiles
enabled
exstyle
find_window
find_window_by_id
height
hwnd
id
interface
leftx
output_bar
parent
process_id
quit
scriptfullname
scriptname
set_focus
set_foreground
set_position
shell
show_tip
style
thread_id
top
valid
visible
web_bar
width
window_alert
window_close
window_confirm
window_document
window_editor
window_print
window_prompt
window_redraw
window_scrollby
window_scrollto
window_scrollx
window_scrolly
window_sleep
window_status
```
