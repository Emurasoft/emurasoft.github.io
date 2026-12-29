# PromptInvalid Property (FileProp Object)

Specifies whether a message appears if a file has characters that are not valid in the encoding. Corresponds to the **Prompt if an invalid character is found** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.PromptInvalid;
object.PromptInvalid = b;
```

### \[VBScript\]

```vbscript
b = object.PromptInvalid
object.PromptInvalid = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.File.PromptInvalid = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
