# Mac 上的檔案、資料夾與權限

EmEditor for Mac 在 macOS 的 App 沙盒中執行。它只能讀取和寫入您交給它的檔案和資料夾。本頁說明 EmEditor 何時會要求取得資料夾，以及 EmEditor 如何與 Finder 和外部工具搭配運作。

## 檔案

您開啟的檔案就是您交給 EmEditor 的檔案，不會出現任何詢問：

- **檔案** 功能表上的 **開啟**，以及最近使用的檔案清單
- 拖曳到 EmEditor 視窗或 Dock 中 EmEditor 圖示上的檔案
- Finder 中的 **開啟檔案的應用程式** > **EmEditor**
- 終端機中的 [`emeditor` 命令](mac_commandline)

## EmEditor 何時會要求取得資料夾

有些功能需要整個資料夾。第一次使用時，EmEditor 會顯示一個帶有該資料夾和 **授與存取權** 按鈕的對話方塊。按一下 **授與存取權** 即可允許使用該資料夾及其中的所有內容。EmEditor 會記住該資料夾（結束後仍會記住），不會再次詢問。

EmEditor 在以下情況會要求取得資料夾：

- **多檔尋找** 和 **多檔取代**：要搜尋的資料夾
- [**同步** 頁面](../../dlg/customize/sync/index)：同步資料夾
- 專案外掛程式：方案或專案的資料夾
- 檔案總管外掛程式：要顯示的資料夾
- 提交清單外掛程式：存放庫的資料夾，以及用於讀取您的 Git 設定的個人專屬資料夾
- Markdown 和 HTML 預覽：文件中影像所在的資料夾
- `.editorconfig` 檔案：包含這些檔案的專案資料夾
- **匯入匯出**：EmEditor for Windows 設定所在的資料夾
- 會開啟資料夾的外部工具，例如終端機

### 備份

除非 EmEditor 有權存取該資料夾，否則無法將備份檔案寫入原始檔案旁邊。備份會儲存到您在組態屬性的 [**備份** 頁面](../../dlg/properties/backup/index)上選取的資料夾；如果 EmEditor 無法寫入該處，則儲存到其[設定資料夾](mac_settings)的 `Backups` 資料夾。

## Finder

- **服務。** Finder 中檔案的快顯功能表上有 **用 EmEditor 編輯**。資料夾的快顯功能表上有 **用 EmEditor 進行多檔尋找**，它會開啟已填入該資料夾的 **多檔尋找** 對話方塊。這些項目取代了 EmEditor for Windows 的檔案總管內容功能表。
- **檔案類型。** 按兩下 EmEditor 自己的檔案類型時，EmEditor 會開啟它們：巨集 (`.jsee`)、工作區 (`.eeWorkspace`) 以及專案外掛程式的方案 (`.eesln`)。
- **預設 App。** 若要預設使用 EmEditor 開啟某種類型的檔案，請在 Finder 中選取一個檔案，選取 **檔案** 功能表上的 **取得資訊**，在 **開啟檔案的應用程式** 下選取 **EmEditor**，然後按一下 **全部更改**。EmEditor for Windows 的 **關聯到 EmEditor** 按鈕無法使用。

## 外部工具

[外部工具](../customize/tools_external)的運作方式與 Windows 上相同。預設工具為 Safari、Finder、終端機和 **關聯的程式**。

App、文件或網址由 macOS 開啟。但命令列程式一開始是在 EmEditor 的沙盒內執行：只有 macOS 的程式可以執行，並且只能使用 EmEditor 可讀取的檔案。您自行安裝的 `python3` 或 `git` 等程式在那裡無法使用。

若要以您自己的權限執行工具，請儲存一次輔助指令碼：

1. 執行一個屬於程式的外部工具，或在 **自訂工具** 對話方塊中按一下 **輔助指令碼**。
2. 按一下 **儲存輔助指令碼**。
3. 在出現的對話方塊中，不要變更資料夾或名稱 (`EmEditorTool.sh`)，然後按一下 **儲存輔助指令碼**。

之後，外部工具的所有程式都會透過該指令碼在沙盒之外執行。如果在工具的屬性中選取了 **使用目前的環境變數**，該工具會透過您的登入 shell 執行，因此可以找到您 `PATH` 上的程式。若要再次在沙盒中執行工具，請在 **自訂工具** 對話方塊中按一下 **輔助指令碼**，按一下 **在 Finder 中顯示**，然後將指令碼移到垃圾桶。

如果您改為按一下 **在沙盒中執行**，EmEditor 就不會再次詢問。

## MCP 伺服器

啟動 [EmEditor MCP 伺服器](../mcp/index#mcp-command)的命令位於應用程式內（EmEditor for Mac v26.5.1 或更新版本）：

```text
/Applications/EmEditor.app/Contents/MacOS/EmEditor /mcp
```

使用 MCP 伺服器的 AI 應用程式只能開啟 EmEditor 可開啟的檔案，並且只能搜尋您已授與存取權的資料夾。
