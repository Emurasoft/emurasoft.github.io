# TemplateFile Property (FileNewProp Object)

Specifies the file whose text each new file starts with. It is used only if the [`UseTemplate`](use_template) property is true. Corresponds to the **Template file** text box in the [**New File Details** dialog box](../../dlg/properties/file/new_details/index).

### \[JavaScript\]

```javascript
s = object.TemplateFile;
object.TemplateFile = s;
```

### \[VBScript\]

```vbscript
s = object.TemplateFile
object.TemplateFile = s
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileNew.TemplateFile = "C:\\Work\\template.txt";
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
