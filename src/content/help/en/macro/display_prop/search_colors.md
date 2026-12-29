# SearchColors Property (DisplayProp Object)

Specifies how many of the last searched strings are highlighted in different colors. Corresponds to the **Search colors** text box in the [**Display** page](../../dlg/properties/display/index) of Configuration Properties.

### \[JavaScript\]

```javascript
n = object.SearchColors;
object.SearchColors = n;
```

### \[VBScript\]

```vbscript
n = object.SearchColors
object.SearchColors = n
```

## Remarks

The value can be from 0 to 30. A value outside this range raises an error. Setting this property also changes the number of items in the [SearchList](search_list) collection.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.Display.SearchColors = 8;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
