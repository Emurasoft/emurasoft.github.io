# ColorList Property (DisplayProp Object)

Retrieves the [`DisplayList` collection](../display_list/index) for the color list.

### \[JavaScript\]

```javascript
list = object.ColorList;
```

### \[VBScript\]

```vbscript
Set list = object.ColorList
```

## Examples

### \[JavaScript\]

The following example changes the text color of comments to green.

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorComment ).TextColor = 128 << 8;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
