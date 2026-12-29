# Encoding Property (FileNewProp Object)

Specifies the encoding of new files. Corresponds to the **Encoding** drop-down list box in the [**New File Details** dialog box](../../dlg/properties/file/new_details/index).

### \[JavaScript\]

```javascript
n = object.Encoding;
object.Encoding = n;
```

### \[VBScript\]

```vbscript
n = object.Encoding
object.Encoding = n
```

## Parameters

`n`

Select from the [Encoding Constants](../const/const_encoding),
or specify any code page used in the Windows Operating System. An error occurs if the encoding is not available.

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileNew.Encoding = eeEncodingUTF8;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
