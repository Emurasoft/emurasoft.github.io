# IgnoreCase Property (Regex Object)

Sets or retrieves whether the regular expression ignores cases.

### \[JavaScript\]

```javascript
b = reg.IgnoreCase;
reg.IgnoreCase = b;
```

### \[VBScript\]

```vbscript
b = reg.IgnoreCase
reg.IgnoreCase = b
```

## Examples

### \[JavaScript\]

The following example displays true, because the case of the letters is ignored.

```javascript
re = editor.regex;
re.Pattern = "Apple";
re.IgnoreCase = true;
alert( re.Test( "apple" ) );
```

## Version

Supported on EmEditor Professional Version 15.9 or later.
