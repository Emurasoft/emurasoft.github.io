# confirm 方法 (Window 对象)

在一个简单的对话框中显示一条消息以及 **确定** 和 **取消** 按钮。

### \[JavaScript\]

```javascript
bAnswer = confirm( strQuestion[, strMessage2] );
```

### \[VBScript\]

```vbscript
bAnswer = confirm( strQuestion[, strMessage2] )
```

## 参数

`strQuestion`

指定要显示的消息。

`strMessage2`

可选项。指定要在第一条消息下方显示的额外的消息。

## 返回值

如果选择 **确定** 按钮，则返回 true；如果选择 **取消** 按钮，则返回 false。

## 备注

该对话框中有一个 **停止宏** 复选框。如果用户勾选它，宏将停止。

## 示例

### \[JavaScript\]

下面的示例在清空文档之前进行确认。

```javascript
if( confirm( "Delete all the text?" ) ) {
	document.selection.SelectAll();
	document.selection.Delete();
}
```

## 版本

支持 EmEditor 4.00 或之后的版本。`strMessage2` 参数是在版本 20.2 中添加的。
