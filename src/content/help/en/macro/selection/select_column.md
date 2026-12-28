# SelectColumn Method (Selection Object)

Selects specified columns in a CSV mode.

### \[JavaScript\]

```javascript
document.selection.SelectColumn( iColumn [, iColumn2 [, nFlags ] ] );
```

### \[VBScript\]

```vbscript
document.selection.SelectColumn iColumn [, iColumn2 [, nFlags ] ]
```

## Parameters

`iColumn`

Specifies the one-based index of the first column to select.

`iColumn2`

Optional. Specifies the one-based index of the last column to select. If 0 is specified or omitted, only the `iColumn` column is selected.

`nFlags`

Optional. Specifies 0 or the following value:

|     |     |
| --- | --- |
| eeNoHeadings | Excludes headings from the selection. |

## Return Values

This method does not return values.

## Examples

### \[JavaScript\]

The following example selects columns 1 and 2 of a CSV document.

```javascript
document.selection.SelectColumn( 1, 2 );
```

## Version

Supported in EmEditor Professional Version 21.0 or later.
