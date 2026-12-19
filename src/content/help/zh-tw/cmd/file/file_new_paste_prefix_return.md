# 新增檔案，貼為引文並包含換行字元命令

## 摘要

建立一個新的檔案並插入剪貼簿內容，在每行開頭加上引用字元，並在自動換行處插入換行字元。

## 說明

這個命令等同於 [**新文字檔** 命令](file_new) 加 [**貼為引文並包含換行字元** 命令](../edit/paste_prefix_return)。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **檔案** \> **新增** \> **新增檔案，貼為引文並包含換行字元**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_NEW_PASTE_PREFIX_RETURN (4272)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4272);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4272
```
