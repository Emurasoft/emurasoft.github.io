# confirm 方法 (Window 对象)

在一个简单的对话框内显示一条消息以及「OK」和「Cancel」按钮。

### \[JavaScript\]

```javascript
bAnswer = confirm( strQuestion, strMessage2 );
```

### \[VBScript\]

```vbscript
bAnswer = confirm( strQuestion, strMessage2 )
```

## 参数

`strQuestion`

指定要显示的消息。

`strMessage2`

可选项。指定要在第一条消息下方显示的额外的消息。

## 返回值

返回 true 如果选择「OK」按钮，或者返回 false 如果选择「Cancel」按钮。

## 备注

该对话框中有一个 **停止宏** 复选框。如果用户勾选它，宏将停止。

## 版本

支持 EmEditor 4.00 或之后的版本。
