# prompt 方法 (Window 对象)

显示一个对话框来输入字符串。

### \[JavaScript\]

```javascript
strAnswer = prompt( strMessage, strDefault[, flags] );
```

### \[VBScript\]

```vbscript
strAnswer = prompt( strMessage, strDefault[, flags] )
```

## 参数

`strMessage`

指定要显示的消息。

`strDefault`

指定一个默认字符串显示在该文本框中。

`flags`

可选。指定以下值之一。如果省略，则指定为 0。

|     |     |
| --- | --- |
| 0 | 显示单行文本框。 |
| eePromptMultiline | 显示多行文本框。 |

## 返回值

如果选择 **确定** 按钮，则返回用户在文本框中输入的字符串；如果选择 **取消** 按钮，则返回空字符串。

## 版本

支持 EmEditor 4.00 或之后的版本。`flags` 参数是在版本 20.3 中添加的。
