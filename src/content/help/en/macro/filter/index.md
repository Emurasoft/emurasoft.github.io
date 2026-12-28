# Filter Object

This object is one of the conditions of a filter. To get it, use the [`Filters` collection](../filters/index). See also [Filter Lines (Tutorial)](../tutorial/tutorial_filter).

## Properties

| Property | Description |
| --- | --- |
| [`Begin`](begin) | Specifies the index of the beginning of the column (in logical characters) of the text you want to search, or 0 if you want to count the last portion of the text and specify as `End`. The `Column` property must be -1 to enable this field. |
| [`Column`](column) | Specifies the one-based index of the column of the text you want to search, 0 if you want to search for whole lines, or -1 if you want to specify the beginning and end of the text in characters as the `Begin` and `End` properties. |
| [`Enabled`](enabled) | Specifies the flag indicating whether the object is enabled. |
| [`End`](end) | Specifies the index of the end of the column (in logical characters) of the text you want to search, or 0 if you want to search all the rest of the text. The `Column` property must be -1 to enable this field. |
| [`ExFlags`](exflags) | Specifies a combination of flags. |
| [`Flags`](flags) | Specifies a combination of flags. |
| [`Replace`](replace) | Specifies a string to replace with. |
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
