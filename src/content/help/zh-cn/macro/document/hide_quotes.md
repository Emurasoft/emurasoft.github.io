# HideQuotes 属性 (Document 对象)

检索或设置一个标志，该标志指示在 CSV 单元格选择模式下是否启用了“隐藏引号”视图。

### \[JavaScript\]

```javascript
b = document.HideQuotes;
document.HideQuotes = b;
```

### \[VBScript\]

```vbscript
b = document.HideQuotes
document.HideQuotes = b
```

## 示例

### \[JavaScript\]

```javascript
if( document.HideQuotes )  alert( "Hide Quotes Temporarily enabled." );
else  alert( "Hide Quotes Temporarily disabled." );
```

### \[VBScript\]

```vbscript
If document.HideQuotes Then
alert( "Hide Quotes Temporarily enabled." )
Else
alert( "Hide Quotes Temporarily disabled." )
End If
```

## 版本

支持 EmEditor 20.7 或之后的版本。
