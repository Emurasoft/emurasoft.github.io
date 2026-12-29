# Add Method (KeyboardList Collection)

Adds a shortcut key.

### \[JavaScript\]

```javascript
list.Add( nKey, nFlags, nCommand );
```

### \[VBScript\]

```vbscript
list.Add nKey, nFlags, nCommand
```

## Parameters

`nKey`

Specifies the key of the item to add.

`nFlags`

Specifies a combination of the following values.

|     |     |
| --- | --- |
| eeVirtualKey | Specifies the Key member of the object is a virtual-key code. If this flag is not specified, the Key member of the object is assumed to specify a character code. |
| eeShift | Specifies the SHIFT key must be held down when the accelerator key is pressed. |
| eeCtrl | Specifies the CTRL key must be held down when the accelerator key is pressed. |
| eeAlt | Specifies the ALT key must be held down when the accelerator key is pressed. |

`nCommand`

Specifies the command ID of the item to add.

## Notes

If an item with the same key and flags already exists, the method changes the command of that item instead of adding an item.

## Examples

### \[JavaScript\]

The following example assigns Ctrl+Shift+F11 to the Save As command. 0x7A is the virtual-key code of F11, and 4100 is the ID of the command.

```javascript
cfg = document.Config;
cfg.Keyboard.List.Add( 0x7A, eeVirtualKey | eeCtrl | eeShift, 4100 );
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
