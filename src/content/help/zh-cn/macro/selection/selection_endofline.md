# EndOfLine 方法 (Selection 对象)

把光标移到当前行的尾端。

### \[JavaScript\]

```javascript
document.selection.EndOfLine( [ bExtend [, nFlags ] ] );
```

### \[VBScript\]

```vbscript
document.selection.EndOfLine [ bExtend [, nFlags ] ]
```

## 参数

`bExtend`

可选项。指定是否折叠被移动的文本。默认的值为 false，并且所移动的文本被折叠。

`nFlags`

可选项。指定一个下列值的组合:

|     |     |
| --- | --- |
| eeLineView | 指定显示行。 |
| eeLineLogical | 指定逻辑行。 |

## 示例

### \[JavaScript\]

下面的示例在当前行的末尾添加逗号。

```javascript
document.selection.EndOfLine( false, eeLineLogical );
document.selection.Text = ",";
```

## 版本

支持 EmEditor 4.00 或之后的版本。
