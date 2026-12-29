# LineDown 方法 (Selection 对象)

把光标下移指定的行数。

### \[JavaScript\]

```javascript
document.selection.LineDown( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.LineDown [ bExtend [, nCount ] ]
```

## 参数

`bExtend`

可选项。指定是否折叠被移动的文本。默认的值为 false，并且所移动的文本被折叠。

`nCount`

可选项。指定下移的行数。默认值是 1。如果指定的是负数，该方法与 [**LineUp** 方法](selection_lineup) 的行为相同。如果指定值为 0，该方法的行为与指定值为 1 时的行为相同。

## 示例

### \[JavaScript\]

下面的示例选择当前行和下一行。

```javascript
document.selection.StartOfLine( false, eeLineLogical );
document.selection.LineDown( true, 2 );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
