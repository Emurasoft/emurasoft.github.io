# UseTemplate Property (FileNewProp Object)

Specifies whether a new file starts with the text of the template file. Corresponds to the **Use template** check box in the [**New File Details** dialog box](../../dlg/properties/file/new_details/index).

### \[JavaScript\]

```javascript
b = object.UseTemplate;
object.UseTemplate = b;
```

### \[VBScript\]

```vbscript
b = object.UseTemplate
object.UseTemplate = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileNew.UseTemplate = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
