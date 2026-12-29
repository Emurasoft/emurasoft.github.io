# DisplayProp Object

This object has the settings of the [**Display** page](../../dlg/properties/display/index) of **Configuration Properties**. To get it, use the [`Display`](../config/display) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`CharacterSpace`](character_space) | Corresponds to the **Character spacing** text box in the [**Display** page](../../dlg/properties/display/index) of Configuration Properties. |
| [`ColorList`](color_list) | Retrieves the [`DisplayList` collection](../display_list/index) for the color list. |
| [`LineSpace`](line_space) | Corresponds to the **Line spacing** text box in the [**Display** page](../../dlg/properties/display/index) of Configuration Properties. |
| [`QuoteMarks`](quote_marks) | Corresponds to the **Quote marks** text box in the [**Display** page](../../dlg/properties/display/index) of Configuration Properties. |
| [`SearchColors`](search_colors) | Corresponds to the **Search colors** text box in the [**Display** page](../../dlg/properties/display/index) of Configuration Properties. |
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
