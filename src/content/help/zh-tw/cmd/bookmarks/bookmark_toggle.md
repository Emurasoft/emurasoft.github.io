# 設置或清除書籤命令

## 摘要

為目前的行設置書籤，或清除目前的行的書籤。

## 說明

如果目前的行沒有書籤，就在目前的行設置書籤；如果已設置書籤，就重設該書籤。

如果已選取文字，這個命令會分別切換每個選取行的書籤，包括多重選取中的所有選取範圍，以及選取的儲存格所在的行。被篩選隱藏的行不會變更。

## 運行方法

- 預設功能表: **書籤** \> **開關書籤**
- [全部命令](../tools/all_commands): **書籤** \> **開關書籤**
- 工具列: ![設置或清除書籤](../../images/bookmarktoggle.webp)
- 狀態列: 無
- 預設捷徑: CTRL+F2 或 Ctrl+K, K
- 預設捷徑 (Mac): ⌘F2

## 外掛程式命令ID

```
EEID_BOOKMARK_TOGGLE (4320)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4320);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4320
```
