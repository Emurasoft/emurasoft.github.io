# Mac 上的巨集

EmEditor for Mac 可執行與 EmEditor for Windows 相同的巨集，並使用[巨集參考](../../macro/index)中所述的相同物件、屬性和方法。本頁列出在 Mac 上的不同之處。

## 語言

- 巨集為 JavaScript，副檔名為 `.jsee`。EmEditor for Mac 使用 macOS 的 JavaScript 引擎 JavaScriptCore 執行巨集。
- VBScript 和 Windows 的其他指令碼語言無法使用。`.vbee` 巨集不會執行。
- `#language = "v8"` 無法使用。請省略該行，或使用 `#language = "JavaScript"`。
- `#include` 可以使用。`#async` 沒有作用：巨集一律會執行到結束，EmEditor 才會繼續。
- 如果巨集檔案包含 ASCII 以外的字元，請將其儲存為帶簽名 (BOM) 的 UTF-8 或 UTF-16。

## Windows 的物件

Mac 沒有 ActiveX (COM) 物件，但 EmEditor 提供了巨集最常用的物件：

物件 | 在 Mac 上
--|--
`alert`, `confirm`, `prompt`, `Sleep`, `Quit` | 可以使用
`Enumerator` | 可以使用
`new ActiveXObject("Scripting.FileSystemObject")` | 常用的方法：`FileExists`、`FolderExists`、`OpenTextFile`、`CreateTextFile`、`GetFile`、`CopyFile`、`MoveFile`、`DeleteFile`、`CreateFolder`、`DeleteFolder`、`BuildPath`、`GetFileName`、`GetParentFolderName`、`GetTempName` 以及 `GetSpecialFolder(2)`（暫存資料夾）
`new ActiveXObject("ADODB.Stream")` | 僅限文字模式
`new ActiveXObject("MSXML2.DOMDocument")` | 僅限 `loadXML` 和 `parseError`
其他任何 `ActiveXObject` | 不支援；巨集會因錯誤而停止
`WScript` | 僅限 `WScript.Echo`
`shell.SendKeys` | 不支援
`shell.Run` | 開啟檔案或 App，或在 EmEditor 的沙盒中執行程式

當巨集使用了無法使用的功能時，巨集會停止，並顯示該功能「is not supported on the Mac」的訊息。

## 其他差異

- **路徑。** 路徑中的反斜線會視為斜線，`~` 是您的個人專屬資料夾。沒有磁碟機代號或 UNC 路徑。
- **檔案和資料夾。** 巨集只能讀取和寫入 EmEditor 可使用的檔案和資料夾。請參見[Mac 上的檔案、資料夾與權限](mac_files_permissions)。
- **`editor.ExecuteCommandByID`。** EmEditor for Mac 沒有的命令不會執行任何動作。
- **`editor.ExecutePlugin`。** 可用於 EmEditor 隨附的外掛程式，並使用其 Windows 檔案名稱，例如 `"WordCount.dll"`。
- **`editor.Version`。** 傳回 EmEditor for Mac 的版本，它與 EmEditor for Windows 的版本不同。
- **`editor.GetProfileInt`、`GetProfileString`、`WriteProfileInt`、`WriteProfileString`。** Mac 沒有登錄。使用 `eeRegCommon` 時，Windows 通用設定的名稱會對應到 Mac 的設定。其他值則儲存在僅供巨集使用的儲存區中。
- **`document.Config`。** EmEditor for Mac 沒有的設定，其屬性無法讀取或寫入。
- **編碼。** 系統預設編碼 (`eeEncodingSystemDefault`) 為 UTF-8。
- **`shell.FindWindow`、`shell.ForegroundWindow`。** 只能找到 EmEditor 的視窗。
- **`shell.GetKeyState`。** Alt 鍵為 ⌥ (Option)，Windows 鍵為 ⌘ (Command)。

## 撰寫適用於兩個平台的巨集

環境變數 `OS` 在 Windows 上為 `Windows_NT`，在 Mac 上則未設定：

```javascript
var isWindows = shell.GetEnv("OS") == "Windows_NT";
if (isWindows) {
    // Windows only
} else {
    // Mac
}
```

## 錄製和執行巨集

**巨集** 功能表的運作方式與 Windows 上相同：**開始/停止錄製** (⌃⇧R)、**執行** (⌃⇧P)、**另存新檔**、**選取**、**編輯**、**自訂** 和 **我的巨集**。

- **我的巨集** 的巨集位於[設定資料夾](mac_settings)的 `Macros` 資料夾中。您可以在 **巨集** 功能表的選項中變更該資料夾。
- **巨集** 工具列會顯示 **我的巨集** 的巨集。{{pro}}
- 命令列的 `/mf` 選項在 Mac 上不會執行巨集。
- AI 應用程式可以透過 [EmEditor MCP 伺服器](../mcp/index)的 `RunMacro` 工具執行巨集。
