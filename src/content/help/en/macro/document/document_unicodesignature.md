# UnicodeSignature Property (Document Object)

Retrieves or sets the flag to indicate whether EmEditor adds the Unicode
signature (BOM) next time it saves the document.

### \[JavaScript\]

```javascript
bUnicodeSignature = document.UnicodeSignature;
document.UnicodeSignature = bUnicodeSignature;
```

### \[VBScript\]

```vbscript
bUnicodeSignature = document.UnicodeSignature
document.UnicodeSignature = bUnicodeSignature
```

## Examples

### \[JavaScript\]

The following example adds a signature (BOM) to a UTF-8 document.

```javascript
if( document.Encoding == eeEncodingUTF8 ) {
	document.UnicodeSignature = true;
}
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
