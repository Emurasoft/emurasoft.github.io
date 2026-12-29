# SelectLine 方法 (Selection 对象)

在光标处选择一行。

### \[JavaScript\]

```javascript
document.selection.SelectLine();
```

### \[VBScript\]

```vbscript
document.selection.SelectLine
```

## 示例

### \[JavaScript\]

下面的示例将当前行转换为小写。

```javascript
document.selection.SelectLine();
document.selection.ChangeCase( eeCaseLowerCase );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
