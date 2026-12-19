# 在 Mac 上移轉和同步設定

EmEditor for Mac 將設定儲存在自己的檔案中，而不是登錄中。您可以匯出和匯入這些設定、匯入 EmEditor for Windows 的設定，以及透過同步資料夾讓多部電腦的設定保持一致。

## 設定的儲存位置

設定位於此資料夾中：

```text
~/Library/Containers/com.emurasoft.emeditor/Data/Library/Application Support/EmEditor
```

該資料夾包含 `Settings.json`、`Configurations` 中每個組態各一個的檔案，以及用於備份、工作區和巨集的資料夾。EmEditor for Mac 沒有 EmEditor for Windows 的可攜式（INI 檔案）安裝方式。

## 匯出和匯入 EmEditor for Mac 的設定

1. 選取 **工具** 功能表上的 **匯入匯出**。
2. 選取 **將所有設定匯出至檔案** 或 **從檔案匯入所有設定**，然後按一下 **下一步**。
3. 指定檔案。匯出檔案的預設名稱為 `EmEditor Settings.json`。

該檔案不包含歷史記錄、已錄製的巨集、工作區和授權。匯入檔案時，EmEditor 會取代設定、關閉其文件並重新啟動。

## 匯入 EmEditor for Windows 的設定

1. 在 Windows 上，使用 **工具** 功能表上的 **匯入匯出** 將設定匯出為登錄檔案 (.reg)。如果 EmEditor for Windows 使用 INI 檔案，您可以改用 `eeCommon.ini` 和 `eeConfig.ini`。
2. 將該檔案（一個或多個）複製到 Mac。
3. 在 Mac 上，選取 **工具** 功能表上的 **匯入匯出**，選取 **從 Windows 版 EmEditor 匯入設定（.reg 檔案或 INI 檔案）**，然後指定檔案或其所在的資料夾。

EmEditor 會合併兩個平台都有的設定：通用選項、組態、CSV 格式、標記、主動字串、組態的檔案關聯、URI 配置、批次清單、AI 提示、程式碼片段，以及 **功能表** 頁面的清單。

以下設定因為取決於 Windows 而不會匯入：字型、路徑、外部工具、鍵盤快速鍵、工具列、巨集、語言伺服器，以及新檔案的換行。

## 同步設定

**自訂** 對話方塊的 [**同步** 頁面](../../dlg/customize/sync/index)的運作方式與 Windows 上相同。{{pro}}

1. 選取 **同步設定** 核取方塊。
2. 按一下 **網路資料夾** 旁邊的 **...**，然後選取所有電腦都能存取的資料夾：伺服器上的資料夾，或 iCloud 雲碟、Dropbox 等雲端硬碟上的資料夾。在此對話方塊中選取資料夾，即授與 EmEditor 使用它的權限。

如果該資料夾中已有其他電腦的設定，EmEditor 會詢問是使用同步資料夾中的設定，還是以這部 Mac 的設定取代同步資料夾。

EmEditor for Mac 會在啟動時、Mac 喚醒時以及按監控間隔接收設定。它會在您切換到其他 App 時、Mac 進入睡眠時以及您結束 EmEditor 時傳送設定。

### 兩部 Mac 之間

**匯入匯出** 所匯出的所有內容都會同步，包括鍵盤快速鍵和工具列。選取 **包括支援的外掛程式** 時，會同步外掛程式的設定以及程式碼片段外掛程式的程式碼片段。我的最愛、巨集、**同步** 頁面本身的選項、**啟用 AI**、印表機設定以及各列的配置不會同步。

### Mac 與 Windows 電腦之間

EmEditor for Windows 和 EmEditor for Mac 可以使用同一個同步資料夾。兩個平台都有的選項和組態會同步，CSV 格式、標記、主動字串、組態的檔案關聯、批次清單、AI 提示和程式碼片段也會一併同步。

以下設定會保留在各自的平台上：字型、路徑、組態的色彩、鍵盤快速鍵、工具列、新檔案的換行、語言伺服器，以及只有一個平台才有的設定。
