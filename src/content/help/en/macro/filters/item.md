# Item Property (Filters Collection)

Retrieves the [Filter object](../filter/index) for the specified index.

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

Specifies the index of the item as a one-based integer.

## Examples

### \[JavaScript\]

The following example displays the strings of all the filters.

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
