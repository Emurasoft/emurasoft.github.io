# StartOfLine 方法 (Selection 对象)

把光标移动到行首。

### \[JavaScript\]

```javascript
document.selection.StartOfLine( [ bExtend [, nFlags ] ]
);
```

### \[VBScript\]

```vbscript
document.selection.StartOfLine [ bExtend [, nFlags ] ]
```

## 参数

`bExtend`

可选项。指定是否折叠被移动的文本。默认的值为 false，并且所移动的文本被折叠。

`nFlags`

指定一个下列值的组合:

|     |     |
| --- | --- |
| eeLineView | 指定显示行。 |
| eeLineLogical | 指定逻辑行。 |
| eeLineHomeText | 移动到文本的开始位置，不算空格。 |

## 示例

### \[JavaScript\]

下面的示例在当前行的文本前面插入 "// "。

```javascript
document.selection.StartOfLine( false, eeLineLogical | eeLineHomeText );
document.selection.Text = "// ";
```

## 版本

支持 EmEditor 4.00 或之后的版本。
