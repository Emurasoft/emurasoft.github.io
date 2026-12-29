# Collapse 方法 (Selection 物件)

折疊所選的部分到活動點。

### \[JavaScript\]

```javascript
document.selection.Collapse();
```

### \[VBScript\]

```vbscript
document.selection.Collapse
```

## 範例

### \[JavaScript\]

以下範例會選取並讀取單字，然後取消選取。

```javascript
document.selection.SelectWord();
str = document.selection.Text;
document.selection.Collapse();
```

## 版本

支援 EmEditor 4.00 或之後的版本。
