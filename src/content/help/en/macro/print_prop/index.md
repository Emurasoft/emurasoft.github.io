# PrintProp Object

This object has the settings of the [**Print** page](../../dlg/properties/print/index) of **Configuration Properties**. To get it, use the [`Print`](../config/print) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`DrawSeparatingLines`](draw_separating_lines) | Corresponds to the **Draw separating lines** check box in the [**Print** page](../../dlg/properties/print/index) of Configuration Properties. |
| [`Footer`](footer) | Corresponds to the **Footer** text box in the [**Print** page](../../dlg/properties/print/index) of Configuration Properties. |
| [`Header`](header) | Corresponds to the **Header** text box in the [**Print** page](../../dlg/properties/print/index) of Configuration Properties. |
| [`IgnoreColor`](ignore_color) | Corresponds to the **Ignore colors and underlines** check box in the [**Print** page](../../dlg/properties/print/index) of Configuration Properties. |
| [`LineSpace`](line_space) | Corresponds to the **Space between lines** text box in the [**Print** page](../../dlg/properties/print/index) of Configuration Properties. |
| [`ShowLineNumbers`](show_line_numbers) | Corresponds to the **Print line numbers** check box in the [**Print** page](../../dlg/properties/print/index) of Configuration Properties. |
| [`WrapPage`](wrap_page) | Corresponds to the **Wrap by page when printing** check box in the [**Print** page](../../dlg/properties/print/index) of Configuration Properties. |

## Examples

### \[JavaScript\]

The following example prints the line numbers.

```javascript
cfg = document.Config;
cfg.Print.ShowLineNumbers = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
draw_separating_lines
footer
header
ignore_color
line_space
show_line_numbers
wrap_page
```
