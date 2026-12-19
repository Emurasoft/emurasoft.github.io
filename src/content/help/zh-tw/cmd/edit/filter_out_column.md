# 在欄中篩選除外命令

## 摘要

排除選取的文字或游標處的單字，篩選目前欄中的文件。

## 說明

篩選目前的欄中的文件而不使用選取的文字或游標處的單字。如果沒有選取文字且游標處沒有單字，則會使用目前儲存格的內容。只有在 CSV 模式中才可使用此命令。

如果在選取此命令時按住 Shift 鍵，將保留目前的篩選條件並新增條件。按住 Shift 鍵時，功能表中的命令名稱後會顯示「(新增條件)」。

## 執行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **進階** \> **在欄中篩選除外**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令 ID

```
EEID_FILTER_OUT_COLUMN (4012)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4012);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4012
```
