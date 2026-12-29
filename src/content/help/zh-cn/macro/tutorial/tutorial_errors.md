# 查找和处理错误 (教程)

## 如果宏因错误而停止

EmEditor 会显示一条消息，说明原因、行号和文件。点击 **编辑**，即可打开宏并转到该行。

| 消息 | 常见原因 |
| --- | --- |
| 对象不支持此属性或方法 | 名称不正确，或者宏使用了 JScript 中没有的较新的 JavaScript 方法。 |
| 语法错误，或 缺少 ';' | 缺少括号或引号，或者宏在没有 `#language = "V8"` 的情况下使用了 `let` 或 `=>`。 |
| Unexpected token、Unexpected end of input，或 missing ) after argument list (V8) | 缺少括号、大括号或引号，或者多了一个。 |
| ... 未定义，或 ... is not defined | 宏读取了没有值的变量。大写和小写被视为不同的字符。 |

在 26.5.3 及更早的版本中，语法有误的 V8 宏会直接结束，而不显示消息。请参阅[JScript 和 V8 (功能)](../features/engines)。

## 发生错误后继续运行

使用 `try` 和 `catch`，宏就不会停止：

```javascript
try {
	str = document.GetCell( 1, 1, eeCellIncludeNone );
	alert( str );
}
catch( e ) {
	alert( "错误：" + e.message );
}
```

在此示例中，如果文档不处于 CSV 模式，则会发生错误。

## 避免错误

在宏开始处理之前，先检查当前的状态：

```javascript
if( document.ReadOnly ) {
	alert( "此文档是只读的。" );
	Quit();
}
```

[`Quit` 方法](../window/quit)会结束宏。

## 查看宏的运行情况

将值写入输出栏：

```javascript
OutputBar.Visible = true;
OutputBar.writeln( "行数：" + document.GetLines() );
```

## 如果宏不结束

在 **宏** 菜单上选择 [**停止**](../../cmd/macros/macro_stop)。通常是因为循环永远不会结束。请确保循环会更改用来结束循环的值。
