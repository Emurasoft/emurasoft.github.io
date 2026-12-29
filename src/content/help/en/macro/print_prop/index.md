# PrintProp Object

This object has the settings of the [**Print** page](../../dlg/properties/print/index) of **Configuration Properties**. To get it, use the [`Print`](../config/print) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`DrawSeparatingLines`](draw_separating_lines) | Specifies whether lines separate the header and the footer from the text. |
| [`Footer`](footer) | Specifies the text at the bottom of each printed page. |
| [`Header`](header) | Specifies the text at the top of each printed page. |
| [`IgnoreColor`](ignore_color) | Specifies whether the text is printed without colors and underlines. |
| [`LineSpace`](line_space) | Specifies the space between printed lines, in tenths of the height of a line. |
| [`ShowLineNumbers`](show_line_numbers) | Specifies whether line numbers are printed. |
| [`WrapPage`](wrap_page) | Specifies whether lines wrap at the width of the paper when you print. |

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
