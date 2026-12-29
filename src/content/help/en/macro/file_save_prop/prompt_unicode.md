# PromptUnicode Property (FileSaveProp Object)

Specifies whether a message appears if a document has characters that the encoding does not have. Corresponds to the **Prompt when saving Unicode as ANSI** check box in the [**Save Details** dialog box](../../dlg/properties/file/save_details/index).

### \[JavaScript\]

```javascript
b = object.PromptUnicode;
object.PromptUnicode = b;
```

### \[VBScript\]

```vbscript
b = object.PromptUnicode
object.PromptUnicode = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.FileSave.PromptUnicode = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
