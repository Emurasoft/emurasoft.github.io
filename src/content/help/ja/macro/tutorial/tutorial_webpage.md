# Web ページの内容を取得する (チュートリアル) {{win}}

V8 のマクロでは、EmEditor の [Webブラウザー](../../cmd/view/view_web)でページを開き、その内容を取得できます。

- [`WebBar.Open`](../web_bar/open) は、ページを開きます。
- ページが読み込まれると、EmEditor はマクロの `onLoad` 関数を 1 回呼び出します。
- `web` は、ページのウィンドウを表します。たとえば、`web.document` は EmEditor の文書ではなく、ページのドキュメントです。

次のマクロは、ページのタイトルとすべてのリンクを新しい文書に出力します。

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
	alert( "このマクロをもう一度実行してください。" );
}
```

マクロを開始する前に、Webブラウザーが表示されている必要があります。表示されていない場合、このマクロは Webブラウザーを表示し、もう一度実行するように求めます。

ほかの Web サイトの文章を利用する場合は、著作権などの権利を尊重してください。
