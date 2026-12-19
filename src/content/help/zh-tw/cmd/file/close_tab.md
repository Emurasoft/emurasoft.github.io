# 關閉索引標籤命令

## 摘要

關閉選取的索引標籤。

## 說明

這個命令會關閉選取的標籤。

如果在功能表中選取此命令時按住 Shift 鍵，將與 [**全部關閉** 命令](exit_all) 一樣關閉所有文件。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(所有文件)」。

## 執行方法

- 預設功能表: 無
- [所有命令](../tools/all_commands): **檔案** \> **關閉** \> **關閉索引標籤**
- 工具列: 無
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令ID

```
EEID_CLOSE_TAB (23246)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23246);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23246
```
