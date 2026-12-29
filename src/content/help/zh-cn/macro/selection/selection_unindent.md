# UnIndent 方法 (Selection 对象)

按指定的缩进等级数从所选的文本中删除缩进。

### \[JavaScript\]

```javascript
document.selection.UnIndent( [ nCount ] );
```

### \[VBScript\]

```vbscript
document.selection.UnIndent [ nCount ]
```

## 参数

`nCount`

可选项。指定缩进等级数。默认值是 1。如果指定的是负数，该方法与 [**Indent** 方法](selection_indent) 的行为相同。如果指定值为 0，该方法的行为与指定值为 1 时的行为相同。

## 示例

### \[JavaScript\]

下面的示例将整个文档的缩进减少一级。

```javascript
document.selection.SelectAll();
document.selection.UnIndent();
```

## 版本

支持 EmEditor 4.00 或之后的版本。
