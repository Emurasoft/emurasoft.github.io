# 取消樞紐命令

## 摘要

透過取消樞紐 CSV 資料將欄轉換為列。

## 說明

該命令會顯示 [**取消樞紐** 對話方塊](../../dlg/unpivot/index)，並通過壓平合併 CSV 數據將欄轉換為列。

## 運行方法

- 預設功能表: **CSV** \> **進階** \> **取消樞紐**
- [全部命令](../tools/all_commands): **CSV** \> **進階** \> **取消樞紐**
- 工具列: ![取消樞紐按鈕](../../images/unpivot.webp)
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

- EEID\_UNPIVOT (4083)

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4083);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4083
```
