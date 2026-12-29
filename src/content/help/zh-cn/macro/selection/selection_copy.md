# Copy 方法 (Selection 对象)

复制选定内容到剪贴板上。

### \[JavaScript\]

```javascript
document.selection.Copy( [ nFlags ] );
```

### \[VBScript\]

```vbscript
document.selection.Copy [ nFlags ]
```

## 参数

`nFlags`

可选项。指定下列值之一:

|     |     |
| --- | --- |
| eeCopyUnicode | 复制为 Unicode（默认）。 |
| eeCopyQuotes | 复制为引用文本。 |

## 示例

### \[JavaScript\]

下面的示例将整个文档复制到剪贴板。

```javascript
document.selection.SelectAll();
document.selection.Copy();
document.selection.Collapse();
```

## 版本

支持 EmEditor 4.00 或之后的版本。
