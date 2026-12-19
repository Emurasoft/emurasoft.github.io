# 還原預設工作區命令

## 摘要

還原一個已儲存的預設工作區狀態。

## 說明

這個命令會把目前所有在 EmEditor 中開啟的文件的完整的路徑名稱，游標位置，以及其他設定還原到用 [**儲存預設工作區** 命令](save_workspace) 儲存時的狀態。

如果在功能表中選取此命令時按住 Ctrl 鍵，已開啟的文件將保持開啟，並新增工作區中的文件。按住 Ctrl 鍵時，功能表中的命令名稱後會顯示「(保留已開啟的文件)」。

## 運行方法

- 預設功能表: **檔案** \> **工作區** \> **還原預設工作區**
- [全部命令](../tools/all_commands): **檔案** \> **工作區**
\> **還原預設工作區**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: ALT+0
- 預設捷徑 (Mac): ⌥⌘0

## 外掛程式命令ID

```
EEID_LOAD_WORKSPACE (4329)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4329);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4329
```
