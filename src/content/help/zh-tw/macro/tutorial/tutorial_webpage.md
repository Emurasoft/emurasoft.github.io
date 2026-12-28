# 讀取網頁 (教學) {{win}}

V8 巨集可以在 EmEditor 的[網頁瀏覽器](../../cmd/view/view_web)中開啟網頁，並讀取其內容。

- [`WebBar.Open`](../web_bar/open) 會開啟網頁。
- 網頁載入完成時，EmEditor 會呼叫巨集的 `onLoad` 函式一次。
- `web` 是網頁的視窗。例如，`web.document` 是網頁的文件，而不是 EmEditor 的文件。

此巨集會將網頁的標題和所有連結寫入新文件：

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
	alert( "請再次執行此巨集。" );
}
```

巨集開始之前，網頁瀏覽器必須已經開啟。如果沒有開啟，巨集會開啟它，並請您再次執行巨集。

如果要使用其他網站的文字，請尊重其擁有者的權利。
