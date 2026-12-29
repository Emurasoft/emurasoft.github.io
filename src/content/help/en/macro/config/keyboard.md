# Keyboard Property (Config Object)

Retrieves the [KeyboardProp object](../keyboard_prop/index).

### \[JavaScript\]

```javascript
obj = object.Keyboard;
```

### \[VBScript\]

```vbscript
Set obj = object.Keyboard
```

## Examples

### \[JavaScript\]

The following example assigns Ctrl+Shift+F11 to the Save As command.

```javascript
cfg = document.Config;
cfg.Keyboard.List.Add( 0x7A, eeVirtualKey | eeCtrl | eeShift, 4100 );
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
