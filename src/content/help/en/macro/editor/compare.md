# Compare Method (Editor Object)

Compares two open documents. Tabs must be enabled; otherwise, an error occurs.

### \[JavaScript\]

```javascript
n = editor.Compare( nFlags, strDocument1, strDocument2[, strResultFileName] );
```

### \[VBScript\]

```vbscript
n = editor.Compare( nFlags, strDocument1, strDocument2[, strResultFileName] )
```

## Parameters

`nFlags`

You can specify a combination of the following values.

|     |     |
| --- | --- |
| eeCompareGenerateReport | Generates a report file. A file path must be specified in strResultFileName. |
| eeCompareOpenReport | Opens the report file. eeCompareGenerateReport must also be specified. |
| eeCompareQuality1 | Fastest method that searches nearby lines. |
| eeCompareQuality2 | Faster method. |
| eeCompareQuality3 | Medium speed. |
| eeCompareQuality4 | More precise method. |
| eeCompareQuality5 | Most precise method that searches the entire file (up to a certain limit). |
| eeCompareQuick | Quickly compares, and will not highlight differences. This flag cannot be combined with other options except eeCompareQuiet. |
| eeCompareQuiet | Does not display any output messages. |
| eeCompareReport3Col | Outputs report in a 3 column format. |
| eeCompareReportDiffOnly | Reports non-identical lines only. |
| eeCompareReset | Resets comparison or synchronized scrolling mode and clears comparison results. |
| eeCompareResetAfter | Resets comparison or synchronized scrolling mode and clears comparison results after comparison and report generation. eeCompareGenerateReport must also be specified. |
| eeCompareRestorePos | Restores window positions when finished. |
| eeCompareSplitVert | Splits the window vertically to display documents. |
| eeCompareSplitViewOnly | Shows the two documents side by side in one window, without comparing them. |
| eeCompareSwitchNoWrap | Switches to no wrap. |
| eeCompareSyncCaret | Synchronizes cursor positions. |
| eeCompareSyncScrollHorz | Synchronizes horizontal scrolling. |
| eeCompareSyncScrollOnly | Shows compared documents without highlighting differences. |
| eeCompareSyncScrollVert | Synchronizes vertical scrolling. |
| eeCompareTileHorz | Tiles documents horizontally. |
| eeCompareTileVert | Tiles documents vertically. |
| eeIgnoreCases | Ignores case. |
| eeIgnoreComments | Ignores text marked as a comment by the configuration. |
| eeIgnoreEmbeddedSpaces | Ignores spaces within the first and last non-whitespace characters within a line. |
| eeIgnoreEncodings | Ignores encoding difference. |
| eeIgnoreLeadSpaces | Ignores spaces before the first non-whitespace character within a line. |
| eeIgnoreNewlines | Ignores differences in newline characters. |
| eeIgnoreTrailingSpaces | Ignores spaces after the last non-whitespace character within a line. |

`strDocument1`

Specifies the string to identify the first document. This value can be a file name, file name with the full path, or a colon (:) followed by the index of the document in the current group. For
example, "filename.csv", "C:\\data\\filename.csv" (in case of JavaScript, "C:\\\\data\\\\filename.csv"), or ":2". If both strDocument1 and strDocument2 are empty strings, EmEditor chooses the most recently used documents.

`strDocument2`

Specifies the string to identify the second document. The format of this value is the same as strDocument1.

`strResultFileName`

If this parameter is specified and eeCompareGenerateReport is specified, EmEditor saves a comparison report to this path, including the name.

## Return Values

The return value is one of the following values.

|     |     |
| --- | --- |
| eeDiff | Two documents are NOT identical. |
| eeMatched | Two documents are identical. |
| eeMatchedIgnored | Two documents are identical except for ignored places. |

## Remarks

If you ignore some differences, such as eeIgnoreCases, and there are only such differences, the return value is eeMatchedIgnored, not eeMatched.

To use the return value without the messages of EmEditor, add eeCompareQuiet to `nFlags`.

## Examples

### \[JavaScript\]

The following example compares the first and the second documents of the group.

```javascript
n = editor.Compare( eeCompareQuality3 | eeCompareTileVert | eeCompareQuiet, ":1", ":2" );
if( n == eeMatched ) {
	alert( "Identical" );
}
```

## Version

Supported on EmEditor Professional Version 17.7 or later.
