# KeepRunning 属性 (Shell 对象)

检索或设置标志以在使用 V8 时继续运行宏。

### \[JavaScript\]

```javascript
b = shell.KeepRunning;
shell.KeepRunning = b;
```

### \[VBScript\]

```vbscript
b = shell.KeepRunning
shell.KeepRunning = b
```

## 备注

V8 宏通常在执行完最后一行后结束，即使 `fetch` 或 `setTimeout` 等异步函数尚未完成。请在调用此类函数之前将此属性设置为 true，并在处理完成后将其设置为 false。如果此属性一直为 true，宏就不会结束，直到你在 **宏** 菜单上选择 [**停止**](../../cmd/macros/macro_stop)。

此属性对 JScript 和 VBScript 宏无效。

## 示例

### \[JavaScript\]

下面的示例等待一秒钟，然后插入文本。

```javascript
#language = "V8"
shell.KeepRunning = true;
setTimeout( function() {
	document.write( "Hello!" );
	shell.KeepRunning = false;
}, 1000 );
```

## 版本

支持 EmEditor Professional Version 23.1 或之后的版本。
