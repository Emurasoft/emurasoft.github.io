# Shell 物件

此物件可啟動程式，以及從 Windows 讀取資訊。若要使用此物件，請寫 `shell`。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`ForegroundWindow`](foreground_window) | 檢索目前置前視窗。 |
| [`KeepRunning`](keep_running) | 檢索或設定旗標以在使用 V8 時繼續執行巨集。 |
| [`windows`](windows) | 返回頂層視窗集合。 |

## 方法

| 方法 | 說明 |
| --- | --- |
| [`CreateFolder`](create_folder) | 建立一個資料夾。 |
| [`DeleteFile`](delete_file) | 刪除一個或多個指定的檔案。 |
| [`DeleteFolder`](delete_folder) | 刪除一個或多個指定的資料夾及其內容。 |
| [`FileExists`](file_exists) | 如果指定檔案存在則返回 true；如果沒有，則為 false。 |
| [`FindWindow`](find_window) | 透過類別名稱和/或視窗標題尋找頂層 [Window 物件](../window/index)。 |
| [`FolderExists`](folder_exists) | 如果指定資料夾存在則返回 true；如果沒有，則為 false。 |
| [`GetEnv`](get_env) | 檢索環境變數。 |
| [`GetFileAttributes`](get_file_attributes) | 返回指定檔案或資料夾的屬性。 |
| [`GetKeyState`](get_key_state) | 檢索指定虛擬按鍵的狀態。 |
| [`Run`](run) | 在新處理程序中執行程式。 |
| [`SendKeys`](send_keys) | 傳送一個或多個按鍵（或滑鼠活動）到活動視窗中。 |
| [`SetFileAttributes`](set_file_attributes) | 設定指定檔案或資料夾的屬性。 |

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
create_folder
delete_file
delete_folder
file_exists
find_window
folder_exists
foreground_window
keep_running
get_env
get_file_attributes
get_key_state
run
send_keys
set_file_attributes
windows
```
