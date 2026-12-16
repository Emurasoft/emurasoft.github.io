# Unicode 正規化形式 KC (相容性組合) 命令

## 摘要

將 Unicode 正規化形式 KC (相容性組合) 應用於所選字串。

## 說明

將在「 [Unicode 標準第 15 號附件 Unicode Normalization Forms](https://unicode.org/reports/tr15/)」中定義的 Unicode 正規化表單 KC (相容性組合) 應用於所選字串。

如果沒有選取範圍，EmEditor 會詢問是否要選取整個文件。

## 運行方法

- 預設功能表: **轉換** \> **編碼/解碼** \> **Unicode 正規化表單 KC (相容性組合)**
- [全部命令](../tools/all_commands): **轉換** \> **編碼/解碼** \> **Unicode 正規化表單 KC (相容性組合)**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令 ID

```
EEID_UNICODE_NORM_FKC (4055)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4055);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4055
```
