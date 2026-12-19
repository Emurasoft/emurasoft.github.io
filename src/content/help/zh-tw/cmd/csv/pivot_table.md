# 樞紐分析表命令

## 摘要

在 CSV 文件中建立樞紐分析表。

## 說明

該命令會顯示 [**樞紐分析表** 對話方塊](../../dlg/pivot_table/index)，並在 CSV 文件中建立樞紐分析表。有行被隱藏時 (例如被篩選隱藏)，這個命令無法使用。

## 執行方法

- 預設功能表: **CSV** \> **進階** \> **樞紐分析表**
- [全部命令](../tools/all_commands): **CSV** \> **進階** \> **樞紐分析表**
- 工具列: ![樞紐分析表](../../images/pivot_table.webp)
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_PIVOT_TABLE (4081)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4081);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4081
```
