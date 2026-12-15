# 進階開啟命令

## 摘要

用進階選項開啟現有檔案。

## 說明

這個命令會顯示 [**進階打開** 對話方塊](../../dlg/advanced_open/index)，讓你能在每個指定的位元組數處用換行分割檔案，並在打開多個檔案的同時對每個打開的文檔運行巨集。

## 運行方法

- 預設功能表: **檔案** \> **進階開啟**
- [全部命令](../tools/all_commands): **檔案** \> **開啟** \> **進階開啟**
- 工具列: ![進階開啟](../../images/advanced_open.webp)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_ADVANCED_OPEN (4051)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4051);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4051
```
