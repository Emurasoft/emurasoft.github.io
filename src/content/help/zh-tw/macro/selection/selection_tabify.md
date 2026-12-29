# Tabify 方法 (Selection 物件)

把選定內容中的空白轉換為定位字元。

### \[JavaScript\]

```javascript
document.selection.Tabify();
```

### \[VBScript\]

```vbscript
document.selection.Tabify
```

## 範例

### \[JavaScript\]

以下範例會將整個文件的空格變更為 Tab。

```javascript
document.selection.SelectAll();
document.selection.Tabify();
```

## 版本

支援 EmEditor 4.00 或之後的版本。
