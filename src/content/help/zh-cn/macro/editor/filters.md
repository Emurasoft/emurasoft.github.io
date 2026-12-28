# filters 属性 (Editor 对象)

检索 [Filters 集合](../filters/index)。

### \[JavaScript\]

```javascript
f = editor.filters;
```

### \[VBScript\]

```vbscript
Set f = editor.filters
```

## 示例

### \[JavaScript\]

下面的示例一次替换两个字符串。

```javascript
fs = editor.filters;
fs.AddReplace( "apple", "orange", eeFindReplaceCase );
fs.AddReplace( "banana", "lemon", eeFindReplaceCase );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 版本

支持 EmEditor Professional 19.9 或之后的版本。
