# BatchReplace Method (Selection Object)

Replaces multiple strings.

### \[JavaScript\]

```javascript
nFound = document.selection.BatchReplace( filters, nFlags[, nExFlags] );
```

### \[VBScript\]

```vbscript
nFound = document.selection.BatchReplace( filters, nFlags[, nExFlags] )
```

## Parameters

`filters`

Specifies a [`Filters` Collection](../filters/index) which contains search and replace strings and flags.

`nFlags`

Specifies a combination of the following values. Either eeReplaceAll or eeFindExtract must be specified; otherwise, the method fails.

|     |     |
| --- | --- |
| eeFindExtract | Extracts the matched strings, replaced with the replacement string. If eeExFindInsertColumn is not specified in `nExFlags`, the results are extracted to a new document. In this case, each filter must use a regular expression or a number range, and the replacement string must not be empty.<br>If eeExFindInsertColumn is specified in `nExFlags`, the results are inserted as a new column. In this case, a CSV document must be active, and one or more columns must be selected. If each filter does not use a regular expression or a number range, the replacement string must be empty, and the new column contains the matched strings. |
| eeFindMatchDotNL | The regular expression "." can match newline characters. |
| eeFindOutput | Displays the Extract results as a list in the Output Bar. Must combine with eeFindExtract. |
| eeFindReplaceEmbeddedNL | Matches embedded newlines in CSV documents and does not match other newlines. |
| eeFindReplaceOpenDoc | Searches all open documents in the same frame window. |
| eeFindReplaceQuiet | Does not display a message on the status bar if no string is found. |
| eeFindReplaceSelOnly | Searches only in the selection. |
| eeReplaceAll | Replaces all at once. |

`nExFlags`

Specifies a combination of the following values. However, only one of eeExFindRegexBoost, eeExFindRegexOnigmo, and eeExFindRegexOnigmoPerl can be specified. If none of them is specified, the default regular expression engine is used.

|     |     |
| --- | --- |
| eeExFindBOL | The regular expression ‘^’ can match the beginning of the selection. |
| eeExFindEOL | The regular expression ‘$’ can match the end of the selection. |
| eeExFindInsertColumn | Creates a new CSV column for extracted columns. eeFindExtract must be specified in nFlags. The new column is inserted just to the right of the original. |
| eeExFindLookaround | Looks around during selection-only regular-expression searches. |
| eeExFindMulti | Performs **Bulk Replace All**. If this is not specified, performs **Batch Replace All**. See [**Difference between Batch and Bulk**](../../howto/search/batch_vs_bulk). |
| eeExFindRegexBoost | Uses Boost.Regex as the regular expression engine. |
| eeExFindRegexOnigmo | Uses Onigmo as the regular expression engine, using the Ruby syntax. |
| eeExFindRegexOnigmoPerl | Uses Onigmo as the regular expression engine, using the Perl syntax. |
| eeExFindSeparateCRLF | Treats CR and LF separately. |

## Return Values

Returns the number of matched strings that were replaced or extracted, or 0 if none was found.

## Examples

### \[JavaScript\]

The following example replaces "apple" with "banana", and "banana" with "apple". With eeExFindMulti, a replaced string is not replaced again.

```javascript
fs = editor.filters;
fs.AddReplace( "apple", "banana", 0 );
fs.AddReplace( "banana", "apple", 0 );
n = document.selection.BatchReplace( fs, eeReplaceAll, eeExFindMulti );
```

## Version

Supported in EmEditor Professional Version 19.9 or later.
