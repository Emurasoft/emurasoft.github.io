# Untabify 方法 (Selection 物件)

把選定內容中的定位字元轉換為空白。

### \[JavaScript\]

```javascript
document.selection.Untabify();
```

### \[VBScript\]

```vbscript
document.selection.Untabify
```

## 範例

### \[JavaScript\]

以下範例會將整個文件的 Tab 變更為空格。

```javascript
document.selection.SelectAll();
document.selection.Untabify();
```

## 版本

支援 EmEditor 4.00 或之後的版本。
