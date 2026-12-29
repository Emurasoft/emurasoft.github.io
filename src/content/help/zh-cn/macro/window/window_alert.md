# alert 方法 (Window 对象)

在一个简单的对话框中显示一条消息和 **确定** 按钮。

### \[JavaScript\]

```javascript
alert( strMessage[, strMessage2] );
```

### \[VBScript\]

```vbscript
alert strMessage[, strMessage2]
```

## 参数

`strMessage`

指定要显示的消息。

`strMessage2`

可选项。指定要在第一条消息下方显示的额外的消息。

## 备注

该对话框中有一个 **停止宏** 复选框。如果用户勾选它，宏将停止。

## 示例

### \[JavaScript\]

下面的示例显示行数。

```javascript
alert( document.GetLines() + " lines" );
```

## 版本

支持 EmEditor 4.00 或之后的版本。`strMessage2` 参数是在版本 20.2 中添加的。
