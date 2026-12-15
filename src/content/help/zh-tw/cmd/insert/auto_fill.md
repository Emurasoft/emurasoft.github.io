# 自動填滿/自動重複命令

## 摘要

將一序列或模式延續到相鄰的儲存格，行，或字元中。

## 說明

將一數列或模式延續到相鄰的儲存格、行或字元中。執行此命令之前，請先選取要延續的儲存格 (在 CSV 模式下) 或文字；否則此命令會停用。執行此命令時會顯示 [**自動填滿/自動重複** 對話方塊](../../dlg/auto_fill/index)，您可以在其中指定填滿的方式。

## 運行方法

- 預設功能表: **插入** \> **自動填滿/自動重複**
- [全部命令](../tools/all_commands): **插入** \> **自動填滿/自動重複**
- 工具列: ![自動填滿/自動重複](../../images/auto_fill.webp)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令 ID

```
EEID_AUTO_FILL (3992)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3992);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3992
```
