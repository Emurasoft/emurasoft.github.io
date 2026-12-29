# CharRight 方法 (Selection 对象)

把光标向右移动指定的字符数。

### \[JavaScript\]

```javascript
document.selection.CharRight( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.CharRight [ bExtend [, nCount ] ]
```

## 参数

`bExtend`

可选项。指定是否折叠被移动的文本。默认的值为 false，并且所移动的文本被折叠。

`nCount`

可选项。指定向右移动的字符数。默认值是 1。如果指定的是负数，该方法与 [**CharLeft** 方法](selection_charleft) 的行为相同。如果指定的是 0，会向右移动 1 个字符。

## 示例

### \[JavaScript\]

下面的示例选择接下来的五个字符。

```javascript
document.selection.CharRight( true, 5 );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
