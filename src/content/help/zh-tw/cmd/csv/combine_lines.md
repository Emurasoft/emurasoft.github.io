# 合併行命令

## 摘要

合併 CSV 文件中垂直相鄰的重複儲存格。

## 說明

此命令會顯示 [**合併行** 對話方塊](../../dlg/combine_lines/index) 來合併 CSV 文件中垂直相鄰的重複儲存格。有行被隱藏時 (例如被篩選隱藏)，這個命令無法使用。

## 運行方法

- 預設功能表: **CSV** \> **進階** \> **合併行**
- [全部命令](../tools/all_commands): **CSV** \> **進階** \> **合併行**
- 工具列: ![欄/分隔符號工具列按鈕](../../images/columns_separators.webp) \+ **合併行**
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_COMBINE_LINES (4060)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4060);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4060
```
