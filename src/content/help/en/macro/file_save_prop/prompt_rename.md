# PromptRename Property (FileSaveProp Object)

Specifies whether a message appears before the old file is deleted when you rename a file. Corresponds to the **Prompt before deleting the old file when renaming** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index).

### \[JavaScript\]

```javascript
b = object.PromptRename;
object.PromptRename = b;
```

### \[VBScript\]

```vbscript
b = object.PromptRename
object.PromptRename = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileSave.PromptRename = true;
cfg.Save();
```

## Version

Supported in EmEditor Professional Version 13 or later.
