# OnlyWord Property (Regex Object)

Sets or retrieves whether the regular expression matches only whole words.

### \[JavaScript\]

```javascript
b = reg.OnlyWord;
reg.OnlyWord = b;
```

### \[VBScript\]

```vbscript
b = reg.OnlyWord
reg.OnlyWord = b
```

## Examples

### \[JavaScript\]

The following example finds the word "app", but not "apple". It displays 6, the position of the second word.

```javascript
re = editor.regex;
re.Pattern = "app";
re.OnlyWord = true;
m = re.Find( "apple app" );
alert( m.Item( 0 ).FirstIndex );
```

## Version

Supported on EmEditor Professional Version 15.9 or later.
