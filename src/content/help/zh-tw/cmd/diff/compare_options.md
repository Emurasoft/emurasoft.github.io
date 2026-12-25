# 按選項進行比較命令

## 摘要

指定選項的情況下，比較最近檢視的兩個文件。

## 說明

開啟[比較檔案精靈](../../dlg/compare_wizard/index)，您可以在其中指定選項，並比較兩個最近檢視的文件。

處於快速檢視模式的文件在找到文件的所有行之後也可以進行比較。當文件處於快速檢視模式時，[**忽略註釋**](ignore_comment)、[**複製到另一窗格**](copy_to_other) 和 [**全部複製到另一窗格**](copy_all_to_other) 命令不可用。

## 執行方法

- 預設功能表: **比較** \> **按選項進行比較**
- [全部命令](../tools/all_commands): **比較** \> **按選項進行比較**
- 工具列:  無
- 狀態列: 無
- 預設捷徑: 無

## 外掛程式命令ID

```
EEID_COMPARE_OPTIONS (4493)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4493);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4493
```
