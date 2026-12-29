# Format Method (Selection Object)

Inserts or deletes newline characters in the selection.

### \[JavaScript\]

```javascript
document.selection.Format( nFlags );
```

### \[VBScript\]

```vbscript
document.selection.Format nFlags
```

## Parameters

`nFlags`

Specifies one of the following values:

|     |     |
| --- | --- |
| eeFormatInsertNL | Inserts newline characters at wrapped positions in the selection. |
| eeFormatDeleteNL | Removes newline characters at wrapped positions in the selection. |
| eeFormatSplitLines | Splits lines by inserting newline characters and removing trailing spaces (EmEditor Professional Version 4.10 or later). |
| eeFormatJoinLines | Joins lines by removing newline characters and inserting spaces at the end of each line (EmEditor Professional Version 4.10 or later). |

## Examples

### \[JavaScript\]

The following example joins all the lines into one.

```javascript
document.selection.SelectAll();
document.selection.Format( eeFormatJoinLines );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
