# KeyboardItem Object

This object is one of the shortcut keys of a configuration. To get it, use the [`KeyboardList` collection](../keyboard_list/index).

## Properties

| Property | Description |
| --- | --- |
| [`Command`](command) | Specifies the command ID. |
| [`Flags`](flags) | Specifies the keys to hold down, such as Ctrl and Shift, and whether `Key` is a virtual-key code. |
| [`Key`](key) | Specifies the key as a virtual-key code or a character code. |

## Examples

### \[JavaScript\]

The following example displays the key and the command number of the first shortcut key.

```javascript
item = document.Config.Keyboard.List.Item( 1 );
alert( item.Key + ", " + item.Command );
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
command
flags
key
```
