# TabsAsSpaces Property (FileSaveProp Object)

Specifies whether tabs are changed to spaces when you save a file. Corresponds to the **Save Tabs as Spaces** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index).

### \[JavaScript\]

```javascript
b = object.TabsAsSpaces;
object.TabsAsSpaces = b;
```

### \[VBScript\]

```vbscript
b = object.TabsAsSpaces
object.TabsAsSpaces = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileSave.TabsAsSpaces = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
