# Filter Method (Document Object)

Filters the document with the specified string and settings.

### \[JavaScript\]

```javascript
nCount = document.Filter( strFilter, iColumn, flags[, xBegin[, xEnd[, ExFlags[ , nVisibleLinesAbove[ , nVisibleLinesBelow]]]]] );
```

### \[VBScript\]

```vbscript
nCount = document.Filter( strFilter, iColumn, flags[, xBegin[, xEnd[, ExFlags[ , nVisibleLinesAbove[ , nVisibleLinesBelow]]]]] )
```

## Parameters

`strFilter`

Specifies a string to search for. If an empty string is specified and ExFlags is 0, the current filter will be aborted.

`iColumn`

Specifies the one-based index of the column of the text you want to search, 0 if you want to search for whole lines, or -1 if you want to specify the beginning and end of the text in characters as `xBegin` and `xEnd`.

`flags`

Specifies a combination of the following values.

|     |     |
| --- | --- |
| eeFindContinue | Specifies the Filter method called next time should not clear the filter. This filter is not applied immediately after this Filter method is called. This flag is used when you want to create multiple levels of the filter. It is similar to the eeFindKeepPrevious flag, but since the actual filter is not applied each time the Filter method is called, this method works faster if there are multiple filter levels. |
| eeFindKeepPrevious | Specifies the Filter method should not clear the existing filter before applying the new filter. This flag is used when you want to create multiple levels of the filter. |
| eeFindLogicalOr | Specifies a logical disjunction (logical OR) to the previous level in case of multiple levels of the filter. |
| eeFindNegative | Shows the Filter toolbar and excludes the lines that match the specified string. |
| eeFindRemoveLast | Removes the last added filter level. |
| eeFindReplaceCase | Matches cases. |
| eeFindReplaceEscSeq | Uses escape sequences. Cannot be combined with eeFindReplaceRegExp or eeExFindNumberRange. |
| eeFindReplaceOnlyWord | Matches only whole words. |
| eeFindReplaceRegExp | Uses a regular expression for the searched string. Cannot be combined with eeFindReplaceEscSeq or eeExFindNumberRange. |
| eeFindWholeString | Matches whole strings. |

`xBegin`

Specifies the index of beginning of the column (in logical characters) of the text you want to search, or 0 if you want to
count the last portion of the text and specify as `xEnd`. The `iColumn` must be -1 to enable this field.

`xEnd`

Specifies the index of end of the column (in logical characters) of the text you want to search, or 0 if you want to search
all the rest of the text. The `iColumn` must be -1 to enable this field.

`ExFlags`

Specifies a combination of the following values.

|     |     |
| --- | --- |
| eeExFindBookmarkedOnly | Matches bookmarked lines only. This flag cannot be combined with eeExFindUnbookmarkedOnly. |
| eeExFindCrLf | Matches lines of which the newline character is CR and LF. This flag must be combined with eeExFindMatchNL. |
| eeExFindCrOnly | Matches lines of which the newline character is CR only. This flag must be combined with eeExFindMatchNL. |
| eeExFindFuzzy | Uses fuzzy matching. |
| eeExFindLfOnly | Matches lines of which the newline character is LF only. This flag must be combined with eeExFindMatchNL. |
| eeExFindLinkFile | Specifies `strFilter` is the file path to a linked file that contains multiple search strings divided by newlines. If a tab character is included in a line, the search string is the first string not including the tab character. `strFilter` may be a relative path from the EmEditor install path. It may contain environment variables such as %USERPROFILE%. |
| eeExFindMatchNL | Matches specified newline characters. This flag should be combined with eeExFindCrLf, eeExFindCrOnly, eeExFindLfOnly, and/or eeExFindNLOthers. |
| eeExFindNLOthers | Matches lines without a newline character. These lines include the last line of the file and very long lines that continue to the next line without a newline character. This flag must be combined with eeExFindMatchNL. |
| eeExFindNumberRange | Matches a [number range expression](../../howto/search/number_range_syntax). This flag cannot be combined with eeFindReplaceEscSeq or eeFindReplaceRegExp. |
| eeExFindUnbookmarkedOnly | Matches unbookmarked lines only. This flag cannot be combined with eeExFindBookmarkedOnly. |
| eeExFilterBegin | Specifies a begin filter. This flag cannot be combined with eeExFilterEnd. |
| eeExFilterEnd | Specifies an end filter. This flag cannot be combined with eeExFilterBegin. |

`nVisibleLinesAbove`

Specifies the number of additional lines (0 to 20) to display above matched lines. Uses the previously used value if -1 is specified. If omitted, 0 is used.

`nVisibleLinesBelow`

Specifies the number of additional lines (0 to 20) to display below matched lines. Uses the previously used value if -1 is specified. If omitted, 0 is used.

## Return Values

The return value
is the number of the lines that match the specified string. If the specified string is an empty string, and neither eeExFindBookmarkedOnly, eeExFindUnbookmarkedOnly, nor eeExFindMatchNL is specified, the return value is -1. If eeFindContinue is specified, the return value is 0.

## Remarks

The character at `xEnd` is not searched. For example, to search the first 5 characters, specify 1 for `xBegin` and 6 for `xEnd`. To search the last 5 characters, specify 0 and 6.

## Examples

### \[JavaScript\]

The following example shows only the lines that contain "apple" or "cherry".

```javascript
document.Filter( "apple|cherry", 0, eeFindReplaceRegExp );
```

The following example shows only the lines of a CSV document of which column 2 is "Rome".

```javascript
document.Filter( "Rome", 2, eeFindWholeString );
```

The following example hides the lines that contain "apple", and displays the number of the matched lines.

```javascript
nCount = document.Filter( "apple", 0, eeFindNegative );
alert( nCount + " lines" );
```

The following example removes the filter.

```javascript
document.Filter( "", 0, 0 );
```

## Version

Supported on EmEditor Professional Version 14.7 or later.
