# 版面配置命令

## 摘要

切換此版面配置。

## 說明

切換此版面配置（多個項目）。

## 執行方法

- 預設功能表: **檢視** \> **版面配置** \> （ **版面配置**）
- [全部命令](../tools/all_commands): **檢視** \> **版面配置** \> （ **版面配置**）
- 工具列: ![版面配置](../../images/full_screen.webp)
- 狀態列: 無
- 預設快速鍵: F11
- 預設快速鍵 (Mac): ⌃⌘L, F11

## 外掛程式命令ID

```
From EEID_LAYOUT1 through EEID_LAYOUT1 + 15 (from 22592 through 22592 + 15)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22592 + i);  // i 是一個從 0 到 15 的整數
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22592 + i  ' i 是一個從 0 到 15 的整數
```
