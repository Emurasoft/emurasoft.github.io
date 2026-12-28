# Get Data from the Web (Tutorial) {{win}}

A V8 macro can get data from a web service with `fetch`. This macro inserts the text that a service of GitHub returns:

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

`fetch` does not wait for the answer. Without [`shell.KeepRunning`](../shell/keep_running), the macro would end before the data arrives. Set the property to true before the request, and to false when the work is done.

For JSON data, use `await response.json()` instead of `await response.text()`.

## Notes

- EmEditor does not run a macro that contains `fetch` if the AI features are turned off for the computer, or if the ChatAI plug-in is not installed.
- The web service must allow requests from other sites (CORS). If it does not, `fetch` reports an error.
- Do not write a password or an API key in a macro. Read it from an environment variable with [`shell.GetEnv`](../shell/get_env).
