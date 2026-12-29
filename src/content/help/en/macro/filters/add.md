# Add Method (Filters Collection)

Adds a filter to the end of the list.

### \[JavaScript\]

```javascript
list.Add( strFilter, bEnabled [, iColumn [, nFlags [, xBegin [, xEnd [, strReplace [, nExFlags ] ] ] ] ] ] );
```

### \[VBScript\]

```vbscript
list.Add strFilter, bEnabled [, iColumn [, nFlags [, xBegin [, xEnd [, strReplace [, nExFlags ] ] ] ] ] ]
```

## Parameters

`strFilter`

Specifies a string to search for.

`bEnabled`

Specifies whether this filter is enabled.

`iColumn`

Specifies the one-based index of the column of the text you want to search, 0 if you want to search for whole lines, or -1 if you want to specify the beginning and end of the text in characters as `xBegin` and `xEnd`.

`nFlags`

Specifies a combination of the following values.

|     |     |
| --- | --- |
| eeFindLogicalOr | Specifies a logical disjunction (logical OR) to the previous level in case of multiple levels of the filter. |
| eeFindNegative | Shows the Filter toolbar and excludes the lines that match the specified string. |
| eeFindReplaceCase | Matches cases. |
| eeFindReplaceEscSeq | Uses escape sequences. Cannot be combined with eeFindReplaceRegExp. |
| eeFindReplaceOnlyWord | Matches only whole words. |
| eeFindReplaceRegExp | Uses a regular expression for the searched string. Cannot be combined with eeFindReplaceEscSeq. |
| eeFindWholeString | Matches whole strings. |

`xBegin`

Specifies the index of the beginning of the column (in logical characters) of the text you want to search, or 0 if you want to count the last portion of the text and specify as `xEnd`. The `iColumn` must be -1 to enable this field.

`xEnd`

Specifies the index of the end of the column (in logical characters) of the text you want to search, or 0 if you want to search all the rest of the text. The `iColumn` must be -1 to enable this field.

`strReplace`

Specifies a string to replace with.

`nExFlags`

Specifies a combination of the following values.

|     |     |
| --- | --- |
| eeExFindBookmarkedOnly | Matches bookmarked lines only. This flag cannot be combined with eeExFindUnbookmarkedOnly. |
| eeExFindCrLf | Matches lines of which the newline character is CR and LF. This flag must be combined with eeExFindMatchNL. |
| eeExFindCrOnly | Matches lines of which the newline character is CR only. This flag must be combined with eeExFindMatchNL. |
| eeExFindLfOnly | Matches lines of which the newline character is LF only. This flag must be combined with eeExFindMatchNL. |
| eeExFindMatchNL | Matches specified newline characters. This flag should be combined with eeExFindCrLf, eeExFindCrOnly, eeExFindLfOnly, and/or eeExFindNLOthers. |
| eeExFindNLOthers | Matches lines without a newline character. These lines include the last line of the file and very long lines that continue to the next line without a newline character. This flag must be combined with eeExFindMatchNL. |
| eeExFindUnbookmarkedOnly | Matches unbookmarked lines only. This flag cannot be combined with eeExFindBookmarkedOnly. |
| eeExFilterBegin | Specifies a begin filter. This flag cannot be combined with eeExFilterEnd. |
| eeExFilterEnd | Specifies an end filter. This flag cannot be combined with eeExFilterBegin. |
| eeExFindLinkFile | Specifies `strFilter` is the file path to a linked file that contains multiple search strings divided by newlines. If a tab character is included in a line, the search string is the first string not including the tab character. `strFilter` may be a relative path from the EmEditor install path. It may contain environment variables such as %USERPROFILE%. To specify a file in the running macro folder, use this form:<br>ScriptFullName.substr( 0, ScriptFullName.lastIndexOf( "\\\\" ) + 1 ) + "LinkFile.txt" |
| eeExFindNumberRange | Matches a [number range expression](../../howto/search/number_range_syntax). This flag cannot be combined with eeFindReplaceEscSeq or eeFindReplaceRegExp. |
| eeExFindFuzzy | Uses fuzzy matching. |

## Remarks

The character at `xEnd` is not searched. For example, to search the first 5 characters, specify 1 for `xBegin` and 6 for `xEnd`. To search the last 5 characters, specify 0 and 6.

## Examples

### \[JavaScript\]

The following example shows the lines that contain "apple" or "cherry".

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "apple", true );
fs.Add( "cherry", true, 0, eeFindLogicalOr );
document.filters = fs;
```

## Version

Supported on EmEditor Professional Version 16.0 or later. The `strReplace` and `nExFlags` parameters were added in Version 19.9.
