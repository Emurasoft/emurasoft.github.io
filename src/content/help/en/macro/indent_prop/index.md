# IndentProp Object

This object has the settings of the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index) of **Configuration Properties**. To get it, use the [`Indent`](../config/indent) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`AutoIndent`](auto_indent) | Corresponds to the **Enable auto indent** check box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index). |
| [`Begin`](begin) | Corresponds to the **Begin indent** text box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index). |
| [`End`](end) | Corresponds to the **End indent** text box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index). |
| [`EndOfStatement`](end_of_statement) | Corresponds to the **End of statement** text box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index). |
| [`IgnoreAfter`](ignore_after) | Corresponds to the **Ignore after (regular expression)** text box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index). |
| [`IndentColumns`](indent_columns) | Corresponds to the **Indent columns** text box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index). |
| [`InsertSpaces`](insert_spaces) | Corresponds to the **Insert spaces for tabs** check box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index). |
| [`RegExp`](reg_exp) | Corresponds to the **Use regular expressions** check box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index). |
| [`TabColumns`](tab_columns) | Corresponds to the **Tab columns** text box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index). |
| [`WrapIndent`](wrap_indent) | Corresponds to the **Wrap indent** check box in the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index). |

## Examples

### \[JavaScript\]

The following example uses four spaces instead of a tab.

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Indent.IndentColumns = 4;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

```{toctree}
:hidden:
:maxdepth: 1
auto_indent
begin
end
end_of_statement
ignore_after
indent_columns
insert_spaces
reg_exp
tab_columns
wrap_indent
```
