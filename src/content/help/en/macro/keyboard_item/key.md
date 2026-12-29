# Key Property (KeyboardItem Object)

Specifies the key as a virtual-key code or a character code.

### \[JavaScript\]

```javascript
key = item.Key;
item.Key = key;
```

### \[VBScript\]

```vbscript
key = item.Key
item.Key = key
```

## Remarks

Most shortcut keys use a [virtual-key code](https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes), such as 0x70 for F1, 0x41 for A, and 0x31 for 1. In this case, the [`Flags` property](flags) includes eeVirtualKey.

## Examples

### \[JavaScript\]

The following example looks for the command of the F5 key. 0x74 is the virtual-key code of F5.

```javascript
list = document.Config.Keyboard.List;
for( i = 1; i <= list.Count; i++ ) {
	item = list.Item( i );
	if( item.Key == 0x74 && item.Flags == eeVirtualKey ) {
		alert( item.Command );
	}
}
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
