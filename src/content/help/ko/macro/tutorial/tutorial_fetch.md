# 웹에서 데이터 가져오기 (튜토리얼) {{win}}

V8 매크로는 `fetch`를 사용하여 웹 서비스에서 데이터를 가져올 수 있습니다. 다음 매크로는 GitHub의 서비스가 반환하는 텍스트를 삽입합니다.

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

`fetch`는 응답을 기다리지 않습니다. [`shell.KeepRunning`](../shell/keep_running)이 없으면 데이터가 도착하기 전에 매크로가 종료됩니다. 요청하기 전에 이 속성을 true로 설정하고, 작업이 끝나면 false로 설정하십시오.

JSON 데이터를 받으려면 `await response.text()` 대신 `await response.json()`을 사용합니다.

## 참고

- 컴퓨터에서 AI 기능이 꺼져 있거나 ChatAI 플러그 인이 설치되어 있지 않으면 EmEditor는 `fetch`가 포함된 매크로를 실행하지 않습니다.
- 웹 서비스가 다른 사이트의 요청(CORS)을 허용해야 합니다. 허용하지 않으면 `fetch`가 오류를 보고합니다.
- 매크로에 암호나 API 키를 쓰지 마십시오. [`shell.GetEnv`](../shell/get_env)를 사용하여 환경 변수에서 읽으십시오.
