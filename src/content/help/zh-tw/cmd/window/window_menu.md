# 文件清單命令

## 摘要

切換到指定的文件 (多個項目)。

## 說明

切換到指定的 EmEditor 文件。如果指定的文件被最小化了，這個命令會還原指定文件的正常大小。這個命令由多個功能表項目組成。

## 執行方法

- 預設功能表: **視窗** \> (**文件名稱**)
- [全部命令](../tools/all_commands): **視窗**
\> (**文件名稱**)
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令 ID

```
From EEID_WINDOW_MENU through EEID_WINDOW_MENU + 255 (from 5376 through 5376 + 255)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(5376 + i);  // i 是一個從 0 到 255 的整數
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 5376 + i   ' i 是一個從 0 到 255 的整數
```
