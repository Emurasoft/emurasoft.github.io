# Fuzzy Property (Regex Object)

Sets or retrieves the fuzzy matching flag. This special flag uses fuzzy matching, and disables regular expressions. You cannot combine fuzzy matching with regular expressions. If this property is set, [`Engine`](engine) and [`SeparateCrLf`](separate_cr_lf) properties are ignored.

### \[JavaScript\]

```javascript
b = reg.Fuzzy;
reg.Fuzzy = b;
```

### \[VBScript\]

```vbscript
b = reg.Fuzzy
reg.Fuzzy = b
```

## Examples

### \[JavaScript\]

The following example finds a word with a typing error.

```javascript
re = editor.regex;
re.Fuzzy = true;
re.Pattern = "banana";
m = re.Find( "one bannana" );
if( m ) {
	alert( m.Item( 0 ).Value );
}
```

## Version

Supported on EmEditor Professional Version 22.0 or later.
