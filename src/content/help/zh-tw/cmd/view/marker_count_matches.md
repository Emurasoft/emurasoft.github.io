# 計算標記相符項目命令

## 摘要

計算目前的文件中所有與標記相符的項目數。

## 說明

計算目前的文件中所有與標記相符的項目數。相符項目數會顯示在標記工具列上。如果未定義任何標記，或文件有 5,242,880 行以上，則無法使用此命令。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **檢視** \> **標記**
\> **計算相符項目**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_MARKER_COUNT_MATCHES (4042)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4042);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4042
```
