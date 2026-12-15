# 全部關閉不儲存 (僅目前的桌面) 命令

## 摘要

在目前的虛擬桌面上，不儲存並且關閉所有開啟的檔案。

## 說明

在目前的虛擬桌面上，不儲存並關閉所有打開的檔案。該操作將放棄所有更改。由 [**儲存預設工作區** 命令](save_workspace) 儲存的預設工作區也會被清除。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **檔案** \> **關閉** \> **全部關閉不儲存(僅目前的桌面)**
- 工具列: 無
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令ID

```
EEID_QUIT_DESKTOP (3936)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3936);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3936
```
