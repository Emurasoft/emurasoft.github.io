# Pattern Property (Regex Object)

Sets or retrieves the regular expression pattern.

### \[JavaScript\]

```javascript
s = reg.Pattern;
reg.Pattern = s;
```

### \[VBScript\]

```vbscript
s = reg.Pattern
reg.Pattern = s
```

## Examples

### \[JavaScript\]

The following example displays a message if the first line contains a number.

```javascript
re = editor.regex;
re.Pattern = "\\d+";
if( re.Find( document.GetLine( 1 ) ) ) {
	alert( "The line contains a number." );
}
```

## Version

Supported on EmEditor Professional Version 15.9 or later.
