# SelectAll 方法 (Selection 对象)

选择整个文档。

### \[JavaScript\]

```javascript
document.selection.SelectAll();
```

### \[VBScript\]

```vbscript
document.selection.SelectAll
```

## 示例

### \[JavaScript\]

下面的示例显示文档中的字符数，不包括换行符。

```javascript
document.selection.SelectAll();
str = document.selection.Text.replace( /[\r\n]/g, "" );
document.selection.Collapse();
alert( str.length );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
