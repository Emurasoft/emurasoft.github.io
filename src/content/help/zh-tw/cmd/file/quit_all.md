# 全部關閉不儲存命令

## 摘要

不儲存並且關閉所有開啟的檔案。

## 說明

這個命令不儲存就關閉所有開啟的視窗。該操作將放棄所有更改。由 [**儲存預設工作區** 命令](save_workspace) 儲存的預設工作區也會被清除。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **檔案** \> **關閉** \> **全部關閉不儲存**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_QUIT_ALL (4363)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4363);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4363
```
