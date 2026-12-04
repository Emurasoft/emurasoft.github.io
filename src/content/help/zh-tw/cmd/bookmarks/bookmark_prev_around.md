# 目前文件中的上一個書籤 (循環)命令

## 摘要

轉到目前的文件上一個書籤處，如果找不到，就轉到目前的文件最後一個書籤處。

## 說明

轉到目前的文檔前一書籤處，如果找不到，就轉到目前的文檔最後一個書籤處。

## 運行方法

- 預設功能表: **書籤** \> **上一個書籤 (循環)**
- [全部命令](../tools/all_commands): **書籤** \> **上一個書籤 (循環)**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_BOOKMARK_PREV_AROUND (4000)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4000);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4000
```
