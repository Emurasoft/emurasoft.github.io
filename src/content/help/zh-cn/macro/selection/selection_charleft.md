# CharLeft 方法 (Selection 对象)

把光标向左移动指定的字符数。

### \[JavaScript\]

```javascript
document.selection.CharLeft( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.CharLeft [ bExtend [, nCount ] ]
```

## 参数

`bExtend`

可选项。指定是否折叠被移动的文本。默认的值为 false，并且所移动的文本被折叠。

`nCount`

可选项。指定向左移动的字符数。默认值是 1。如果指定的是负数，该方法与 [**CharRight** 方法](selection_charright) 的行为相同。如果指定的是 0，会向左移动 1 个字符。

## 示例

### \[JavaScript\]

下面的示例将光标向左移动三个字符。

```javascript
document.selection.EndOfLine();
document.selection.CharLeft( false, 3 );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
