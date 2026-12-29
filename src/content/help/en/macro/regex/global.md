# Global Property (Regex Object)

Sets or retrieves whether `Find` continues from the last match, and whether `Replace` replaces all the matches. The default is false.

### \[JavaScript\]

```javascript
b = reg.Global;
reg.Global = b;
```

### \[VBScript\]

```vbscript
b = reg.Global
reg.Global = b
```

## Examples

### \[JavaScript\]

The following example displays all the numbers in the first line. The Find method starts from the end of the last match if Global is true.

```javascript
re = editor.regex;
re.Pattern = "\\d+";
re.Global = true;
str = document.GetLine( 1 );
while( m = re.Find( str ) ) {
	alert( m.Item( 0 ).Value );
}
```

## Version

Supported on EmEditor Professional Version 15.9 or later.
