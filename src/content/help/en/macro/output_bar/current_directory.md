# CurrentDirectory Property (OutputBar Object)

Sets the current directory for the Output Bar. This information is necessary if the text contains a relative path that can be jumped only from the current directory.

### \[JavaScript\]

```javascript
OutputBar.CurrentDirectory = szCurrDir;
```

### \[VBScript\]

```vbscript
OutputBar.CurrentDirectory = szCurrDir
```

## Examples

### \[JavaScript\]

The following example lists the lines that contain "apple". Double-click a line in the Output Bar to go to the line of the file. The file names have no folder, so the macro sets the folder of the document.

```javascript
OutputBar.Clear();
OutputBar.Visible = true;
OutputBar.CurrentDirectory = document.Path;
for( y = 1; y <= document.GetLines(); y++ ) {
	if( document.GetLine( y ).indexOf( "apple" ) != -1 ) {
		OutputBar.writeln( document.Name + "(" + y + ")" );
	}
}
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
