# Paste 方法 (Selection 对象)

在光标处插入剪贴板内容。

### \[JavaScript\]

```javascript
document.selection.Paste( [ nFlags ] );
```

### \[VBScript\]

```vbscript
document.selection.Paste [ nFlags ]
```

## 参数

`nFlags`

可选项。指定一个下列值的组合:

|     |     |
| --- | --- |
| eeCopyUnicode | 粘贴为 Unicode（默认）。 |
| eeCopyQuotes | 粘贴为引用文本。 |
| eeCopyNL | 用新行粘贴。 |
| eeCopySystemDefault | 粘贴为 [系统默认编码](../../glossary/systemdefaultencoding)。不能与其他值组合。 |

## 示例

### \[JavaScript\]

下面的示例将文本粘贴到文档末尾。

```javascript
document.selection.EndOfDocument();
document.selection.Paste();
```

## 版本

支持 EmEditor 4.00 或之后的版本。
