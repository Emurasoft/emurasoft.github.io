# 對指令碼進行拼字檢查命令

## 摘要

啟用或停用對指令碼的拼字檢查。

## 說明

為目前的組態開啟或關閉指令碼中的拼字檢查。錯誤拼字的字詞會以紅色下劃線顯示。只有在 [**進行拼字檢查** 命令](spell_toggle) 開啟時才可使用此命令。

## 運行方法

- 預設功能表: **編輯** \> **拼字檢查** \> **拼字檢查於** \> **指令碼**
- [全部命令](../tools/all_commands): **編輯** \> **拼字檢查** \> **拼字檢查於** \> **指令碼**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_SPELL_SCRIPT (4517)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4517);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4517
```
