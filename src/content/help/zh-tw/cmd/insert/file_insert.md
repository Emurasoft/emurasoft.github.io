# 插入命令

## 摘要

在目前的游標位置插入一個指定檔案。

## 說明

這個命令會顯示 **插入** 對話方塊，讓您能選取一個您想要插入到目前的檔案的檔案。在選取一個檔案后，這個命令會讀取被選取的檔案并把它的內容插入到游標所在位置。

## 運行方法

- 預設功能表: **插入** \> **Insert** \> **插入**
- [全部命令](../tools/all_commands): **插入** \> **插入**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_FILE_INSERT (4108)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4108);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4108
```
