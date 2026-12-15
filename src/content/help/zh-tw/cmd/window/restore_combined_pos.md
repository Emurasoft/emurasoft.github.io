# 還原索引標籤視窗位置命令

## 摘要

還原索引標籤視窗到先前儲存的位置。

## 說明

這個命令會還原標籤頁視窗至上次儲存的位置。移動標籤頁視窗或變更其大小後關閉標籤頁視窗時，或在 [**自訂** 對話方塊](../../dlg/customize/index)的 [**視窗** 頁面](../../dlg/customize/window/index)上勾選了 **還原索引標籤視窗位置** 核取方塊的狀態下停用索引標籤時，會自動儲存標籤頁視窗的位置。在儲存位置之前，此命令會停用。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **視窗** \> **還原** \> **還原索引標籤視窗位置**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令 ID

```
EEID_RESTORE_COMBINED_POS (4543)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4543);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4543
```
