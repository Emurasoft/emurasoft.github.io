# GoToBrace 方法 (Selection 对象)

把光标移动到相对应的括号处。

### \[JavaScript\]

```javascript
document.selection.GoToBrace( [ bExtend ] );
```

### \[VBScript\]

```vbscript
document.selection.GoToBrace [ bExtend ]
```

## 参数

`bExtend`

可选项。指定是否折叠被移动的文本。默认的值为 false，并且所移动的文本被折叠。

## 示例

### \[JavaScript\]

下面的示例选择从光标处的括号到与其匹配的括号之间的文本。

```javascript
document.selection.GoToBrace( true );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
