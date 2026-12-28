# Web からデータを取得する (チュートリアル) {{win}}

V8 のマクロでは、`fetch` を使用して Web サービスからデータを取得できます。次のマクロは、GitHub のサービスが返す文字列を挿入します。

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

`fetch` は、応答を待ちません。[`shell.KeepRunning`](../shell/keep_running) を設定しないと、データが届く前にマクロが終了します。要求を送信する前にこのプロパティを true に設定し、処理が終わったら false に設定します。

JSON データの場合は、`await response.text()` の代わりに `await response.json()` を使用します。

## 注意

- コンピューターで AI 機能がオフにされている場合、または ChatAI プラグインがインストールされていない場合、`fetch` を含むマクロは実行されません。
- Web サービスが、ほかのサイトからの要求 (CORS) を許可している必要があります。許可していない場合、`fetch` はエラーになります。
- マクロにパスワードや API キーを書かないでください。[`shell.GetEnv`](../shell/get_env) を使用して、環境変数から取得してください。
