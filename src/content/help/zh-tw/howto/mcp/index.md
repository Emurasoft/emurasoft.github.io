# EmEditor MCP 伺服器

MCP (Model Context Protocol) 可讓 AI 應用程式連線到外部服務。EmEditor 提供 MCP 伺服器，讓 AI 應用程式能夠存取 EmEditor 的資訊。

## EmEditor 說明頁面 MCP

[EmEditor 說明頁面 MCP 伺服器](https://github.com/Emurasoft/emeditor-help-mcp)（MCP 伺服器名稱 `emeditor-help-mcp`）提供對裝載在 [help.emeditor.com](https://help.emeditor.com) 上的 EmEditor 說明頁面的存取。它有兩個工具：一個用於搜尋說明頁面，另一個用於讀取說明頁面。

在 AI 應用程式中使用此 MCP 伺服器，AI 回答 EmEditor 相關問題的準確度將高於全網搜尋工具。

伺服器裝載在 `https://help.emeditor.com/mcp`。連線不需要驗證，它使用 Streamable HTTP 傳輸協定。

## 新增此 MCP 伺服器

請根據你使用的 AI 應用程式，按照下列說明操作。

### EmEditor 中的與 AI 聊天

[與 AI 聊天](../plugin/plugin_chat_with_ai) 內建了 EmEditor 說明頁面 MCP 連接器。只需啟用該連接器即可開始使用。

1. 在 EmEditor 中開啟與 AI 聊天。如果未安裝與 AI 聊天，請參閱[這些說明](../plugin/plugin_chat_with_ai)。
2. 在與 AI 聊天中，點擊側邊欄頂部的 **⚙️** 按鈕，然後選擇**設定**。前往 **MCP 連接器**頁面。
3. 啟用 **EmEditor 說明頁面**。該連接器將在新的聊天中可用。

### Claude

1. 開啟 Claude，然後前往**外掛程式**。
2. 點擊**新增** > **新增市集**，然後選擇**從儲存庫新增**。
3. 輸入 `Emurasoft/claude-plugin`。可選擇**自動同步**。點擊**同步**。
4. 返回**外掛程式**清單。點擊 **EmEditor 說明頁面**，然後點擊**完成設定**。在 **help** 連接器上點擊**新增**。使用預設連接器設定進行確認。在 **help** 連接器上點擊**連線**，然後點擊**完成**。

下次使用相同帳戶登入並啟動工作階段時，此外掛程式會以 `emeditor-help-pages@synced` 的形式載入到 Claude Code 中。

### Claude Code

1. 在終端機中新增市集：`claude plugin marketplace add Emurasoft/claude-plugin`。
2. 安裝外掛程式：`claude plugin install emeditor-help-pages@emurasoft`。
3. 啟動新的工作階段，或執行 `/reload-plugins`，然後使用 `/mcp` 檢查 `help` 伺服器是否已連線。

### ChatGPT

1. 前往**設定** > **安全性與登入**。
2. 啟用**開發人員模式**。
3. 關閉**設定**，前往**外掛程式**頁面。
4. 點擊 **+**，然後點擊**建立應用程式**。
5. 點擊**建立 MCP 應用程式**。
6. 在**新增外掛程式**中，設定下列欄位，然後點擊**建立**。
   - **名稱**：`EmEditor Help Pages`
   - **連線**：`https://help.emeditor.com/mcp`
   - **驗證**：**無驗證**
   - 確認底部的免責聲明。

### 其他應用程式

對於上方未列出的應用程式，請尋找新增 MCP 伺服器的說明。出現提示時，請使用下列連線詳細資料：

- **名稱**：`EmEditor Help Pages`
- **伺服器 URL**：`https://help.emeditor.com/mcp`
- **驗證類型**：無需驗證
- **傳輸協定**：Streamable HTTP

## 在聊天應用程式中使用 MCP 伺服器

為你的應用程式啟用 MCP 連接器後，試著詢問一個與 EmEditor 相關的問題，例如：

> 什麼是 EmEditor 的與 AI 聊天？

在產生回應時，應用程式可能會顯示一則訊息，指出 AI 正在使用 EmEditor 說明頁面連接器擷取資訊。回應應包含直接來自說明頁面的準確、最新的相關資訊。
