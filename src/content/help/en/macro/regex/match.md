# match Property (Regex Object)

Retrieves the [`Matches` collection](../matches/index) of the last match found by the [`Find`](find) or [`Replace`](replace) method. This property returns null if no match was found.

### \[JavaScript\]

```javascript
matches = reg.match;
```

### \[VBScript\]

```vbscript
Set matches = reg.match
```

## Examples

### \[JavaScript\]

The following example displays the matched string after the Find method.

```javascript
re = editor.regex;
re.Pattern = "\\d+";
re.Find( "apple 10" );
if( re.match ) {
	alert( re.match.Item( 0 ).Value );
}
```
