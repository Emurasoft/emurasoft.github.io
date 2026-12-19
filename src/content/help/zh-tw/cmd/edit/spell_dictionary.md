# 字典命令

## 摘要

選擇該字典來檢查拼字 (多個項目) 。

## 說明

選擇該字典來檢查拼字。Windows 版 EmEditor 隨附美式英文字典。其他字典可以從 [OpenOffice.org wiki](https://wiki.openoffice.org/wiki/Dictionaries) 下載。

### 新增字典

字典的 `.dic` 和 `.aff` 檔案的名稱必須相同，例如 `de_DE.dic` 和 `de_DE.aff`。複製位置取決於 EmEditor 的版本：

- **舊安裝程式（MSI）版和可攜式版本**：將檔案複製到 EmEditor 資料夾的 **Dictionaries** 子資料夾中。舊安裝程式版通常為 `%LOCALAPPDATA%\Programs\EmEditor\Dictionaries`。
- **Store 版和 MSIX 版**：安裝資料夾受 Windows 保護，因此請使用您自己的資料夾：
  1. 建立一個資料夾（例如 `C:\Dictionaries`），並將檔案複製到其中。
  2. 在 **工具** 功能表中選擇 **自訂**，然後選擇 **編輯** 頁面。
  3. 在 **拼字檢查字典資料夾** 文字方塊中指定該資料夾，然後按一下 **OK**。

其他版本也可以使用您自己的資料夾。此時，EmEditor 只會使用該資料夾中的字典。如果還需要隨附的美式英文字典，請將其檔案也複製到該資料夾中。若要恢復使用隨附的字典，請清空該文字方塊。請參閱 [**編輯** 頁面](../../dlg/customize/edit/index)。

## 執行方法

- 預設功能表: **編輯** \> **拼字檢查** \> **字典** \> **(字典)**
- [全部命令](../tools/all_commands): **編輯** \> **拼字檢查** \> **字典** \> **(字典)**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
From EEID_SELECT_DICTIONARY through EEID_SELECT_DICTIONARY + 255 (from 22016 through 22016 + 255)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22016 + i);  // i 是一個從 0 到 255 的整數
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22016 + i  ' i 是一個從 0 到 255 的整數
```
