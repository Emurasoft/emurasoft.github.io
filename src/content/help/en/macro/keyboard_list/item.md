# Item Property (KeyboardList Collection)

Retrieves the [KeyboardItem object](../keyboard_item/index) for the specified index.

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

The following example displays the number of the shortcut keys that are assigned to the Save command.

```javascript
list = document.Config.Keyboard.List;
n = 0;
for( i = 1; i <= list.Count; i++ ) {
	if( list.Item( i ).Command == 4099 ) {
		n++;
	}
}
alert( n );
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
