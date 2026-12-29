# Copy Method (Selection Object)

Copies the selection to the Clipboard.

### \[JavaScript\]

```javascript
document.selection.Copy( [ nFlags ] );
```

### \[VBScript\]

```vbscript
document.selection.Copy [ nFlags ]
```

## Parameters

`nFlags`

Optional. Specifies one of the following values:

|     |     |
| --- | --- |
| eeCopyUnicode | Copies as Unicode (default). |
| eeCopyQuotes | Copies in quotes. |

## Examples

### \[JavaScript\]

The following example copies the whole document to the Clipboard.

```javascript
document.selection.SelectAll();
document.selection.Copy();
document.selection.Collapse();
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
