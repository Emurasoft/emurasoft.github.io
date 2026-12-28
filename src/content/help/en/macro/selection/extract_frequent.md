# ExtractFrequent Method (Selection Object)

Extracts frequently used strings into a new document.

### \[JavaScript\]

```javascript
document.selection.ExtractFrequent( [ nType [, nFlags [, nCsvFormat [, nNumOfLines [, sIgnore ] ] ] ] ] );
```

### \[VBScript\]

```vbscript
document.selection.ExtractFrequent [ nType [, nFlags [, nCsvFormat [, nNumOfLines [, sIgnore ] ] ] ] ]
```

## Parameters

`nType`

Optional. Specifies one of the following values. If omitted, eeFreqTypeLines is used.

| Value | Meaning |
| --- | --- |
| eeFreqTypeLines | Creates a list of frequent lines. |
| eeFreqTypeWords | Creates a list of frequent words. A word is a string surrounded by non-alphanumeric characters, which can be customized by the **Treat the following characters as alphanumeric** text box in the [**Edit** page](../../dlg/customize/edit/index) of the **Customize** dialog box. |
| eeFreqTypeCells | Creates a list of frequent cells. Available only when a CSV document is active. |
| eeFreqTypeIPv4 | Creates a list of frequent IPv4 addresses. |
| eeFreqTypeIPv6 | Creates a list of frequent IPv6 addresses. |
| eeFreqTypeUri | Creates a list of frequent URIs. |
| eeFreqTypeEmail | Creates a list of frequent email addresses. |

`nFlags`

Optional. Specifies a combination of the following values. If omitted, 0 is used.

| Value | Meaning |
| --- | --- |
| eeFindReplaceCase | Matches cases. |
| eeFindReplaceOpenDoc | Searches all open documents in the same frame window. |
| eeFindReplaceSelOnly | Searches only in the selection. |

`nCsvFormat`

Optional. Specifies the CSV format to display as, by its one-based index in the list on the [**CSV Formats** page](../../dlg/customize/csv/index) of the **Customize** dialog box. If 0 is specified or omitted, the CSV format last selected in the **Extract Frequent Strings** dialog box is used.

`nNumOfLines`

Optional. Specifies the maximum number of strings to be extracted. The actual output may exceed this number in order to include all multiple strings detected for the same frequency. If 0 is specified or omitted, the number last set in the **Extract Frequent Strings** dialog box is used.

`sIgnore`

Optional. Specifies strings to be ignored while counting frequent strings. Multiple strings must be separated by a line-feed (\\n). If omitted, an empty string is used.

## Remarks

Window Tabs must be enabled.

## Examples

### \[JavaScript\]

The following example lists the frequent words of the document in a new document.

```javascript
document.selection.ExtractFrequent( eeFreqTypeWords );
```

## Version

Supported on EmEditor Professional Version 21.9 or later.
