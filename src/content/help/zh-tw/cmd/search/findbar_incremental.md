# 漸進式搜尋 (搜尋工具列) 命令

## 摘要

切換搜尋工具列上的[漸進式搜尋]按鈕的狀態。

## 說明

切換搜尋工具列上「漸進式搜尋」按鈕的狀態。當按下「漸進式搜尋」後，EmEditor 將在使用者輸入尋找字串的同時搜尋並醒目提示文件中的符合結果。

此命令只有在顯示搜尋工具列時才能使用。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **搜尋**
\> **搜尋工具列** \> **漸進式搜尋**
- 工具列: ![漸進式搜尋](../../images/find_incremental.webp) (搜尋工具列)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_FINDBAR_INCREMENTAL (4571)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4571);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4571
```
