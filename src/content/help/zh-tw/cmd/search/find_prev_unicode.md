# 尋找上一個警告/Unicode 字元命令

## 摘要

尋找上一個無法轉換為要儲存的編碼的警告或 Unicode 字元。

## 說明

通過選取字元，尋找上一個無法轉換為文件目前的編碼 (狀態列中顯示的編碼) 的警告字元或 Unicode 字元。警告字元是在組態屬性的 [**字元檢查** 頁面](../../dlg/properties/char_check/index)上指定的字元。如果不能被轉換的 Unicode 字元沒有醒目提示，這個命令會以組態屬性 [**顯示** 頁面](../../dlg/properties/display/index)上 **指定部分** 清單方塊中 **Unicode 字元** 所指定的顏色醒目提示這些字元。警告字元會以 **警告字元** 所指定的顏色醒目提示。

如果因為文件包含以所選編碼儲存時會遺失的字元而取消了儲存，EmEditor 會選取第一個這樣的字元，並醒目提示所選編碼無法儲存的字元。請使用 [**取消 Unicode 醒目提示** 命令](erase_unicode_hilite) 清除醒目提示。

## 運行方法

- 預設功能表: **搜尋**
\> **尋找上一個警告/Unicode 字元**
- [全部命令](../tools/all_commands): **搜尋** \> **Unicode** \> **尋找上一個警告/Unicode 字元**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: SHIFT+F9
- 預設捷徑 (Mac): ⇧F9

## 外掛程式命令ID

```
EEID_FIND_PREV_UNICODE (4376)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4376);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4376
```
