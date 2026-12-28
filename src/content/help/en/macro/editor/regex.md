# regex Property (Editor Object)

Retrieves the [`Regex` Object](../regex/index).

### \[JavaScript\]

```javascript
reg = editor.regex;
```

### \[VBScript\]

```vbscript
Set reg = editor.regex
```

## Examples

### \[JavaScript\]

The following example displays the first number in the first line.

```javascript
re = editor.regex;
re.Pattern = "\\d+";
m = re.Find( document.GetLine( 1 ) );
if( m ) {
	alert( m.Item( 0 ).Value );
}
```

## Version

Supported on EmEditor Professional Version 15.9 or later.
