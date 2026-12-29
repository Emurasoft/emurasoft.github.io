# KeyboardProp Object

This object has the settings of the [**Keyboard** page](../../dlg/properties/keyboard/index) of **Configuration Properties**. To get it, use the [`Keyboard`](../config/keyboard) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`List`](list) | Retrieves the [`KeyboardList` collection](../keyboard_list/index). |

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

```{toctree}
:hidden:
:maxdepth: 1
list
```
