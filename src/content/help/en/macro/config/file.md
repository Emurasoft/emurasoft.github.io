# File Property (Config Object)

Retrieves the [FileProp object](../file_prop/index).

### \[JavaScript\]

```javascript
obj = object.File;
```

### \[VBScript\]

```vbscript
Set obj = object.File
```

## Examples

### \[JavaScript\]

The following example makes EmEditor detect UTF-8 and other encodings when it opens a file.

```javascript
cfg = document.Config;
cfg.File.DetectUTF8 = true;
cfg.File.DetectAll = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
