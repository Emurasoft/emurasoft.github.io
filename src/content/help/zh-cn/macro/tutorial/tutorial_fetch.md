# 从网络获取数据 (教程) {{win}}

V8 宏可以使用 `fetch` 从 Web 服务获取数据。下面的宏插入 GitHub 的一项服务返回的文本：

```javascript
#language = "V8"
async function main() {
	try {
		const response = await fetch( "https://api.github.com/zen" );
		if( !response.ok ) {
			throw new Error( "HTTP " + response.status );
		}
		const text = await response.text();
		document.selection.Text = text;
	}
	catch( e ) {
		alert( e.message );
	}
	shell.KeepRunning = false;
}

shell.KeepRunning = true;
main();
```

`fetch` 不会等待响应。如果不使用 [`shell.KeepRunning`](../shell/keep_running)，宏会在数据到达之前结束。请在发送请求之前将该属性设置为 true，并在处理完成后将其设置为 false。

对于 JSON 数据，请使用 `await response.json()`，而不是 `await response.text()`。

## 注意

- 如果这台计算机上的 AI 功能已关闭，或者未安装 ChatAI 插件，EmEditor 不会运行包含 `fetch` 的宏。
- Web 服务必须允许来自其他网站的请求 (CORS)。如果不允许，`fetch` 会报告错误。
- 请不要在宏中写入密码或 API 密钥。请使用 [`shell.GetEnv`](../shell/get_env) 从环境变量中读取。
