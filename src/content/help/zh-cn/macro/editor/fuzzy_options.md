# FuzzyOptions 属性 (Editor 对象)

检索 [`FuzzyOptions` 对象](../fuzzy_options/index)。

### \[JavaScript\]

```javascript
fo = editor.FuzzyOptions;
```

### \[VBScript\]

```vbscript
Set fo = editor.FuzzyOptions
```

## 示例

### \[JavaScript\]

下面的示例更改 EmEditor 的模糊匹配选项，只允许 1 个字符不同，然后查找 "aple"。

```javascript
fz = editor.FuzzyOptions;
fz.MaxEditDistance = 1;
fz.Save();
document.selection.StartOfDocument();
document.selection.Find( "aple", eeFindNext, eeExFindFuzzy );
```

## 版本

支持 EmEditor Professional Version 22.0 或之后的版本。
