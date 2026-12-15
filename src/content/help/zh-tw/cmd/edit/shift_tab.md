# 左移Tab鍵或減少行縮排命令

## 摘要

將游標向左移動一個Tab字元，或減少行縮排。

## 說明

將游標移動到上一個 Tab 停駐點。如果選取了文字，這個命令會減少選取行的行縮排，與 [**減少行縮排** 命令](../convert/unindent) 相同。在 CSV 文件的儲存格選擇模式中，這個命令會把游標移動到上一個儲存格。

## 運行方法

- 預設功能表: 無
- [全部命令](../tools/all_commands): **編輯** \> **水平移動游標** \> **移除Tab鍵/減少行縮排**
- 工具列: 無
- 狀態列: 無
- 預設鍵盤快速鍵: 無
- 預設鍵盤快速鍵 (Mac): ⇧⇥

## 外掛程式命令ID

```
EEID_SHIFT_TAB (4189)
```

## 巨集

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4189);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4189
```
