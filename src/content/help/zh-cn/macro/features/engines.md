# JScript 和 V8 (功能) {{win}}

EmEditor for Windows 可以使用两种引擎之一运行 JavaScript 宏：默认的 JScript，或 V8。EmEditor for Mac 使用自己的 JavaScript 引擎，不能运行指定了 `#language = "V8"` 的宏。请参阅[Mac 上的宏](../../howto/mac/mac_macros)。

## 使用哪种引擎

| | JScript | V8 |
| --- | --- | --- |
| 语言 | Internet Explorer 8 的 JavaScript (JScript 5.8) | 现代网页浏览器的 JavaScript |
| `let`、`const`、`=>`、模板字面量、`class`、`async` | 不支持 | 支持 |
| `map`、`filter`、`trim`、`Promise` | 不支持 | 支持 |
| 用于 Windows 对象（例如 `Scripting.FileSystemObject`）的 `ActiveXObject` | 支持 | 不支持 |
| `fetch` | 不支持 | 支持 |
| [以异步方式](../directive/async)运行 | 支持 | 不支持 |
| 大写和小写 | EmEditor 的名称大小写有误时，通常也能接受，例如 `redraw` | 必须准确地写成 `Redraw` |
| 所需组件 | 无 | Microsoft Edge WebView2 |

- 如果宏要通过 `ActiveXObject` 使用文件或其他 Windows 对象，请使用 JScript。
- 其他情况请使用 V8，尤其是从网页或 AI 复制现代 JavaScript 代码时。

如果 WebView2 不可用，EmEditor 会使用 JScript 运行宏。

## 选择引擎

在宏的第一行写上引擎：

```javascript
#language = "V8"
```

或者

```javascript
#language = "JScript"
```

如果宏中没有这一行，则使用哪种引擎取决于 **自定义宏** 的 [**选项** 页面](../../dlg/macro_customize/options/index)上的 **使用 V8 作为 JavaScript 引擎**。如果要把宏提供给他人，请务必写上这一行，因为对方的设置可能不同。

## V8 的注意事项

- **EmEditor 的名称。** [`Window` 对象](../window/index)的名称（例如 `status`、`Top`、`Width`、`document` 或 `editor`）也可以用作键（例如 `{ status: 1 }`），或用作宏自己的变量名和函数名。在声明了这种变量的函数或代码块中，该名称表示您声明的变量，而不是 EmEditor 的对应名称。
- **26.5.3 及更早版本中的名称。** 在这些版本中，V8 宏不能将上述名称用作不带引号的键或变量名，而且反引号之间的普通文本也会被更改：`` `the document` `` 会变成 `` `the __ee.document` ``。如果宏还需要在这些版本中运行，请写成 `{ "status": 1 }`，为变量使用其他名称，并将此类文本放在引号中。
- **语法错误。** EmEditor 会显示一条消息，说明原因和行号。在 26.5.3 及更早的版本中，或者 WebView2 的版本非常旧时，宏会直接结束，而不显示消息。
- **集合。** `for...of` 不能用于 EmEditor 的集合，例如 `editor.Documents`。请使用 `Count` 和 `Item`，或 `Enumerator` 对象。
- **异步代码。** 执行完最后一行后，宏就会结束，不会等待 `await` 或 `setTimeout`。要让宏等待，请将 [`KeepRunning` 属性](../shell/keep_running)设置为 `true`。

## 另请参阅

- [\#language 指令 (脚本指令)](../directive/language)
- [从网络获取数据 (教程)](../tutorial/tutorial_fetch)
- [Windows Script Host (功能)](windows_scripting_host)
- [将 VBScript 宏改写为 JavaScript (教程)](../tutorial/tutorial_vbscript)
