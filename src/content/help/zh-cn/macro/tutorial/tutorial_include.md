# 在多个宏中使用相同的代码 (教程)

如果多个宏使用相同的函数，请将这些函数写在一个文件中，然后包括该文件。

将以下文件保存为 `library.js`：

```javascript
function putQuotes( str ) {
	return "\"" + str + "\"";
}
```

将以下宏保存在同一个文件夹中：

```javascript
#include "library.js"
document.selection.Text = putQuotes( document.selection.Text );
```

[`#include` 指令](../directive/include)必须位于宏的开头。

你也可以包括来自互联网的 JavaScript 库。许多库需要 V8 引擎：

```javascript
#language = "V8"
#include "library.min.js"
```

使用 `import` 或需要 Node.js 的库无法运行。请只包括你信任的库。

要将宏及其文件发送给其他人，请参阅[与他人共享宏 (教程)](tutorial_share)。
