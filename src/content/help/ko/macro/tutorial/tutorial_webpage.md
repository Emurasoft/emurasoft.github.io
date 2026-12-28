# 웹 페이지 읽기 (튜토리얼) {{win}}

V8 매크로는 EmEditor의 [웹 브라우저](../../cmd/view/view_web)에서 페이지를 열고 그 내용을 읽을 수 있습니다.

- [`WebBar.Open`](../web_bar/open)은 페이지를 엽니다.
- 페이지가 로드되면 EmEditor가 매크로의 `onLoad` 함수를 한 번 호출합니다.
- `web`은 페이지의 창입니다. 예를 들어 `web.document`는 EmEditor의 문서가 아니라 페이지의 문서입니다.

다음 매크로는 페이지의 제목과 모든 링크를 새 문서에 씁니다.

```javascript
#language = "V8"
function onLoad() {
	let str = web.document.title + "\r\n";
	for( const a of web.document.querySelectorAll( "a[href]" ) ) {
		str += a.textContent.trim() + "\t" + a.href + "\r\n";
	}
	editor.NewFile();
	document.write( str );
}

if( WebBar.Visible ) {
	WebBar.Open( "https://www.emeditor.com/" );
}
else {
	WebBar.Visible = true;
	alert( "이 매크로를 다시 실행하십시오." );
}
```

매크로를 시작하기 전에 웹 브라우저가 열려 있어야 합니다. 열려 있지 않으면 매크로가 웹 브라우저를 열고, 매크로를 다시 실행하라는 메시지를 표시합니다.

다른 웹 사이트의 텍스트를 사용할 때는 소유자의 권리를 존중하십시오.
