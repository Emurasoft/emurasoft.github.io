# selection 属性 (Document 对象)

检索 [Selection 对象](../selection/index)。

### \[JavaScript\]

```javascript
sel = document.selection;
```

### \[VBScript\]

```vbscript
Set sel = document.selection
```

## 示例

### \[JavaScript\]

下面的示例选择当前行，并显示其文本。

```javascript
sel = document.selection;
sel.SelectLine();
alert( sel.Text );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
