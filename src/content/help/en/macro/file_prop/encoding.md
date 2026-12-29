# Encoding Property (FileProp Object)

Specifies the encoding for opening files. EmEditor uses it if it does not detect another encoding. Corresponds to the **Opening encoding** drop-down list box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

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
cfg.File.Encoding = eeEncodingUTF8;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
