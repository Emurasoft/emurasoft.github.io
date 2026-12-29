# PromptNull Property (FileProp Object)

Specifies whether a message appears if a file has null characters. Corresponds to the **Prompt if a null character is found** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.PromptNull;
object.PromptNull = b;
```

### \[VBScript\]

```vbscript
b = object.PromptNull
object.PromptNull = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.File.PromptNull = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
