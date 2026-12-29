# Length Property (Match Object)

A read-only value that contains the total length of the matched string.

### \[JavaScript\]

```javascript
l = m.Length;
```

### \[VBScript\]

```vbscript
l = m.Length
```

## Examples

### \[JavaScript\]

The following example selects the first number of the first line.

```javascript
re = editor.regex;
re.Pattern = "\\d+";
m = re.Find( document.GetLine( 1 ) );
if( m ) {
	x = m.Item( 0 ).FirstIndex + 1;
	document.selection.SetActivePoint( eePosLogical, x, 1 );
	document.selection.SetActivePoint( eePosLogical, x + m.Item( 0 ).Length, 1, true );
}
```

## Version

Supported on EmEditor Professional Version 15.9 or later.
