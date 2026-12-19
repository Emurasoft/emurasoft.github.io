# 將百分號編碼轉換為 Unicode (UTF-8)命令

## 摘要

用 UTF-8 編碼將選取的百分號編碼文字解碼為 Unicode。

## 說明

把選取的文字用UTF-8編碼從百分比編碼解碼為相對應的 Unicode 文字。

如果沒有選取範圍，EmEditor 會詢問是否要選取整個文件。

## 執行方法

- 預設功能表: **轉換** \> **編碼/解碼** \> **將百分號編碼轉為 Unicode (UTF-8)**
- [全部命令](../tools/all_commands): **轉換** \> **編碼/解碼** \> **將百分號編碼轉為 Unicode (UTF-8)**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_DECODE_PERCENT_UTF8 (3856)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3856);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3856
```
