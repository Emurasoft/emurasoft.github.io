# 通過啟用順序排列命令

## 摘要

通過啟用順序排列索引標籤。

## 說明

按激活順序排列標籤頁 (最近激活的文檔出現在最左邊)。如果勾選了 [**自動排列** 命令](auto_sort)，每當一個檔案被打開或一個文檔被激活時，標籤頁就會按這個命令自動排列。如果 [**自動排列** 命令](auto_sort) 沒有被勾選的話，這個命令只會執行一次。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **檢視** \> **索引標籤排列方式** \> **使用中**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_SORT_ZORDER (4401)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4401);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4401
```
