# 非定位點化命令

## 摘要

將 Tab 字元轉換為空白字元。

## 說明

把選取的行中所有的 Tab 字元轉換為等量的空格字元。一個 Tab 所設定的空白字元數可以在 [**Tab/縮排** 對話方塊](../../dlg/properties/general/indent/index) 中設定。

如果沒有選取範圍，EmEditor 會詢問是否要選取整個文件。

## 執行方法

- 預設功能表: **轉換** \> **非定位點化**
- [全部命令](../tools/all_commands): **轉換** \> **非定位點化**
- 工具列: 無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_UNTABIFY (4357)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.Untabify();
```

### \[VBScript\]

```vbscript
document.selection.Untabify
```
