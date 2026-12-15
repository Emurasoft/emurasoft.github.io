# 自訂更新檢查程式命令

## 摘要

自訂更新檢查程式。

## 說明

打開 **自訂** 對話方塊的 [**更新** 頁面](../../dlg/customize/update/index)，您可以指定 EmEditor 檢查更新的頻率以及下載和儲存更新的位置。

EmEditor（MSI）的更新檢查程式將在 2027 年 3 月 31 日（UTC）之後停止服務。在此日期之後，此命令將無法使用。

此命令在 Microsoft Store 版本中無法使用。在可攜式版本中，或未安裝更新功能時，會顯示錯誤訊息。

## 運行方法

- 預設功能表: **說明** \> **自訂更新檢查程式**
- [全部命令](../tools/all_commands): **說明** >
**自訂更新檢查程式**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_CUSTOMIZE_UPDATE_CHECKER (4482)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4482);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4482
```
