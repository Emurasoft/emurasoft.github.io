# Filter Object

This object is one of the conditions of a filter. To get it, use the [`Filters` collection](../filters/index). See also [Filter Lines (Tutorial)](../tutorial/tutorial_filter).

## Properties

| Property | Description |
| --- | --- |
| [`Begin`](begin) | Specifies the first character of the part of each line to search. The first character of a line is 1. If the value is 0, only the last characters of each line are searched, and [`End`](end) is their number plus 1. It is used only if the [`Column`](column) property is -1. |
| [`Column`](column) | Specifies where to search: the number of a CSV column, 0 for the whole line, or -1 for the part between the [`Begin`](begin) and [`End`](end) properties. |
| [`Enabled`](enabled) | Specifies whether this filter is on. |
| [`End`](end) | Specifies the character after the part of each line to search, or 0 for the end of the line. The character itself is not searched. It is used only if the [`Column`](column) property is -1. |
| [`ExFlags`](exflags) | Specifies a combination of flags. |
| [`Flags`](flags) | Specifies a combination of flags. |
| [`Replace`](replace) | Specifies the string that replaces the found string. The [`BatchReplace`](../selection/batch_replace) and [`BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles) methods use it. |
| [`Value`](value) | Specifies a string to search for. |

## Version

Supported on EmEditor Professional Version 16.0 or later.

```{toctree}
:hidden:
:maxdepth: 1
begin
column
enabled
end
exflags
flags
replace
value
```
