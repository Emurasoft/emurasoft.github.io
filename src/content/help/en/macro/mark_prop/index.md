# MarkProp Object

This object has the settings of the [**Marks** page](../../dlg/properties/marks/index) of **Configuration Properties**. To get it, use the [`Mark`](../config/mark) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`CrLfDifferent`](cr_lf_different) | Corresponds to the **Show CR and LF with different marks** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties. |
| [`ShowControlCharacters`](show_control_characters) | Corresponds to the **Show control characters** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties. |
| [`ShowDBSpaces`](show_db_spaces) | Corresponds to the **Show wide spaces** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties. |
| [`ShowEOF`](show_eof) | Corresponds to the **Show end of file** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties. |
| [`ShowIndentGuides`](show_indent_guides) | Corresponds to the **Show indent guides** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties. |
| [`ShowReturns`](show_returns) | Corresponds to the **Show newline characters** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties. |
| [`ShowSpaces`](show_spaces) | Corresponds to the **Show spaces** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties. |
| [`ShowTabs`](show_tabs) | Corresponds to the **Show tabs** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties. |
| [`ShowUserDefinedGuides`](show_user_defined_guides) | Corresponds to the **Show user-defined guides** check box in the [**Marks** page](../../dlg/properties/marks/index) of Configuration Properties. |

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
