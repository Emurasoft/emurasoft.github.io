# Read a Web Page (Tutorial) {{win}}

A V8 macro can open a page in the [Web Browser](../../cmd/view/view_web) of EmEditor, and read its contents.

- [`WebBar.Open`](../web_bar/open) opens the page.
- EmEditor calls the `onLoad` function of the macro once, when the page is loaded.
- `web` is the window of the page. For instance, `web.document` is the document of the page, not the document of EmEditor.

This macro writes the title and all the links of a page to a new document:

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
	alert( "Please run this macro again." );
}
```

The Web Browser must be open before the macro starts. If it is not, the macro opens it, and asks you to run the macro again.

If you use text from another web site, respect the rights of its owner.
