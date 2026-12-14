# 上一個命令

## 摘要

切換到上一個文件。

## 說明

切換到上一個打開的 EmEditor 文檔。這個命令的行為取決于 [**「點擊 \[下一個文檔\] 命令時切換到上次使用的文檔視窗」** 核取方塊](../../dlg/customize/window/index) 是否被勾選。如果該核取方塊被勾選，那么使用這個命令會切換到上次最早使用的文檔。如果沒有被勾選，使用這個命令會切換到上一個顯示在索引標籤欄上的文檔。

## 運行方法

- 預設功能表: **視窗** \> **上一個文件**
- [全部命令](../tools/all_commands): **視窗** \> **文件導覽** \> **上一文件**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: CTRL+SHIFT+TAB
- 預設捷徑 (Mac): ⌃⇧⇥

## 外掛程式命令 ID

- EEID\_PREV\_WINDOW (4246)

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4246);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4246
```
