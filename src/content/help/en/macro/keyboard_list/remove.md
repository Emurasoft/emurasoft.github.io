# Remove Method (KeyboardList Collection)

Removes a shortcut key.

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## Parameters

`Index`

Specifies the index of the item as a one-based integer.

## Examples

### \[JavaScript\]

The following example removes the shortcut key Ctrl+Shift+F11. The loop starts from the end, because the numbers of the next items change when an item is removed.

```javascript
cfg = document.Config;
list = cfg.Keyboard.List;
for( i = list.Count; i >= 1; i-- ) {
	item = list.Item( i );
	if( item.Key == 0x7A && item.Flags == ( eeVirtualKey | eeCtrl | eeShift ) ) {
		list.Remove( i );
	}
}
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
