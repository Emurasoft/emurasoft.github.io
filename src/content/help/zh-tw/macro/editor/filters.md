# filters 屬性 (Editor 物件)

檢索 [Filters 集合](../filters/index)。

### \[JavaScript\]

```javascript
f = editor.filters;
```

### \[VBScript\]

```vbscript
Set f = editor.filters
```

## 範例

### \[JavaScript\]

以下範例會一次取代兩個字串。

```javascript
fs = editor.filters;
fs.AddReplace( "apple", "orange", eeFindReplaceCase );
fs.AddReplace( "banana", "lemon", eeFindReplaceCase );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 版本

支援 EmEditor Professional 19.9 或之後的版本。
