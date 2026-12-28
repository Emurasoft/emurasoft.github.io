# clipboardData Property (Window Object)

Returns the [`clipboardData` Object](../clipboarddata/index).

### \[JavaScript\]

```javascript
clip = clipboardData;
```

### \[VBScript\]

```vbscript
Set clip = clipboardData
```

## Examples

### \[JavaScript\]

The following example copies the path of the document to the Clipboard.

```javascript
clipboardData.setData( "text", document.FullName );
```

## Version

Supported on EmEditor Professional Version 5.00 or later.
