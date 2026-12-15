# 檢查更新命令

## 摘要

連結到 Emurasoft 伺服器以檢查 EmEditor 可用的更新版本。

## 說明

通過連接到 Emurasoft 的伺服器上來檢查可用的新版本的 EmEditor。要進行這項操作，必須有網際網路連線。在 EmEditor 完成更新檢查並偵測到可更新的新版本後，您會被詢問是否要開始更新。

EmEditor（MSI）的更新檢查程式將在 2027 年 3 月 31 日（UTC）之後停止服務。在此日期之後，此命令將無法使用。

此命令在 Microsoft Store 版本中無法使用。在可攜式版本中，或未安裝更新功能時，會顯示錯誤訊息。

## 運行方法

- 預設功能表: **說明** \> **檢查更新**
- [全部命令](../tools/all_commands): **說明** >
**檢查更新**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_CHECK_UPDATES (4481)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4481);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4481
```
