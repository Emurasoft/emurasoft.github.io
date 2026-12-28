# Show Results (Tutorial)

A macro can show its result in several ways.

| To show | Use |
| --- | --- |
| A short message that waits for a click | [`alert`](../window/window_alert) |
| A short message that does not stop the user | [`status`](../window/window_status) |
| A note near the cursor | [`ShowTip`](../window/show_tip) |
| A list or a log | [`OutputBar`](../output_bar/index) |
| Text to edit or save | A [new document](../editor/editor_newfile) |

This macro lists the long lines in the Output Bar:

```javascript
OutputBar.Clear();
OutputBar.Visible = true;
nLines = document.GetLines();
for( y = 1; y <= nLines; y++ ) {
	n = document.GetLine( y ).length;
	if( n > 80 ) {
		OutputBar.writeln( document.FullName + "(" + y + "): " + n );
	}
}
status = "Done!";
```

In the Output Bar, double-click a line that has a file name and a line number to go to this line.

This macro copies the result to the Clipboard:

```javascript
clipboardData.setData( "text", document.FullName );
```
