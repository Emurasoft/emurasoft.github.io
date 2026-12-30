# 垂直分割並固定位置命令

## 摘要

垂直分割目前的視窗到指定位置。

## 說明

這個命令會把目前的視窗分割成兩個垂直窗格，並立即在視窗中心固定分割位置。

## 執行方法

- 預設功能表: **視窗** \> **垂直分割**
- [全部命令](../tools/all_commands): **視窗** \> **分割** \> **垂直分割並固定位置**
- 工具列: ![垂直分割並固定位置](../../images/split_view_direct.webp)
- 狀態列: 無
- 預設快速鍵: 無

## 外掛程式命令 ID

```
EEID_WINDOW_SPLIT_VERT_FIX (4336)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4336);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4336
```
