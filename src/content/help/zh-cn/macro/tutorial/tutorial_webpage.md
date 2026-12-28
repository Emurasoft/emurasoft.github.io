# 读取网页 (教程) {{win}}

V8 宏可以在 EmEditor 的[网页浏览器](../../cmd/view/view_web)中打开网页，并读取其内容。

- [`WebBar.Open`](../web_bar/open) 用于打开网页。
- 网页加载完成后，EmEditor 会调用一次宏的 `onLoad` 函数。
- `web` 是网页的窗口。例如，`web.document` 是网页的文档，而不是 EmEditor 的文档。

下面的宏将网页的标题和所有链接写入新文档：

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
	alert( "请再次运行此宏。" );
}
```

在宏开始运行之前，网页浏览器必须已经打开。如果没有打开，宏会将其打开，并提示你再次运行宏。

使用其他网站的文本时，请尊重其所有者的权利。
