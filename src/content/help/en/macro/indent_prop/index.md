# IndentProp Object

This object has the settings of the [**Tab/Indent** dialog box](../../dlg/properties/general/indent/index) of **Configuration Properties**. To get it, use the [`Indent`](../config/indent) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`AutoIndent`](auto_indent) | Specifies whether a new line starts with the same indent as the previous line. |
| [`Begin`](begin) | Specifies the character after which the next line is indented more. |
| [`End`](end) | Specifies the character that makes a line indented less. |
| [`EndOfStatement`](end_of_statement) | Specifies the character that ends a statement. |
| [`IgnoreAfter`](ignore_after) | Specifies a regular expression. After a line that matches it, the indent does not change automatically. |
| [`IndentColumns`](indent_columns) | Specifies the width of one indent, in characters. |
| [`InsertSpaces`](insert_spaces) | Specifies whether the Tab key inserts spaces instead of a tab. |
| [`RegExp`](reg_exp) | Specifies whether the [`Begin`](begin), [`End`](end), and [`EndOfStatement`](end_of_statement) properties are regular expressions. |
| [`TabColumns`](tab_columns) | Specifies the width of a tab, in characters. |
| [`WrapIndent`](wrap_indent) | Specifies whether the wrapped part of a line starts at the indent of the line. |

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
