# ChangeCase Method (Selection Object)

Changes the case of the selected text.

### \[JavaScript\]

```javascript
document.selection.ChangeCase( nFlags );
```

### \[VBScript\]

```vbscript
document.selection.ChangeCase nFlags
```

## Parameters

`nFlags`

Specifies one of the following values:

|     |     |
| --- | --- |
| eeCaseLowerCase | Converts uppercase letters to lowercase letters. |
| eeCaseUpperCase | Converts lowercase letters to uppercase letters. |
| eeCaseCapitalize | Capitalizes the first letter of each word (EmEditor Professional Version 4.10 or later). |

## Examples

### \[JavaScript\]

The following example capitalizes each word of the document.

```javascript
document.selection.SelectAll();
document.selection.ChangeCase( eeCaseCapitalize );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
