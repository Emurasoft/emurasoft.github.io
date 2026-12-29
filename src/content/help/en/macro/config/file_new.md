# FileNew Property (Config Object)

Retrieves the [FileNewProp object](../file_new_prop/index).

### \[JavaScript\]

```javascript
obj = object.FileNew;
```

### \[VBScript\]

```vbscript
Set obj = object.FileNew
```

## Examples

### \[JavaScript\]

The following example makes UTF-8 the encoding of new files.

```javascript
cfg = document.Config;
cfg.FileNew.Encoding = eeEncodingUTF8;
cfg.FileNew.UnicodeSignature = false;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
