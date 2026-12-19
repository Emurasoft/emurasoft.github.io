# 將通用字元名稱轉換為 Unicode 命令

## 摘要

將選取的文字從通用字元名稱解碼。

## 說明

把選取的文字從通用字元名稱解碼為相對應的 Unicode。

如果沒有選取範圍，EmEditor 會詢問是否要選取整個文件。

## 執行方法

- 預設功能表: **轉換** \> **編碼/解碼** \> **將通用字元名稱轉換為 Unicode**
- [全部命令](../tools/all_commands): **轉換** \> **編碼/解碼** \> **將通用字元名稱轉換為 Unicode**
- 工具列:
![通用字元名稱轉換為 Unicode](../../images/ucs2uni24x16.webp)
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_DECODE_UCN (4528)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4528);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4528
```
