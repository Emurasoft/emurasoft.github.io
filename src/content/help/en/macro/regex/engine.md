# Engine Property (Regex Object)

Sets or retrieves the type of the regular expression engine.

The value must be one of the following values.

|     |     |
| --- | --- |
| 0 | Uses the default regular expression engine. |
| eeExFindRegexBoost | Uses Boost.Regex as the regular expression engine. |
| eeExFindRegexOnigmo | Uses Onigmo as the regular expression engine, using the Ruby syntax. |
| eeExFindRegexOnigmoPerl | Uses Onigmo as the regular expression engine, using the Perl syntax. |

### \[JavaScript\]

```javascript
n = reg.Engine;
reg.Engine = n;
```

### \[VBScript\]

```vbscript
n = reg.Engine
reg.Engine = n
```

## Examples

### \[JavaScript\]

The following example uses a feature that only the Onigmo engine has: \h matches a hexadecimal digit.

```javascript
re = editor.regex;
re.Engine = eeExFindRegexOnigmo;
re.Pattern = "\\h+";
alert( re.Find( "xyz 1F4" ).Item( 0 ).Value );
```

## Version

Supported on EmEditor Professional Version 15.9 or later.
