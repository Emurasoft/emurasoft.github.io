# EndOfDocument 方法 (Selection 对象)

把光标移到文档末尾。

### \[JavaScript\]

```javascript
document.selection.EndOfDocument( [ bExtend ] );
```

### \[VBScript\]

```vbscript
document.selection.EndOfDocument [ bExtend ]
```

## 参数

`bExtend`

可选项。指定是否折叠被移动的文本。默认的值为 false，并且所移动的文本被折叠。

## 示例

### \[JavaScript\]

下面的示例在文档末尾添加一行。

```javascript
document.selection.EndOfDocument();
document.writeln( "The end" );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
