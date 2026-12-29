# DisplayProp Object

This object has the settings of the [**Display** page](../../dlg/properties/display/index) of **Configuration Properties**. To get it, use the [`Display`](../config/display) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`CharacterSpace`](character_space) | Specifies the space between characters, in pixels. |
| [`ColorList`](color_list) | Retrieves the [`DisplayList` collection](../display_list/index) for the color list. |
| [`LineSpace`](line_space) | Specifies the space between lines, in tenths of the height of a line. |
| [`QuoteMarks`](quote_marks) | Specifies the characters that begin a quoted line, such as > in an email. |
| [`SearchColors`](search_colors) | Specifies how many of the last searched strings are highlighted in different colors. |
| [`SearchList`](search_list) | Retrieves the [`DisplayList` collection](../display_list/index) for the search color list. |

## Examples

### \[JavaScript\]

The following example changes the line spacing.

```javascript
cfg = document.Config;
cfg.Display.LineSpace = 4;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
character_space
color_list
line_space
quote_marks
search_colors
search_list
```
