# EmEditor for Windows 與 EmEditor for Mac 的差異

在本說明中，標有 {{mac}} 的項目僅適用於 EmEditor for Mac，標有 {{win}} 的項目僅適用於 EmEditor for Windows。沒有這兩種標記的項目則兩者皆適用。

## 概觀

| 功能 | EmEditor for Windows | EmEditor for Mac |
| --- | --- | --- |
| 系統需求 | Windows 8.1 或更新版本 (x64) | Apple 晶片上的 macOS 26 或更新版本 |
| 巨型檔案、快速檢視模式、CSV、排序、刪除重複行 | 是 | 是 |
| 尋找、取代、多檔尋找、多檔取代、批次尋找和取代、篩選 | 是 | 是 |
| 比較、工作區、列印、列印預覽 | 是 | 是 |
| Markdown 設計檢視、迷你地圖、拼字檢查、`.editorconfig` | 是 | 是 |
| 二進位(ASCII檢視) 和 二進位(十六進位檢視)、大檔案控制器 | 是 | 是 |
| 語法檢查器 | HTML、CSS、JSON、CSV、XML 以及語言伺服器 (LSP) | CSV、JSON、XML |
| 語言伺服器 (LSP)：格式化選區、移至定義、快速啟動中的符號 | 是 | 否 |
| 巨集 | JavaScript、JavaScript (V8)、VBScript 及其他指令碼語言 | JavaScript (JavaScriptCore)。請參見[Mac 上的巨集](mac_macros) |
| EmEditor 隨附的外掛程式（字數統計、開啟的文件、搜尋、檔案總管、字詞自動完成、程式碼片段、專案、提交清單、網頁預覽、與 AI 聊天） | 是 | 是 |
| 第三方外掛程式 | 是 | 否 |
| AI 功能表、AI 協助寫作、與 AI 聊天 | 是 | 是（與 AI 聊天中沒有 PowerShell 工具） |
| MCP 伺服器 | 是 | 是 |
| 外部工具、輸出列、網頁瀏覽器列 | 是 | 是。請參見[Mac 上的檔案、資料夾與權限](mac_files_permissions) |
| 透過同步資料夾同步設定 | 是 | 是（與 Windows 共用）。請參見[在 Mac 上移轉和同步設定](mac_settings) |
| 匯入設定 | 登錄 (.reg) 或 INI 檔案 | EmEditor for Mac 的設定，以及從 .reg 檔案或 INI 檔案匯入 EmEditor for Windows 的設定 |
| 可攜式安裝（INI 檔案） | 是 | 否 |
| 快速鍵 | Windows 樣式 | Mac 預設樣式或 Windows 樣式。請參見[EmEditor for Mac 的鍵盤快速鍵](mac_shortcuts) |
| 自訂功能表（內容功能表、索引標籤功能表、使用者功能表） | 是 | 是 |
| 自訂功能表（主功能表） | 是 | 否 |
| **自訂** 對話方塊的 **文字呈現**、**捷徑** 和 **代理伺服器** 頁面 | 是 | 否 |
| 系統匣圖示、跳躍清單 | 是 | 否 |
| Shell 整合 | 檔案總管的內容功能表 | Finder 的 **服務** 功能表 |
| 命令列 | `EmEditor.exe` | 終端機中的 `emeditor` 命令，選項相同。請參見[在終端機中使用 emeditor 命令](mac_commandline) |
| 授權 | 訂閱、註冊金鑰、永久授權 | 訂閱和有到期日的註冊金鑰。請參見[註冊 EmEditor for Mac](mac_registration) |

## 用語

本說明使用 Windows 的名稱。在 Mac 上，請按如下方式對應：

Windows | Mac
--|--
Ctrl、Alt、Windows 鍵 | ⌘ (Command) 或 ⌃ (Control)、⌥ (Option)、⌘ (Command)。請參見[EmEditor for Mac 的鍵盤快速鍵](mac_shortcuts)
按一下滑鼠右鍵 | 按住 Control 鍵點按，或用兩指點按
檔案總管 | Finder
命令提示字元、PowerShell | 終端機
登錄、INI 檔案 | EmEditor 的[設定資料夾](mac_settings)
資源回收筒 | 垃圾桶
通知區域（系統匣） | 無法使用
**說明** 功能表上的 **關於 EmEditor**、**檢查更新** | **EmEditor** 功能表上的相同命令
**工具** 功能表上的 **自訂** | 另有 **EmEditor** 功能表上的 **設定** (⌘,)

## 檔案

- **換行。** 新檔案在 Mac 上使用 LF 換行，在 Windows 上使用 CR+LF。
- **編碼。** Mac 沒有系統預設 (ANSI) 字碼頁。**系統預設** 表示 UTF-8，**貼為系統預設編碼** 與 **貼上** 相同。
- **權限。** EmEditor for Mac 只能使用您交給它的檔案和資料夾。請參見[Mac 上的檔案、資料夾與權限](mac_files_permissions)。
- **檔案關聯。** 請使用 Finder 中的 **取得資訊**，將 EmEditor 設為某種檔案類型的預設 App。**關聯到 EmEditor** 按鈕無法使用。

