# MarkProp Object

This object has the settings of the [**Marks** page](../../dlg/properties/marks/index) of **Configuration Properties**. To get it, use the [`Mark`](../config/mark) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`CrLfDifferent`](cr_lf_different) | Specifies whether CR and LF have different marks. |
| [`ShowControlCharacters`](show_control_characters) | Specifies whether control characters are shown. |
| [`ShowDBSpaces`](show_db_spaces) | Specifies whether full-width spaces have a mark. |
| [`ShowEOF`](show_eof) | Specifies whether the end of the document has a mark. |
| [`ShowIndentGuides`](show_indent_guides) | Specifies whether vertical lines show the indents. |
| [`ShowReturns`](show_returns) | Specifies whether newline characters have a mark. |
| [`ShowSpaces`](show_spaces) | Specifies whether spaces have a mark. |
| [`ShowTabs`](show_tabs) | Specifies whether tabs have a mark. |
| [`ShowUserDefinedGuides`](show_user_defined_guides) | Specifies whether the vertical lines that you defined are shown. |

## Examples

### \[JavaScript\]

The following example shows the spaces and the tabs.

```javascript
cfg = document.Config;
cfg.Mark.ShowSpaces = true;
cfg.Mark.ShowTabs = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
cr_lf_different
show_control_characters
show_db_spaces
show_eof
show_indent_guides
show_returns
show_spaces
show_tabs
show_user_defined_guides
```
