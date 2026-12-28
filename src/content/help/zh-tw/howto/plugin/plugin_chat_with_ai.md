# 使用與 AI 聊天外掛程式

## 安裝
在 EmEditor for Mac 中，與 AI 聊天已內建，無需安裝。PowerShell 工具在 EmEditor for Mac 中無法使用。

**與 AI 聊天** 功能由 **ChatAI** 外掛程式提供。ChatAI 已包含在 Microsoft Store、`.appinstaller` 和 `.msix` 版本的 EmEditor 中，因此無需另外安裝。如果您使用 `.msi` 安裝程式版或可攜式版，請按照以下步驟安裝。

### EmEditor .msi 安裝程式
1. 從 [ChatAI 外掛程式下載頁面](https://www.emeditor.com/download-chatai/)下載安裝程式。
2. 執行已下載的安裝程式。
3. 開啟 EmEditor，依次轉到**自訂** > **AI 選項**。勾選**啟用 AI**。

### 可攜式版
1. 從 [ChatAI 外掛程式下載頁面](https://www.emeditor.com/download-chatai/)下載 zip 壓縮檔。
2. 將 `ChatAI.dll` 解壓到 EmEditor 資料夾中的 `PlugIns` 資料夾。
3. 在 EmEditor 中導航到[**自訂外掛程式**](../../cmd/tools/customize_plug_ins)，並**新增**`ChatAI.dll` 檔案。
4. 開啟 EmEditor，前往到**自訂** > **AI 選項**。勾選**啟用 AI**。

## API 金鑰
要開始使用與 AI 聊天，請從以下 AI 提供商中建立並複製一個 API 金鑰。

### Anthropic
1. 登入 Claude Console，並前往 [API 金鑰頁面](https://platform.claude.com/settings/keys)。
2. 點選 **建立金鑰**，並為金鑰新增名稱。
3. 複製 API 金鑰。

### Deepseek
1. 登入您的 Deepseek 帳號並造訪 [API 金鑰頁面](https://platform.deepseek.com/api_keys)。
2. 按一下**建立新 API 金鑰**，為金鑰新增名稱。
3. 複製 API 金鑰。

### Google
1. 登入您的 Google AI Studio 帳戶，然後造訪 [API 金鑰頁面](https://aistudio.google.com/u/1/apikey)。
2. 按一下 **+ 建立 API 金鑰**。
3. 如果出現提示，請選擇現有的 Google Cloud 專案來建立 API 金鑰。
4. 複製 API 金鑰。

### OpenAI
1. 登入您的 OpenAI 帳號並造訪 [API 金鑰頁面](https://platform.openai.com/api-keys)。
2. 按一下 **Create a new secret key**。或者，您也可以新增名稱並選擇一個項目。
3. 選擇 **All** 權限，或選擇 **Restricted** 並新增下方所需權限。隨著新功能的增加，所需資源可能會有所變化：
   - **Model capabilities**：**Write**
   - **Responses API**：**Write**
   - 其他所有資源：**None**
4. 複製生成的 API 金鑰。

## 安裝
1. 安裝 **ChatAI** 後，主功能表中應出現 **AI** 功能表。開啟 **AI** 功能表並選擇 **與 AI 聊天**。
2. 在 **與 AI 聊天** 應用中，按一下側邊欄的 ⚙️ 按鈕並選擇**設定**。
3. 選擇您想要的**供應商**。
4. 將您的 API 金鑰貼上到**API 金鑰**欄位中。

## 聊天面板
- 在底部輸入方塊中輸入您的問題或提示，按歸位或按一下 **&#8593;** 傳送。
- 您的訊息會顯示在右側，AI 的回復會很快顯示在下方。提示和回復會保留在對話中，以便內容相關的回答。
- 將滑鼠停留在任意訊息上，可以看到以下按鈕：
  - **複製到剪貼簿**：將訊息複製到剪貼簿
  - **複製到新文件**：開啟一個新文件並插入文字
  - **編輯訊息**：對訊息進行修改
  - **重新生成回復**：基於相同提示請求新的回復。如果您想要不同的表達方式時很有用。
- 按一下 **⋯** 按鈕或以滑鼠右鍵按一下任意訊息可獲得更多選項：
  - **複製到編輯器**：將文字插入到編輯器的游標位置
  - **訊息資訊**：顯示該訊息的詳細資料

## 聊天輸入
- 在聊天面板底部的輸入框中輸入您的提示詞。
- 按一下 **上傳檔案** 按鈕以上傳檔案。  
  - 此功能僅適用於 Google 與 OpenAI。檔案搜尋會產生額外費用。  
  - 按一下 **瀏覽**，透過檔案瀏覽對話方塊選取支援的檔案。  
  - 上傳檔案後，「與 AI 聊天」會同時建立檔案與向量儲存資源。之後即可在聊天對話中引用該檔案。  
  - 已上傳的檔案會列在輸入欄位下方。按一下檔案可移除，或按滑鼠右鍵以取得更多選項。  
  - 引用已上傳的檔案通常比直接將檔案內容複製貼上到聊天中消耗更少的代幣（token）。  
- 按一下 **AI 模型名稱** 以變更每個聊天的設定。  
  - 此處所做的變更只會套用到目前的聊天工作階段。若要調整全域設定，請使用側邊欄中的 **設定** 按鈕。  
- 按一下 🔨（**工具**）按鈕以檢視工具呼叫的設定。這些 EmEditor 工具允許 AI 讀取或修改您的文件。  
  - 使用工具會產生額外的 token 費用。  
- 按一下 🔌（**MCP**）按鈕以開啟 MCP 連接器設定。MCP 連接器會在另一個章節中說明。

## 側邊欄
- 對話會在側邊欄中列出。按一下 **+ 新增聊天** 建立一個新的聊天，對話內容將彼此獨立。該聊天中的回復只會使用該聊天中的內容訊息。
- 按一下任意條目的 **&#8230;** 可選擇以下操作：
  - **刪除聊天**：清除該聊天中的所有訊息
  - **複製到新文件**：將該會話中的所有訊息複製到新文件
- 您可以透過按一下**關閉側邊欄**按鈕隱藏側邊欄。

## 搜尋
* 按一下側邊欄中的 🔍 按鈕以搜尋聊天訊息。
* 在搜尋框中輸入關鍵字以顯示符合的訊息。
* 在結果清單中選取一則訊息，即可直接跳到聊天面板中的該位置。

## 設定
- 您可以透過按一下側邊欄的 ⚙️ 按鈕並選擇**設定**來變更 AI 串連和使用者介面設定。
- **AI 串連**
  - 組態應用如何串連到 AI 服務。
  - 按一下**測試串連**，應用會透過傳送一個小的 AI 請求來檢查設定是否正確。
- **AI 參數**
  - 調整 AI 生成的相關參數。
  - 支援聊天補全和推理模型。
  - 詳細設定請參考各提供商的文件：
    - [Anthropic](https://platform.claude.com/docs/en/api/typescript/messages/create)
    - [Deepseek](https://api-docs.deepseek.com/api/create-chat-completion)
    - [Google](https://ai.google.dev/api/generate-content)
    - [OpenAI](https://platform.openai.com/docs/api-reference/chat/create)
- **檔案**
  - 這些用於 OpenAI 檔案搜尋功能的選項，可用來控制檔案與向量儲存（Vector Store）的到期時間。
- **MCP 連接器**
  - MCP 連接器用於連線到外部服務。MCP 會在另一個章節中說明。
- **工具呼叫**
  - 這些 EmEditor 工具可以讓 AI 存取，以閱讀或修改您的文件。
  - 可以透過按一下聊天輸入框上的 **工具** 按鈕來啟用工具呼叫功能。
  - **自動模式**會自動執行通常需要確認的工具呼叫。有風險的呼叫仍會先徵求您的確認，有害的呼叫會被封鎖。此選項預設為關閉，並會消耗額外的 token。需要 EmEditor v26.5 或更新版本。
  - **延遲載入**只在 AI 需要時載入 MCP 工具的定義。當可用的工具很多時，可以節省 token。此選項預設為開啟。
- **調試日志選項**
  - 調試日志有助於診斷應用的技術問題。
- **重設設定**
  - 刪除所有聊天記錄或將所有設定重設為預設值。
- **更新**
  - 允許您手動更新應用程式。
- **使用者介面**
  - 這些設定可自訂與 AI 聊天的介面。

## 已上傳的檔案
- 若要檢視已上傳的檔案與向量儲存庫，請按一下側邊欄中的 ⚙️ 按鈕，並選擇 **已上傳的檔案**。
- 此對話方塊會顯示與您的帳號或組織相關聯的所有檔案與向量儲存庫。對於每個向量儲存庫，也會顯示其關聯的聊天以及目前狀態。
  - 已過期的向量儲存庫不會產生儲存費用。
- 您可以從您的帳號或組織中選取並刪除檔案或向量儲存庫。

## 匯入與匯出聊天記錄
- 您可以將聊天對話匯出到檔案。此檔案可用於匯入，以還原對話內容。

## LM Studio 安裝說明
集成 LM Studio 需要進行初始設定。請按照以下步驟設定 LM Studio。

1. 從 [lmstudio.ai](https://lmstudio.ai/) 下載並安裝 LM Studio。
2. 在 LM Studio 中，前往 **Discover** 標籤頁下載模型。
    - 推薦嘗試 `qwen3-vl-8b` 模型，因為它可以在大多數電腦上執行。
    - 加載系統不支援的模型可能會導致錯誤。
3. 在 LM Studio 視窗頂部，加載您下載的模型。
4. 前往 **Developer** 標籤頁。按一下左上角的切換以啟動伺服器，狀態應顯示為「Status: Running」。
5. 開啟切換旁邊的**設定**。**啟用 CORS**。
6. 開啟 **與 AI 聊天** 並進入**設定**。
7. 在 **AI 串連**頁面，將**提供商**設定為「LM Studio/OpenAI 兼容」。**API 金鑰**欄位留空。
8. 前往 **AI 參數**頁面。在**模型**下選擇您下載的模型。
   - 如果未列出，請確認 LM Studio 已啟用 CORS。您也可以選擇「其他」手動輸入模型名稱。
9. 返回 **AI 串連**，按一下**測試串連**以確保可以串連到 LM Studio。

- 每次重啟電腦後，LM Studio 服務會自動啟動。但在與 AI 聊天中使用前，您需要手動加載模型。

## MCP 連接器

MCP（Model Context Protocol，模型脈絡協定）讓 AI 可以連線到外部服務。在 **MCP 連接器** 設定頁面上，您可以切換連接器旁邊的開關來啟用或停用該連接器。在 Mac 上，MCP 連接器需要 EmEditor for Mac v26.5.2 或更新版本。

- 按一下 **+ 新增 MCP 連接器** 以連線到新的 MCP 伺服器。
  1. 首先，將 MCP 伺服器的組態 JSON 貼到文字方塊中。以下是組態 JSON 的範例：
     ```json
     {
       "mcpServers": {
         "cloudflare-api": {
           "url": "https://mcp.cloudflare.com/mcp"
         }
       }
     }
     ```
    - 支援 HTTP 和 STDIO 伺服器，不支援 SSE 連線。
    - 對於 HTTP 伺服器，可以在組態中包含自訂標頭，也支援 OAuth 2.0 驗證。
    - STDIO 伺服器以本機命令（例如 `npx` 或 `uvx`）在您的電腦上執行，需要 EmEditor v26.5 或更新版本。請指定 `command` 和 `args`，而不是 `url`：
      ```json
      {
        "mcpServers": {
          "my-server": {
            "command": "npx",
            "args": ["-y", "my-mcp-server"]
          }
        }
      }
      ```
    - EmEditor for Mac 在首次執行 STDIO 伺服器的程式之前會顯示命令並詢問您。它也可能要求您儲存一個輔助指令碼，執行本機程式需要該指令碼。{{mac}}
    - 您也可以用 Claude CLI 命令的形式貼上 MCP 組態，例如：
      ```
        claude mcp add --transport http stripe https://mcp.stripe.com/
      ```

  2. 如果伺服器需要 OAuth 驗證，系統會提示您使用網頁瀏覽器登入該服務。
  3. 輸入 MCP 連接器的名稱。新增連接器後，即可在新的聊天中使用。

## 適用於其他應用程式的 EmEditor 說明頁面 MCP

Chat with AI 可使用 EmEditor 說明頁面 MCP 連接器來存取 EmEditor 說明頁面，從而提供比網頁搜尋工具更準確且最新的 EmEditor 相關解答。雖然與 AI 聊天內建此 MCP 連接器，但您也可以從其他應用程式連線至它。更多資訊請參閱 [EmEditor Help Pages MCP](https://github.com/Emurasoft/emeditor-help-mcp) 專案。

## 停用 AI 功能

請參閱[EmEditor 是否提供 AI 功能？](https://www.emeditor.com/faq/installation-faq/are-ai-features-enabled-in-emeditor/)。
