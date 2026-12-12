# 儲存工作區命令

## 摘要

儲存工作區到目前的工作區檔案中。

## 說明

這個命令會儲存目前在 EmEditor 中所有目前的打開的文檔的完整路徑名稱，游標位置以及其他設定到目前的的工作區檔案中。用 [**開啟工作區** 命令](workspace_open) 會還原通過這個命令所儲存的位置以及設定。

預設情況下，此命令儲存目前虛擬桌面上的文件。如果在功能表中選取此命令時按住 Shift 鍵，將儲存所有虛擬桌面上的文件。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(所有桌面)」。

## 運行方法

- 預設功能表: **檔案 \> 工作區** \> **儲存工作區**
- [全部命令](../tools/all_commands): **檔案** \> **工作區**
\> **儲存工作區**
- 工具列: 無
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令ID

```
EEID_WORKSPACE_SAVE_CURRENT (3926)
```

## 巨集

## \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3926);
```

## \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3926
```
