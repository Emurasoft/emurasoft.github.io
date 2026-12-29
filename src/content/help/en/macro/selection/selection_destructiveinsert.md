# DestructiveInsert Method (Selection Object)

Inserts text, overwriting the existing text.

### \[JavaScript\]

```javascript
document.selection.DestructiveInsert( str );
```

### \[VBScript\]

```vbscript
document.selection.DestructiveInsert str
```

## Parameters

`str`

Specifies a string to insert, overwriting the existing text.

## Examples

### \[JavaScript\]

The following example writes "****" over the first 4 characters of the document.

```javascript
document.selection.StartOfDocument();
document.selection.DestructiveInsert( "****" );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
