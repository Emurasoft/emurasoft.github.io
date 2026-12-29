# Quit 方法 (Window 对象)

终止执行宏。

### \[JavaScript\]

```javascript
Quit();
```

### \[VBScript\]

```vbscript
Quit
```

## 示例

### \[JavaScript\]

下面的示例在未选择任何内容时结束宏。

```javascript
if( document.selection.IsEmpty ) {
	Quit();
}
alert( document.selection.Text );
```

## 版本

支持 EmEditor 5.00 或之后的版本。
