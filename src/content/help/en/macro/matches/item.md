# Item Property (Matches Collection)

Retrieves the [Match object](../match/index) for the specified index.

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## Parameters

`Index`

Specifies the index of the item as a zero-based integer. Item(0) returns the whole matched item (backreference 0), and Item(1) returns backreference 1.

## Examples

### \[JavaScript\]

The following example displays the whole match, and then each part in parentheses.

```javascript
re = editor.regex;
re.Pattern = "(\\w+) (\\d+)";
m = re.Find( document.GetLine( 1 ) );
for( i = 0; i < m.Count; i++ ) {
	alert( m.Item( i ).Value );
}
```

## Version

Supported on EmEditor Professional Version 15.9 or later.
