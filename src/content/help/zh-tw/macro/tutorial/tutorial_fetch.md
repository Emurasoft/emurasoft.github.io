# 從網路取得資料 (教學) {{win}}

V8 巨集可以使用 `fetch` 從 Web 服務取得資料。此巨集會插入 GitHub 的某個服務所傳回的文字：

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

`fetch` 不會等待回應。如果沒有 [`shell.KeepRunning`](../shell/keep_running)，巨集會在資料到達之前結束。請在提出要求之前將此屬性設定為 true，並在工作完成後設定為 false。

如果是 JSON 資料，請使用 `await response.json()` 來代替 `await response.text()`。

## 注意

- 如果電腦上的 AI 功能已關閉，或沒有安裝 ChatAI 外掛程式，EmEditor 就不會執行包含 `fetch` 的巨集。
- Web 服務必須允許來自其他網站的要求 (CORS)。如果不允許，`fetch` 會回報錯誤。
- 請不要在巨集中寫入密碼或 API 金鑰。請使用 [`shell.GetEnv`](../shell/get_env) 從環境變數讀取。
