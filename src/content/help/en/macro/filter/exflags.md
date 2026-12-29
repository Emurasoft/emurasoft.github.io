# ExFlags Property (Filter Object)

Specifies a combination of the following values.

|     |     |
| --- | --- |
| eeExFindBookmarkedOnly | Matches bookmarked lines only. This flag cannot be combined with eeExFindUnbookmarkedOnly. |
| eeExFindCrLf | Matches lines of which the newline character is CR and LF. This flag must be combined with eeExFindMatchNL. |
| eeExFindCrOnly | Matches lines of which the newline character is CR only. This flag must be combined with eeExFindMatchNL. |
| eeExFindFuzzy | Uses fuzzy matching. |
| eeExFindLfOnly | Matches lines of which the newline character is LF only. This flag must be combined with eeExFindMatchNL. |
| eeExFindLinkFile | Specifies the `Value` property is the file path to a linked file that contains multiple search strings divided by newlines. |
| eeExFindMatchNL | Matches specified newline characters. This flag should be combined with eeExFindCrLf, eeExFindCrOnly, eeExFindLfOnly, and/or eeExFindNLOthers. |
| eeExFindNLOthers | Matches lines without a newline character. These lines include the last line of the file and very long lines that continue to the next line without a newline character. This flag must be combined with eeExFindMatchNL. |
| eeExFindNumberRange | Matches a [number range expression](../../howto/search/number_range_syntax). This flag cannot be combined with eeFindReplaceEscSeq or eeFindReplaceRegExp. |
| eeExFindUnbookmarkedOnly | Matches unbookmarked lines only. This flag cannot be combined with eeExFindBookmarkedOnly. |
| eeExFilterBegin | Specifies a begin filter. This flag cannot be combined with eeExFilterEnd. |
| eeExFilterEnd | Specifies an end filter. This flag cannot be combined with eeExFilterBegin. |

### \[JavaScript\]

```javascript
flags = item.ExFlags;
item.ExFlags = flags;
```

### \[VBScript\]

```vbscript
n = item.ExFlags
item.ExFlags = n
```

## Examples

### \[JavaScript\]

The following example shows only the lines with a number of 20 or more.

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "[20,)", true );
fs.Item( 1 ).ExFlags = eeExFindNumberRange;
document.filters = fs;
```

## Version

Supported on EmEditor Professional Version 19.9 or later.
