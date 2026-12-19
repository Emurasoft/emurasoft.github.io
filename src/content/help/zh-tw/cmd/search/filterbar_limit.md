# 阻止對多行進行修改 (篩選工具列) 命令

## 摘要

切換「篩選」工具列上的「阻止對多行進行修改」按鈕。

## 說明

切換「篩選」工具列上的「阻止對多行進行修改」按鈕。

此命令只有在顯示篩選工具列時才能使用。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **搜尋** \> **篩選工具列** \> **阻止對多行進行修改**
- 工具列: ![阻止對多行進行修改](../../images/blockmultilinechanges.webp) (篩選工具列)
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_FILTERBAR_LIMIT (3915)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3915);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3915
```
