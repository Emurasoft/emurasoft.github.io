# FuzzyOptions 屬性 (Editor 物件)

檢索 [`FuzzyOptions` 物件](../fuzzy_options/index)。

### \[JavaScript\]

```javascript
fo = editor.FuzzyOptions;
```

### \[VBScript\]

```vbscript
Set fo = editor.FuzzyOptions
```

## 範例

### \[JavaScript\]

以下範例會變更 EmEditor 的模糊比對選項，只允許 1 個不同的字元，然後搜尋「aple」。

```javascript
fz = editor.FuzzyOptions;
fz.MaxEditDistance = 1;
fz.Save();
document.selection.StartOfDocument();
document.selection.Find( "aple", eeFindNext, eeExFindFuzzy );
```

## 版本

支援 EmEditor Professional Version 22.0 或之後的版本。
