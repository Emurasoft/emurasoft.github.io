# PrintList Property (FontProp Object)

Retrieves the [FontList collection](../font_list/index) for print.

### \[JavaScript\]

```javascript
list = object.PrintList;
```

### \[VBScript\]

```vbscript
Set list = object.PrintList
```

## Examples

### \[JavaScript\]

The following example uses another font for printing.

```javascript
cfg = document.Config;
cfg.Font.SameFontPrint = false;
cfg.Font.PrintList.Item( eeFontNormal ).Name = "Courier New";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
