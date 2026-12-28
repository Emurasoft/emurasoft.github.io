# Replace Method (Selection Object)

Replaces a string in the document.

### \[JavaScript\]

```javascript
nFound = document.selection.Replace( strFind, strReplace, nFlags[, nExFlags] );
```

### \[VBScript\]

```vbscript
nFound = document.selection.Replace( strFind, strReplace, nFlags[, nExFlags] )
```

## Parameters

`strFind`

Specifies a string to search for. If eeExFindNumberRange is specified, this string is a number range in interval notation.

`strReplace`

Specifies a string to replace with.

`nFlags`

Specifies a combination of the following values:

|     |     |
| --- | --- |
| eeFindAround | Moves to the start of the document when the search reaches the end of the document. |
| eeFindExtract | Extracts the matched strings, replaced with `strReplace`. If eeExFindInsertColumn is not specified in `nExFlags`, the results are extracted to a new document. In this case, `strFind` must use a regular expression or a number range, and `strReplace` must not be empty.<br>If eeExFindInsertColumn is specified in `nExFlags`, the results are inserted as a new column. In this case, a CSV document must be active, and one or more columns must be selected. If `strFind` does not use a regular expression or a number range, `strReplace` must be empty, and the new column contains the matched strings. |
| eeFindMatchDotNL | The regular expression "." can match newline characters. |
| eeFindOutput | Displays the extract results as a list in the Output Bar. Must combine with eeFindExtract. |
| eeFindReplaceCase | Matches cases. |
| eeFindReplaceEmbeddedNL | Matches embedded newlines in CSV documents and does not match other newlines. |
| eeFindReplaceEscSeq | Uses escape sequences. Cannot be combined with eeFindReplaceRegExp or eeExFindNumberRange. |
| eeFindReplaceOnlyWord | Matches only whole words. |
| eeFindReplaceOpenDoc | Searches all open documents in the same frame window. |
| eeFindReplaceQuiet | Does not display a message on the status bar if no string is found. |
| eeFindReplaceRegExp | Uses a regular expression for strFind. Cannot be combined with eeFindReplaceEscSeq or eeExFindNumberRange. If this flag is combined with eeFindExtract, the resulting matches will be replaced with strReplace. |
| eeFindReplaceSelOnly | Replaces only in the selection. |
| eeFindSaveHistory | Saves the searched string for repeated search. |
| eeReplaceAll | Replaces all at once. |
| eeReplaceSelOnly | Replaces only in the selection. (same as eeFindReplaceSelOnly) |

`nExFlags`

Specifies a combination of the following values. However, only one of eeExFindRegexBoost, eeExFindRegexOnigmo, and eeExFindRegexOnigmoPerl can be specified. If none of them is specified, the default regular expression engine is used.

|     |     |
| --- | --- |
| eeExFindBOL | The regular expression ‘^’ can match the beginning of the selection. |
| eeExFindEOL | The regular expression ‘$’ can match the end of the selection. |
| eeExFindFuzzy | Uses fuzzy matching. |
| eeExFindInsertColumn | Creates a new CSV column for extracted columns. eeFindExtract must be specified in nFlags. The new column is inserted just to the right of the original. |
| eeExFindLookaround | Looks around during selection-only regular-expression searches. |
| eeExFindNoOverlap | Does not match overlapping strings when finding a next or previous match. |
| eeExFindNumberRange | Matches a [number range expression](../../howto/search/number_range_syntax). This flag cannot be combined with eeFindReplaceEscSeq or eeFindReplaceRegExp. |
| eeExFindRegexBoost | Uses Boost.Regex as the regular expression engine. |
| eeExFindRegexOnigmo | Uses Onigmo as the regular expression engine, using the Ruby syntax. |
| eeExFindRegexOnigmoPerl | Uses Onigmo as the regular expression engine, using the Perl syntax. |
| eeExFindSeparateCRLF | Treats CR and LF separately. |

## Return Values

Returns the number of replaced strings if eeReplaceAll or eeFindExtract is specified. Otherwise, returns 1 if a matching string was found, or 0 if it was not found.

## Examples

### \[JavaScript\]

The following example replaces all "apple" with "orange", and displays the number of the replaced strings.

```javascript
n = document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceCase );
alert( n );
```

The following example swaps the word and the number of each line with a regular expression.

```javascript
document.selection.Replace( "^(\\w+) (\\d+)$", "\\2 \\1", eeReplaceAll | eeFindReplaceRegExp );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
