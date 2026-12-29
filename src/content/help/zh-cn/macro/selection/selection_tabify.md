# Tabify 方法 (Selection 对象)

把选定内容中的空格转换为 tab。

### \[JavaScript\]

```javascript
document.selection.Tabify();
```

### \[VBScript\]

```vbscript
document.selection.Tabify
```

## 示例

### \[JavaScript\]

下面的示例将整个文档中的空格转换为制表符。

```javascript
document.selection.SelectAll();
document.selection.Tabify();
```

## 版本

支持 EmEditor 4.00 或之后的版本。
