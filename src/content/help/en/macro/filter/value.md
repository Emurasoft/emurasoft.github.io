# Value Property (Filter Object)

Specifies a string to search for.

### \[JavaScript\]

```javascript
s = item.Value;
item.Value = s;
```

### \[VBScript\]

```vbscript
s = item.Value
item.Value = s
```

## Examples

### \[JavaScript\]

The following example displays the strings of all the filters of the document.

```javascript
fs = document.filters;
str = "";
for( i = 1; i <= fs.Count; i++ ) {
	str += fs.Item( i ).Value + "\r\n";
}
alert( str );
```

## Version

Supported on EmEditor Professional Version 16.0 or later.
