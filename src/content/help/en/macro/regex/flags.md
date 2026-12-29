# Flags Property (Regex Object)

Sets or retrieves the search flags. The [`IgnoreCase`](ignore_case) and [`OnlyWord`](only_word) properties change the eeFindReplaceCase and eeFindReplaceOnlyWord flags of this value.

### \[JavaScript\]

```javascript
n = reg.Flags;
reg.Flags = n;
```

### \[VBScript\]

```vbscript
n = reg.Flags
reg.Flags = n
```

## Examples

### \[JavaScript\]

The following example finds only whole words, and distinguishes upper case from lower case.

```javascript
re = editor.regex;
re.Flags = eeFindReplaceRegExp | eeFindReplaceCase | eeFindReplaceOnlyWord;
re.Pattern = "IT";
alert( re.Find( "it ITEM IT" ).Item( 0 ).FirstIndex );
```

## Version

Supported on EmEditor Professional Version 26.1 or later.
