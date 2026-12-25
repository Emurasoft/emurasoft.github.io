# EmEditor MCP 伺服器

MCP (Model Context Protocol) 可讓 AI 應用程式連線到外部服務。EmEditor 提供 MCP 伺服器，讓 AI 應用程式能夠存取 EmEditor 及其資訊。

## EmEditor MCP

EmEditor MCP 伺服器（MCP 伺服器名稱 `emeditor`）讓 Claude 等 AI 應用程式能夠操作 EmEditor。AI 可以讀取、搜尋和編輯文件，開啟和儲存檔案，使用 CSV 工具，以及執行巨集。

此伺服器內建於 EmEditor 中。在 Windows 上，還需要 **ChatAI** 外掛程式。EmEditor 的 Microsoft Store、`.appinstaller` 和 `.msix` 版本已包含此外掛程式。如果您使用 `.msi` 安裝程式版或可攜式版，請先[安裝此外掛程式](../plugin/plugin_chat_with_ai)。EmEditor for Mac 不需要此外掛程式。若要啟動伺服器，請前往 **自訂** > **AI 選項**，然後開啟 **啟用 AI** 和 **啟用 MCP 伺服器**。它在本機連線到 EmEditor，而不是透過網際網路連線。如果 EmEditor 沒有執行，AI 可以使用 `StartEmEditor` 工具開啟它；其他工具需要 EmEditor 正在執行。伺服器使用標準輸入/輸出 (stdio) 傳輸，MCP 用戶端使用 EmEditor 的 `/mcp` 選項啟動它。請參見[啟動伺服器的命令](#mcp-command)。如果 EmEditor for Windows 以系統管理員身分執行，AI 應用程式也必須以系統管理員身分執行。

### 啟動伺服器的命令 {#mcp-command}

AI 應用程式透過使用 [`/mcp` 選項](../file/file_commandline#commandline-options)執行 EmEditor 來啟動 EmEditor MCP 伺服器。`/mcp` 必須是第一個引數，且必須為小寫。

| EmEditor | 命令 | 引數 |
| --- | --- | --- |
| Microsoft Store、`.appinstaller`、`.msix` 和 `.msi` 安裝程式版 | `emeditor.exe` | `/mcp` |
| 可攜式版 | EmEditor 資料夾中 `EmEditor.exe` 的完整路徑 | `/mcp` |
| EmEditor for Mac | `/Applications/EmEditor.app/Contents/MacOS/EmEditor` | `/mcp` |

- 如果應用程式找不到 `emeditor.exe`，請重新啟動該應用程式，或使用完整路徑：Microsoft Store、`.appinstaller` 和 `.msix` 版本為 `C:\Users\Example\AppData\Local\Microsoft\WindowsApps\emeditor.exe`，`.msi` 安裝程式版通常為 `C:\Users\Example\AppData\Local\Programs\EmEditor\EmEditor.exe`。
- 在 Mac 上，`/mcp` 需要 EmEditor for Mac v26.5.1 或更新版本。在 v26.5.0 中，請將命令設為 `/Applications/EmEditor.app/Contents/Helpers/emeditor-mcp`，不要指定引數。
- 指定 `/mcp` 時，EmEditor 不會開啟視窗，而是執行 `emeditor-mcp`，將 AI 應用程式連線到正在執行的 EmEditor。

## EmEditor 說明頁面 MCP

[EmEditor 說明頁面 MCP 伺服器](https://github.com/Emurasoft/emeditor-help-mcp)（MCP 伺服器名稱 `emeditor-help-mcp`）提供對裝載在 [help.emeditor.com](https://help.emeditor.com) 上的 EmEditor 說明頁面的存取。它有兩個工具：一個用於搜尋說明頁面，另一個用於讀取說明頁面。

在 AI 應用程式中使用此 MCP 伺服器，AI 回答 EmEditor 相關問題的準確度將高於全網搜尋工具。此 MCP 伺服器的回應也有助於 EmEditor MCP 撰寫準確的巨集。

伺服器裝載在 `https://help.emeditor.com/mcp`。連線不需要驗證，它使用 Streamable HTTP 傳輸協定。

## 啟用 EmEditor MCP

EmEditor MCP 預設為關閉。在將應用程式連接到 EmEditor MCP 之前，請按照下列步驟啟用它。

1. 在功能表中選擇 **AI** > **自訂** > **AI 選項**。
2. 開啟 **啟用 AI** 和 **啟用 MCP 伺服器**。
3. 將伺服器新增到你的 AI 應用程式。有關 Claude、Claude Code、ChatGPT 和其他應用程式的步驟，請參閱[新增 MCP 伺服器](#adding-mcp-servers)。

## 新增 MCP 伺服器 {#adding-mcp-servers}

請根據你使用的 AI 應用程式，按照下列說明操作。

### EmEditor 中的與 AI 聊天

[與 AI 聊天](../plugin/plugin_chat_with_ai) 內建了 EmEditor 和 EmEditor 說明頁面 MCP 連接器。只需啟用這些連接器即可開始使用。**EmEditor** 連接器是操作編輯器的本機伺服器，**EmEditor 說明頁面** 連接器提供說明頁面。

1. 在 EmEditor 中開啟與 AI 聊天。如果未安裝與 AI 聊天，請參閱[這些說明](../plugin/plugin_chat_with_ai)。
2. 在與 AI 聊天中，按一下側邊欄頂部的 **⚙️** 按鈕，然後選擇**設定**。前往 **MCP 連接器**頁面。
3. 啟用 **EmEditor** 和 **EmEditor 說明頁面**。這些連接器將在新的聊天中可用。

### Claude

1. 開啟 Claude，然後前往**外掛程式**。
2. 按一下**新增** > **新增市集**，然後選擇**從儲存庫新增**。
3. 輸入 `Emurasoft/claude-plugin`。可選擇**自動同步**。按一下**同步**。
4. 返回**外掛程式**清單。按一下 **EmEditor**，然後按一下**新增**。這會安裝 EmEditor MCP 伺服器。
5. 按一下 **EmEditor 說明頁面**，然後按一下**完成設定**。在 **help** 連接器上按一下**新增**。使用預設連接器設定進行確認。在 **help** 連接器上按一下**連線**，然後按一下**完成**。

下次使用相同帳戶登入並啟動工作階段時，這些外掛程式會以 `emeditor-mcp@synced` 和 `emeditor-help-pages@synced` 的形式載入到 Claude Code 中。

EmEditor MCP 伺服器需要在 EmEditor 中開啟 **啟用 MCP 伺服器**。如果 EmEditor 沒有執行，請要求 AI 開啟它。如果 EmEditor 以系統管理員身分執行，Claude 也必須以系統管理員身分執行。

### Claude Code

1. 在終端機中新增市集：

```
claude plugin marketplace add Emurasoft/claude-plugin
```

2. 安裝外掛程式：

```
claude plugin install emeditor-mcp@emurasoft
claude plugin install emeditor-help-pages@emurasoft
```

3. 啟動新的工作階段，或執行 `/reload-plugins`，然後使用 `/mcp` 檢查 `emeditor` 和 `help` 伺服器是否已連線。

EmEditor MCP 伺服器需要在 EmEditor 中開啟 **啟用 MCP 伺服器**。如果 EmEditor 沒有執行，請要求 AI 開啟它。如果 EmEditor 以系統管理員身分執行，Claude Code 也必須以系統管理員身分執行。

### ChatGPT

ChatGPT 桌面應用程式可以啟動本機 EmEditor MCP 伺服器。網頁版 ChatGPT 只能使用 EmEditor 說明頁面 MCP，無法使用 EmEditor MCP。

1. 開啟 ChatGPT 桌面應用程式，前往**編輯** > **設定** > **外掛程式**。
2. 按一下**新增** > **新增 MCP 伺服器**。將**名稱**設為 `EmEditor`，選擇 **STDIO**，並依照[啟動伺服器的命令](#mcp-command)設定命令和引數 (`/mcp`)。按一下**儲存**。
3. 再次按一下**新增伺服器**。將**名稱**設為 `EmEditor Help Pages`，選擇 **Streamable HTTP**，並將 **URL** 設為 `https://help.emeditor.com/mcp`。按一下**儲存**。
4. 按一下**重新啟動**。
5. 在輸入框中輸入 `/mcp`，檢查 EmEditor 和 EmEditor Help Pages 伺服器是否已連線。

### 其他應用程式

對於上方未列出的應用程式，請尋找新增 MCP 伺服器的說明。出現提示時，請使用下列連線詳細資料。

EmEditor 說明頁面 MCP 伺服器：

- **名稱**：`EmEditor Help Pages`
- **伺服器 URL**：`https://help.emeditor.com/mcp`
- **驗證類型**：無需驗證
- **傳輸協定**：Streamable HTTP

EmEditor MCP 伺服器：

- **名稱**：`EmEditor`
- **命令**：請參見[啟動伺服器的命令](#mcp-command)。
- **引數**：`/mcp`
- **傳輸協定**：stdio

EmEditor MCP 伺服器需要在 EmEditor 中開啟 **啟用 MCP 伺服器**。如果 EmEditor 沒有執行，請要求 AI 開啟它。在 Windows 上，應用程式必須以與 EmEditor 相同的權限等級執行。在 Mac 上，伺服器只能開啟 EmEditor 可使用的檔案和資料夾；請參見[Mac 上的檔案、資料夾與權限](../mac/mac_files_permissions)。

## 在聊天應用程式中使用 MCP 伺服器

為你的應用程式啟用 MCP 連接器後，試著詢問一個與 EmEditor 相關的問題，例如：

> 什麼是 EmEditor 的與 AI 聊天？

在產生回應時，應用程式可能會顯示一則訊息，指出 AI 正在使用 EmEditor 說明頁面連接器擷取資訊。回應應包含直接來自說明頁面的準確、最新的相關資訊。

## EmEditor MCP 的安全性

EmEditor MCP 採取了多項措施，以確保只建立經過授權的連線。

當 AI 應用程式使用 `/mcp` 選項執行 EmEditor 時，EmEditor 會啟動中繼程式 (shim) `emeditor-mcp`。AI 應用程式透過 MCP 連線到中繼程式，中繼程式再連線到執行中的 EmEditor：在 Windows 上使用具名管道，在 Mac 上使用 Unix 通訊端。下圖顯示 Windows 上的連線。

```text
+----------+    MCP (stdio)    +------------------+   named pipe   +--------------+
|  AI app  | <---------------> | emeditor-mcp.exe | <------------> | EmEditor.exe |
+----------+                   |      (shim)      |                +--------------+
                               +------------------+
```

- 與 EmEditor 的 MCP 連線是透過 STDIO 進行的本機連線，不經過網際網路。
- MCP 伺服器和 EmEditor 會互相驗證對方的數位簽章。
- 在 Windows 上，兩者之間的具名管道設定為 EmEditor 的完整性層級，因此以一般權限執行的 MCP 伺服器無法連線到以系統管理員身分執行的 EmEditor。如果 EmEditor 以系統管理員身分執行，則 AI 應用程式和 MCP 伺服器也必須以系統管理員身分執行。
- 在 Mac 上，連線使用只有你的使用者帳戶才能開啟的 Unix 通訊端，並且雙方都會檢查對方是否以同一使用者身分執行。以一般權限執行的 MCP 伺服器無法連線到以 root 身分執行的 EmEditor。
- 每個工具都帶有註釋，指出它是唯讀的還是可能會修改文件，因此你的 AI 應用程式能夠區分哪些工具只讀取內容，哪些工具可以修改檔案。
