# 儲存並關閉命令

## 摘要

儲存並關閉目前的檔案。

## 說明

把變更儲存為，並關閉目前的文檔。

如果在功能表中選取此命令時按住 Shift 鍵，將與 [**儲存並關閉全部** 命令](save_exit_all) 一樣儲存並關閉所有視窗中的文件。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(所有視窗)」。

## 運行方法

- 預設功能表: **檔案** \> **儲存並關閉**
- [全部命令](../tools/all_commands): **檔案** \> **關閉** \> **儲存並關閉**
- 工具列: ![儲存並關閉](../../images/filesaveexit.webp)
- 狀態列: 無
- 預設捷徑: CTRL+E
- 預設捷徑 (Mac): ⌃⌘W

## 外掛程式命令ID

```
EEID_FILE_SAVE_EXIT (4116)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4116);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4116
```