## 視窗和索引標籤

- 索引標籤列是 EmEditor 自己的，與在 Windows 上一樣，可在 **自訂** 對話方塊的 [**索引標籤** 頁面](../../dlg/customize/tab/index)上自訂。不會顯示 macOS 的標籤頁列。
- 主功能表就是 macOS 的選單列。它無法隱藏，也無法自訂。
- **視窗** 功能表上有 **縮小**、**縮放** 以及 macOS 的其他命令。按住 ⌥ 可將 **縮小** 變為 **全部最小化**。
- 版面配置的 **全螢幕** 使用 macOS 的全螢幕。
- 對話方塊使用系統字型；有關對話方塊字型的選項無法使用。

## 顯示

- **App 主題。** 可以使用 **系統**、**日間**、**夜間** 和 **很暗**。選取 **系統** 時，macOS 為淺色外觀時 EmEditor 使用 **日間**，macOS 為深色外觀時使用 **很暗**。
- **字型。** 字型的字元集、DirectWrite 和 **文字呈現** 頁面是供 Windows 使用的。EmEditor for Mac 使用 Core Text 繪製文字。
- **拼字。** EmEditor for Mac 使用 macOS 的拼字檢查器及其字典，而不是 Hunspell 字典。
- **輸入法。** macOS 會自行切換輸入方式；**重新轉換** 以及切換 IME 的命令無法使用。

## 「自訂」對話方塊

各頁面與 Windows 上相同，但以下頁面除外：

- **文字呈現**、**捷徑** 和 **代理伺服器**：無法使用。
- [**說明**](../../dlg/customize/help/index)：只能使用線上說明。
- [**更新**](../../dlg/customize/update/index)：沒有下載資料夾和記錄檔。
- [**功能表**](../../dlg/customize/menus/index)：主功能表、系統匣圖示功能表和跳躍清單無法自訂。
- [**檔案**](../../dlg/customize/file/index)：**關聯到 EmEditor** 以及有關偵測全部編碼的選項無法使用。
- [**搜尋**](../../dlg/customize/search/index)：規則運算式引擎為 Onigmo（Ruby 和 Perl 語法）；Boost.Regex 無法使用。
- [**語法檢查**](../../dlg/customize/validation/index)：不檢查 HTML 和 CSS，其檢查器的選項也無法使用。
- [**滑鼠**](../../dlg/customize/mouse/index)：使用 ⌘ 和滑鼠滾輪變更字型大小。
- 組態屬性的 **語言伺服器** 頁面：無法使用。

## 外掛程式

EmEditor 隨附的外掛程式已內建於 EmEditor for Mac 中。{{pro}} 您無法新增其他開發者的外掛程式，因此 **自訂外掛程式** 對話方塊中的 **新增**、**刪除** 和 **解除安裝** 無法使用。

- **檔案總管**：顯示您用 **選擇檔案夾** 選取的資料夾。快顯功能表上有 **在 Finder 中顯示**、**重新命名** 和 **丟到垃圾桶**。
- **專案**：顯示方案和專案的樹狀目錄。符號清單、工具和 **執行** 無法使用。
- **提交清單**：可用於本機存放庫。**提取**、**推送** 和 **獲取** 無法使用。
- **網頁預覽**：使用 macOS 的網頁檢視 (WebKit)。
- **程式碼片段**：程式碼片段無法執行命令列。
- **與 AI 聊天**：PowerShell 工具無法使用。MCP 連接器需要 EmEditor for Mac v26.5.2 或更新版本。有關 EmEditor 本身的 MCP 伺服器，請參見[EmEditor MCP 伺服器](../mcp/index)。

## 列印

- **列印** 會顯示 macOS 的列印對話方塊，它也可以儲存 PDF。**頁面設定** 會針對每個組態分別儲存。
- **列印預覽** 是 EmEditor 自己的視窗，與在 Windows 上一樣。
- 列印時使用組態的顯示字型。

## 當機報告

如果 EmEditor for Mac 意外結束，下次啟動時會顯示 **當機報告** 對話方塊。請輸入您的電子郵件地址以及當機前所做的操作，然後按一下 **傳送當機報告**。如果在 **自訂** 對話方塊的 [**工作區** 頁面](../../dlg/customize/workspace/index)上選取了 **當機後儲存工作區**，EmEditor 會先詢問是否要復原未儲存的文件。

## 僅限 Mac

- **EmEditor** 功能表上的 **安裝命令列工具**、**服務**、**隱藏 EmEditor** 和 **隱藏其他**
- **檔案** 功能表上的 **頁面設定** 和 **允許此檔案夾中的 .editorconfig**
- 啟動視窗中的 **快速鍵**
- **自訂工具** 對話方塊中的 **輔助指令碼**
