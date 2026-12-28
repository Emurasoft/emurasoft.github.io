# Encoding Property (Document Object)

Retrieves or sets the current encoding of the opened file.

### \[JavaScript\]

```javascript
nEncoding = document.Encoding;
document.Encoding = nEncoding;
```

### \[VBScript\]

```vbscript
nEncoding = document.Encoding
document.Encoding = nEncoding
```

## Parameters

`nEncoding`

Select from the **[Encoding Constants](../const/const_encoding)**,
or specify any code page used in the Windows Operating System. An auto-detect encoding, such as Japanese (Auto-Detect), cannot be set.

## Examples

### \[JavaScript\]

The following example changes the encoding to UTF-8 with a signature (BOM), and saves the document.

```javascript
document.Encoding = eeEncodingUTF8;
document.UnicodeSignature = true;
document.Save( document.FullName );
```

## Version

Supported on EmEditor Professional Version 4.00 or later.
