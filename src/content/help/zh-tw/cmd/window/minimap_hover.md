# 停留時顯示迷你地圖命令

## 摘要

當滑鼠停留在垂直捲軸上時顯示迷你地圖。

## 說明

切換當滑鼠停留在垂直捲軸上時是否顯示迷你地圖。當迷你地圖一直顯示時，此命令會停用。此命令只能在 Professional 版本中使用，並且只有在組態屬性對話方塊的 [**捲動** 頁面](../../dlg/properties/scroll/index)上勾選了 **在垂直捲軸上顯示標記** 核取方塊時才能使用。此設定會儲存到目前的組態中。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **視窗**
\> **捲動**
\> **停留時顯示迷你地圖**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令 ID

```
EEID_MINIMAP_HOVER (4044)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4044);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4044
```
