# 擷取所有行 (篩選工具列) 命令

## 摘要

擷取所有篩選出來的行到一個新文件中。

## 說明

將所有篩選出來的行抽出到一個新文檔中。

此命令也可在快速檢視模式下使用。如果篩選仍在運行，EmEditor 會等待篩選完成。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **搜尋** \> **篩選工具列** \> **擷取所有行**
- 工具列: ![抽出所有行](../../images/extract_all.webp) (篩選工具列) \> **抽出所有行**
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令ID

```
EEID_FILTERBAR_EXTRACT (3928)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3928);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3928
```
