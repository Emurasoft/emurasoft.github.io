# 取消 Unicode 醒目提示命令

## 摘要

清除標示無法轉換為所選編碼之 Unicode 字元的醒目提示。

## 說明

清除由 [**尋找下一個警告/Unicode 字元** 命令](find_next_unicode)、[**尋找上一個警告/Unicode 字元** 命令](find_prev_unicode) 或已取消的儲存所檢查的編碼無法轉換的 Unicode 字元的醒目提示。這個命令不會變更用來儲存檔案的編碼，也不會清除警告字元的醒目提示。

## 運行方法

- 預設功能表: **搜尋** \> **取消 Unicode 醒目提示**
- [全部命令](../tools/all_commands): **搜尋** \> **Unicode** \> **取消 Unicode 醒目提示**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: ALT+F9
- 預設捷徑 (Mac): ⌥F9

## 外掛程式命令ID

```
EEID_ERASE_UNICODE_HILITE (4377)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4377);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4377
```
