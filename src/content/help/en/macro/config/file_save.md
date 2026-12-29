# FileSave Property (Config Object)

Retrieves the [FileSaveProp object](../file_save_prop/index).

### \[JavaScript\]

```javascript
obj = object.FileSave;
```

### \[VBScript\]

```vbscript
Set obj = object.FileSave
```

## Examples

### \[JavaScript\]

The following example deletes the spaces at the end of lines each time a file is saved.

```javascript
cfg = document.Config;
cfg.FileSave.DeleteSpacesAtEnd = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
