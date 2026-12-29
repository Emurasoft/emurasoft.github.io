# FontProp Object

This object has the settings of the [**Customize Font** dialog box](../../dlg/properties/font/index) of **Configuration Properties**. To get it, use the [`Font`](../config/font) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`DisplayList`](display_list) | Retrieves the [FontList collection](../font_list/index) for display. |
| [`PrintList`](print_list) | Retrieves the [FontList collection](../font_list/index) for print. |
| [`SameFontPrint`](same_font_print) | Specifies whether the font on the screen is also used for printing. |
| [`UsePrinterFont`](use_printer_font) | Specifies whether the lists of fonts include the fonts of the default printer. |

## Examples

### \[JavaScript\]

The following example changes the size of the normal font.

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Size = 12;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
display_list
print_list
same_font_print
use_printer_font
```
