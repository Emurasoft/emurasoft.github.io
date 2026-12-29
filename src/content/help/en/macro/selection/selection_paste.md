# Paste Method (Selection Object)

Inserts the Clipboard contents at the cursor.

### \[JavaScript\]

```javascript
document.selection.Paste( [ nFlags ] );
```

### \[VBScript\]

```vbscript
document.selection.Paste [ nFlags ]
```

## Parameters

`nFlags`

Optional. Specifies a combination of the following values:

|     |     |
| --- | --- |
| eeCopyUnicode | Pastes as Unicode (default). |
| eeCopyQuotes | Pastes in quotes. |
| eeCopyNL | Pastes with newline characters. |
| eeCopySystemDefault | Pastes as the [system default encoding](../../glossary/systemdefaultencoding). Cannot be combined with other values. |

## Examples

### \[JavaScript\]

The following example pastes the text at the end of the document.

```javascript
document.selection.EndOfDocument();
document.selection.Paste();
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
