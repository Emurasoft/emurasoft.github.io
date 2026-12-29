# Test Method (Regex Object)

Tests whether the whole string matches the regular expression.

### \[JavaScript\]

```javascript
b = reg.Test( strText );
```

### \[VBScript\]

```vbscript
b = reg.Test( strText )
```

## Parameters

`strText`

Specifies a string to test. This string cannot be empty.

## Return Values

Returns True if the regular expression matches the specified string, or False if not.

## Remarks

This method returns True only if the regular expression matches the whole string. For example, `\d+` matches "10", but not "apple 10". To look for a part of the string, use the [`Find` method](find), which returns null if there is no match.

## Examples

### \[JavaScript\]

```javascript
re = editor.regex;
re.Engine = eeExFindRegexOnigmo;
re.Pattern = "^[A-Z0-9.%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}$";
re.IgnoreCase = true;
b = re.Test( "john@test.com" );
if( b ) alert( "the regular expression matched" );
```

### \[VBScript\]

```vbscript
Set re = editor.regex
re.Engine = eeExFindRegexOnigmo
re.Pattern = "^[A-Z0-9.%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$"
re.IgnoreCase = True
b = re.Test( "john@test.com" )
If b Then alert( "the regular expression matched" )
```

## Version

Supported in EmEditor Professional Version 15.9 or later.
