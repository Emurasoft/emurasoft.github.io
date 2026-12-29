# PromptInconsistentReturns Property (FileProp Object)

Specifies whether a message appears if a file has different newline characters. Corresponds to the **Prompt about inconsistent newline characters** check box in the [**File** page](../../dlg/properties/file/index) of Configuration Properties.

### \[JavaScript\]

```javascript
b = object.PromptInconsistentReturns;
object.PromptInconsistentReturns = b;
```

### \[VBScript\]

```vbscript
b = object.PromptInconsistentReturns
object.PromptInconsistentReturns = b
```

## Examples

### \[JavaScript\]

The following example changes this setting of the current configuration, and saves the configuration.

```javascript
cfg = document.Config;
cfg.File.PromptInconsistentReturns = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
